"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { FieldErrors, RegisterInput } from "@/lib/validation";

// AUTH PROVIDER: menyimpan "siapa yang sedang login" untuk seluruh aplikasi.
// Komponen lain cukup memanggil useAuth() untuk mendapat user, login(), register(), logout(), updateProfile().
// Data user diambil dari server lewat API di app/api/auth/*.

// Tipe user untuk client (tanpa passwordHash, jadi aman ada di browser).
export interface AuthUser {
  id: string;
  username: string;
  fullName: string;
  address: string;
  phone: string;
  createdAt: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  fieldErrors?: FieldErrors;
}

type ProfileInput = { fullName: string; address: string; phone: string };

interface AuthContextValue {
  user: AuthUser | null;
  ready: boolean; // false selama status login masih dicek ke server
  login: (username: string, password: string) => Promise<AuthResult>;
  register: (input: RegisterInput) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (input: ProfileInput) => Promise<AuthResult>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return context;
}

const NETWORK_ERROR = "Tidak bisa terhubung ke server.";

// Mengirim JSON ke API, lalu mengembalikan respons beserta isi JSON-nya.
async function sendJson(method: "POST" | "PATCH", url: string, body?: unknown) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  // Saat aplikasi dibuka: tanya server siapa yang login (server membaca cookie sesi).
  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setReady(true));
  }, []);

  const login = useCallback(async (username: string, password: string): Promise<AuthResult> => {
    try {
      const { res, data } = await sendJson("POST", "/api/auth/login", { username, password });
      if (!res.ok) return { ok: false, error: data.error ?? "Gagal masuk." };
      setUser(data.user);
      return { ok: true };
    } catch {
      return { ok: false, error: NETWORK_ERROR };
    }
  }, []);

  const register = useCallback(async (input: RegisterInput): Promise<AuthResult> => {
    try {
      const { res, data } = await sendJson("POST", "/api/auth/register", input);
      if (!res.ok) return { ok: false, error: data.error, fieldErrors: data.errors };
      setUser(data.user);
      return { ok: true };
    } catch {
      return { ok: false, error: NETWORK_ERROR };
    }
  }, []);

  const updateProfile = useCallback(async (input: ProfileInput): Promise<AuthResult> => {
    try {
      const { res, data } = await sendJson("PATCH", "/api/auth/profile", input);
      if (!res.ok) return { ok: false, error: data.error ?? "Profil gagal diperbarui.", fieldErrors: data.errors };
      setUser(data.user);
      return { ok: true };
    } catch {
      return { ok: false, error: NETWORK_ERROR };
    }
  }, []);

  const logout = useCallback(async () => {
    await sendJson("POST", "/api/auth/logout").catch(() => {});
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
