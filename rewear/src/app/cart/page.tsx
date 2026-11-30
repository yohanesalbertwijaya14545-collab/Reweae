"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COURIERS, getProduct } from "@/data/mockData";
import { rp } from "@/lib/format";
import { useAuth } from "@/components/AuthProvider";
import { useCart } from "@/components/CartProvider";
import CartItemRow from "@/components/CartItemRow";

// Halaman Keranjang: pilih kurir, hitung total, bayar (simulasi QRIS / e-Wallet).
export default function CartPage() {
  const { items, remove, clear } = useCart();
  const [courier, setCourier] = useState(COURIERS[0].code);
  const { user } = useAuth();
  const [address, setAddress] = useState(user?.address ?? ""); // diisi otomatis dari alamat akun
  const [error, setError] = useState("");
  const [paid, setPaid] = useState(false);

  const lines = items.flatMap((i) => {
    const product = getProduct(i.productId);
    return product ? [{ product, price: i.price }] : [];
  });
  const subtotal = lines.reduce((s, l) => s + l.price, 0);
  const shipping = COURIERS.find((c) => c.code === courier)?.cost ?? 0;

  const pay = (method: string) => {
    if (!address.trim()) return setError("Alamat pengiriman wajib diisi.");
    setError("");
    console.info("Bayar via", method); // TODO: sambungkan ke payment gateway
    clear();
    setPaid(true);
  };

  if (paid) {
    return (
      <div className="card pad stack" style={{ maxWidth: 520, margin: "0 auto" }}>
        <h2>✅ Pembayaran berhasil</h2>
        <p>Pantau pesananmu di halaman <Link href="/orders"><b>Pesanan</b></Link>.</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return <p className="center muted">Keranjang kosong. <Link href="/catalog"><b>Mulai belanja</b></Link></p>;
  }

  return (
    <div className="detail">
      <div className="card pad stack">
        <h2>Keranjang</h2>
        {lines.map((l) => (
          <CartItemRow key={l.product.id} product={l.product} price={l.price} onRemove={() => remove(l.product.id)} />
        ))}
        <label>Kurir</label>
        <select value={courier} onChange={(e) => setCourier(e.target.value)}>
          {COURIERS.map((c) => (
            <option key={c.code} value={c.code}>{c.name} · {rp(c.cost)} · {c.eta}</option>
          ))}
        </select>
      </div>

      <div className="card pad stack" style={{ alignSelf: "start" }}>
        <h3>Ringkasan</h3>
        <label>Alamat pengiriman</label>
        <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Nama, alamat lengkap, kota, kode pos, no. HP" />
        <div className="row between"><span>Subtotal</span><b>{rp(subtotal)}</b></div>
        <div className="row between"><span>Ongkir</span><b>{rp(shipping)}</b></div>
        <div className="row between"><span>Total</span><b>{rp(subtotal + shipping)}</b></div>
        {error && <div className="err">{error}</div>}
        <div className="row">
          {["QRIS", "GoPay", "OVO", "DANA"].map((m) => (
            <button key={m} className="chip" onClick={() => pay(m)}>{m}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
