"use client";

// FORM REGISTRASI: mengumpulkan data akun. Validasi dan penyimpanan akun dilakukan di API server.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { validateRegister, type FieldErrors, type RegisterInput } from "@/lib/validation";
import { useAuth } from "./AuthProvider";

const EMPTY_FORM = { username: "", password: "", confirm: "", fullName: "", phone: "", address: "" };

// Pesan kesalahan kecil di bawah sebuah input (tidak tampil kalau tidak ada pesan).
function FieldError({ message }: { message?: string }) {
  return message ? <div className="field-err">{message}</div> : null;
}

export default function RegisterForm() {
  const { user, ready, register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors & { confirm?: string }>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Sudah login? langsung ke beranda.
  useEffect(() => {
    if (ready && user) router.replace("/");
  }, [ready, user, router]);

  // Membuat fungsi onChange untuk satu field, contoh: onChange={update("username")}
  const update = (field: keyof typeof EMPTY_FORM) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [field]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // 1) Periksa dulu di browser supaya pengguna cepat tahu kesalahannya.
    const input: RegisterInput = {
      username: form.username,
      password: form.password,
      fullName: form.fullName,
      address: form.address,
      phone: form.phone,
    };
    const local = validateRegister(input);
    const fieldErrors: FieldErrors & { confirm?: string } = { ...(local.errors ?? {}) };
    if (form.password !== form.confirm) fieldErrors.confirm = "Konfirmasi password tidak sama.";
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;

    // 2) Kirim ke server. Server memeriksa ulang dan membuat akunnya.
    setBusy(true);
    const result = await register(local.data!);
    setBusy(false);
    if (!result.ok) {
      if (result.fieldErrors) setErrors(result.fieldErrors);
      return setError(result.error ?? (result.fieldErrors ? "Periksa kembali isian kamu." : "Gagal mendaftar."));
    }
    router.push("/");
  };

  return (
    <form className="card pad auth-card" onSubmit={submit} noValidate>
      <h2>Buat akun reware</h2>

      <label htmlFor="fullName">Nama asli</label>
      <input id="fullName" autoComplete="name" value={form.fullName} onChange={update("fullName")} />
      <FieldError message={errors.fullName} />

      <label htmlFor="username">Username</label>
      <input id="username" autoComplete="username" autoCapitalize="none" value={form.username} onChange={update("username")} placeholder="huruf kecil, angka, _" />
      <FieldError message={errors.username} />

      <label htmlFor="phone">Nomor telepon</label>
      <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} placeholder="081234567890" />
      <FieldError message={errors.phone} />

      <label htmlFor="address">Alamat lengkap</label>
      <textarea id="address" autoComplete="street-address" value={form.address} onChange={update("address")} placeholder="Jalan, nomor, kelurahan, kota, kode pos" />
      <FieldError message={errors.address} />

      <label htmlFor="password">Password</label>
      <input id="password" type="password" autoComplete="new-password" value={form.password} onChange={update("password")} placeholder="min. 8 karakter, huruf + angka" />
      <FieldError message={errors.password} />

      <label htmlFor="confirm">Ulangi password</label>
      <input id="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={update("confirm")} />
      <FieldError message={errors.confirm} />

      {error && <div className="err" style={{ marginTop: 12 }}>{error}</div>}

      <button disabled={busy} style={{ marginTop: 16, width: "100%" }}>{busy ? "Memproses..." : "Daftar"}</button>
      <p className="muted center">Sudah punya akun? <Link href="/login"><b>Masuk</b></Link></p>
    </form>
  );
}
