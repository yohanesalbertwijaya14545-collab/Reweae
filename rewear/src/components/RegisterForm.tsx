"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { validateRegister, type FieldErrors, type RegisterInput } from "@/lib/validation";
import { useAuth } from "./AuthProvider";

const empty = { username: "", password: "", confirm: "", fullName: "", phone: "", address: "" };

export default function RegisterForm() {
  const { user, ready, register } = useAuth();
  const router = useRouter();
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors & { confirm?: string }>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) router.replace("/");
  }, [ready, user, router]);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const input: RegisterInput = { username: f.username, password: f.password, fullName: f.fullName, address: f.address, phone: f.phone };
    const local = validateRegister(input);
    const errs: FieldErrors & { confirm?: string } = { ...(local.errors ?? {}) };
    if (f.password !== f.confirm) errs.confirm = "Konfirmasi password tidak sama.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    const r = await register(local.data!);
    setBusy(false);
    if (!r.ok) {
      if (r.fieldErrors) setErrors(r.fieldErrors);
      return setError(r.error ?? (r.fieldErrors ? "Periksa kembali isian kamu." : "Gagal mendaftar."));
    }
    router.push("/");
  };

  const Err = ({ k }: { k: keyof typeof errors }) => (errors[k] ? <div className="field-err">{errors[k]}</div> : null);

  return (
    <form className="card pad auth-card" onSubmit={submit} noValidate>
      <h2>Buat akun reware</h2>

      <label htmlFor="fullName">Nama asli</label>
      <input id="fullName" autoComplete="name" value={f.fullName} onChange={set("fullName")} />
      <Err k="fullName" />

      <label htmlFor="username">Username</label>
      <input id="username" autoComplete="username" autoCapitalize="none" value={f.username} onChange={set("username")} placeholder="huruf kecil, angka, _" />
      <Err k="username" />

      <label htmlFor="phone">Nomor telepon</label>
      <input id="phone" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} placeholder="081234567890" />
      <Err k="phone" />

      <label htmlFor="address">Alamat lengkap</label>
      <textarea id="address" autoComplete="street-address" value={f.address} onChange={set("address")} placeholder="Jalan, nomor, kelurahan, kota, kode pos" />
      <Err k="address" />

      <label htmlFor="password">Password</label>
      <input id="password" type="password" autoComplete="new-password" value={f.password} onChange={set("password")} placeholder="min. 8 karakter, huruf + angka" />
      <Err k="password" />

      <label htmlFor="confirm">Ulangi password</label>
      <input id="confirm" type="password" autoComplete="new-password" value={f.confirm} onChange={set("confirm")} />
      <Err k="confirm" />

      {error && <div className="err" style={{ marginTop: 12 }}>{error}</div>}

      <button disabled={busy} style={{ marginTop: 16, width: "100%" }}>{busy ? "Memproses..." : "Daftar"}</button>
      <p className="muted center">Sudah punya akun? <Link href="/login"><b>Masuk</b></Link></p>
    </form>
  );
}
