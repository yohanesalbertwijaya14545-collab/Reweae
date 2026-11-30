"use client";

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
    const r = await login(username, password);
    setBusy(false);
    if (!r.ok) return setError(r.error ?? "Gagal masuk.");
    router.push("/");
  };

  return (
    <form className="card pad auth-card" onSubmit={submit}>
      <h2>Masuk ke reware</h2>

      <label htmlFor="username">Username</label>
      <input id="username" autoComplete="username" autoCapitalize="none" value={username} onChange={(e) => setUsername(e.target.value)} required />

      <label htmlFor="password">Password</label>
      <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />

      {error && <div className="err" style={{ marginTop: 12 }}>{error}</div>}

      <button disabled={busy} style={{ marginTop: 16, width: "100%" }}>{busy ? "Memproses..." : "Masuk"}</button>
      <p className="muted center">Belum punya akun? <Link href="/register"><b>Daftar</b></Link></p>
    </form>
  );
}
