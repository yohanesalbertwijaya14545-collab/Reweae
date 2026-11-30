import { useState } from "react";

interface Props {
  addresses: string[]; // semua alamat tersimpan
  selected: string; // alamat yang dipilih
  primaryAddress?: string; // alamat dari profil akun (diberi label "Alamat utama")
  onSelect: (address: string) => void;
  onAdd: (address: string) => void;
}

// Langkah 1 checkout: pilih alamat yang ada atau tambah alamat baru.
export default function AddressSection({ addresses, selected, primaryAddress, onSelect, onAdd }: Props) {
  const [draft, setDraft] = useState(""); // isi kotak "Tambah alamat baru"

  const saveDraft = () => {
    const value = draft.trim();
    if (!value) return;
    onAdd(value);
    setDraft("");
  };

  return (
    <section className="card pad stack">
      <h2>01 · Alamat pengiriman</h2>

      {addresses.length > 0 ? (
        <div className="address-list">
          {addresses.map((address) => (
            <label className={`address-option ${selected === address ? "selected" : ""}`} key={address}>
              <input type="radio" name="address" checked={selected === address} onChange={() => onSelect(address)} />
              <span><b>{address === primaryAddress ? "Alamat utama" : "Alamat pengiriman"}</b><br />{address}</span>
            </label>
          ))}
        </div>
      ) : (
        <p className="muted">Belum ada alamat tersimpan.</p>
      )}

      <label htmlFor="new-address">Tambah alamat baru</label>
      <textarea id="new-address" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Nama penerima, nomor HP, alamat lengkap, kota, kode pos" />
      <button type="button" className="btn ghost" onClick={saveDraft}>+ Simpan alamat ini</button>
    </section>
  );
}
