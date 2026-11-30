import { useState } from "react";

// Kartu "Buat nama toko". Nama disimpan oleh halaman induk lewat onSave.
export default function StoreNameForm({ onSave }: { onSave: (name: string) => void }) {
  const [name, setName] = useState("");

  return (
    <section className="card pad stack">
      <p className="eyebrow">01 / IDENTITAS TOKO</p>
      <h2>Buat nama toko</h2>
      <label htmlFor="store-name">Nama toko</label>
      <input id="store-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Second Chance Studio" />
      <button className="btn" type="button" onClick={() => onSave(name)}>Simpan nama toko</button>
    </section>
  );
}
