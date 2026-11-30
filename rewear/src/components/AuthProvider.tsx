"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { FieldErrors, RegisterInput } from "@/lib/validation";

// Tipe user untuk client (tanpa passwordHash).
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

interface AuthCtx {
  user: AuthUser | null;
  ready: boolean; // false selama status login masih dicek
  login: (username: string, password: string) => Promise<AuthResult>;
  register: (input: RegisterInput) => Promise<AuthResult>;
  logout: () => Promise<void>;
}

const Ctx = createContext<AuthCtx | null>(null);

export function useAuth(): AuthCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return c;
}

async function post(url: string, body?: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setReady(true));
  }, []);

  const login = useCallback(async (username: string, password: string): Promise<AuthResult> => {
    try {
      const { res, data } = await post("/api/auth/login", { username, password });
      if (!res.ok) return { ok: false, error: data.error ?? "Gagal masuk." };
      setUser(data.user);
      return { ok: true };
    } catch {
      return { ok: false, error: "Tidak bisa terhubung ke server." };
    }
  }, []);

  const register = useCallback(async (input: RegisterInput): Promise<AuthResult> => {
    try {
      const { res, data } = await post("/api/auth/register", input);
      if (!res.ok) return { ok: false, error: data.error, fieldErrors: data.errors };
      setUser(data.user);
      return { ok: true };
    } catch {
      return { ok: false, error: "Tidak bisa terhubung ke server." };
    }
  }, []);

  const logout = useCallback(async () => {
    await post("/api/auth/logout").catch(() => {});
    setUser(null);
  }, []);

  return <Ctx.Provider value={{ user, ready, login, register, logout }}>{children}</Ctx.Provider>;
}
