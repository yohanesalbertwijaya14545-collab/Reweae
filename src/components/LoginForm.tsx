"use client";

// FORM LOGIN: mengumpulkan username/password lalu meminta AuthProvider memeriksanya ke server.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";

export default function LoginForm() {
  const { user, ready, login } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Sudah login? langsung ke beranda.
  useEffect(() => {
    if (ready && user) router.replace("/");
  }, [ready, user, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const result = await login(username, password);
    setBusy(false);
    if (!result.ok) return setError(result.error ?? "Gagal masuk.");
    router.push("/");
  };

  return (
    <div className="login-layout">
      <aside className="login-visual">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85" alt="Inspirasi gaya pakaian preloved" />
        <div className="login-visual-copy">
          <span>PRELOVED. RELOVED.</span>
          <h1>Gaya baru,<br/>cerita baru.</h1>
          <p>Temukan pakaian pilihan yang layak mendapat kehidupan kedua.</p>
        </div>
      </aside>

      <form className="card pad auth-card" onSubmit={submit}>
        <p className="eyebrow">SELAMAT DATANG KEMBALI</p>
        <h2>Masuk ke reware</h2>

        <label htmlFor="username">Username</label>
        <input id="username" autoComplete="username" autoCapitalize="none" value={username} onChange={(e) => setUsername(e.target.value)} required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {error && <div className="err" style={{ marginTop: 12 }}>{error}</div>}

        <button disabled={busy} style={{ marginTop: 16, width: "100%" }}>{busy ? "Memproses..." : "Masuk"}</button>
        <p className="muted center">Belum punya akun? <Link href="/register"><b>Daftar</b></Link></p>
      </form>
    </div>
  );
}
