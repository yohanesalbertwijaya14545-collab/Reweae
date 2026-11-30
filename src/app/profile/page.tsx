"use client";

import { FormEvent, useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

// Halaman profil: mengubah nama lengkap, nomor telepon, dan alamat. Username tidak bisa diubah.
export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Isi form dengan data user yang sedang login.
  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setAddress(user.address);
      setPhone(user.phone);
    }
  }, [user]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);
    const result = await updateProfile({ fullName, address, phone });
    setSaving(false);
    if (result.ok) setMessage("Profil berhasil disimpan.");
    else setError(result.error ?? Object.values(result.fieldErrors ?? {})[0] ?? "Profil gagal disimpan.");
  }

  const avatarLetter = (fullName || user?.username || "U").charAt(0).toUpperCase();

  return (
    <section className="profile-page">
      <p className="eyebrow">AKUN REWARE</p>
      <h1>Profil saya</h1>
      <p className="profile-intro">Kelola informasi akun dan alamat kontak kamu.</p>

      <form className="card profile-form" onSubmit={handleSubmit}>
        <div className="profile-form-title">
          <span className="profile-avatar profile-avatar-large">{avatarLetter}</span>
          <div>
            <h2>Informasi pribadi</h2>
            <p className="muted">Username tidak dapat diubah dari halaman ini.</p>
          </div>
        </div>

        <label htmlFor="profile-username">Username</label>
        <input id="profile-username" value={user?.username ?? ""} disabled />

        <label htmlFor="profile-name">Nama lengkap</label>
        <input id="profile-name" value={fullName} onChange={(e) => setFullName(e.target.value)} required minLength={3} maxLength={60} />

        <label htmlFor="profile-phone">Nomor telepon</label>
        <input id="profile-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="081234567890" />

        <label htmlFor="profile-address">Alamat utama</label>
        <textarea id="profile-address" value={address} onChange={(e) => setAddress(e.target.value)} required minLength={10} maxLength={300} rows={3} />

        {message && <p className="profile-message success-message" role="status">{message}</p>}
        {error && <p className="profile-message error-message" role="alert">{error}</p>}

        <div className="profile-form-actions">
          <button type="submit" disabled={saving}>{saving ? "Menyimpan..." : "Simpan perubahan"}</button>
        </div>
      </form>
    </section>
  );
}
