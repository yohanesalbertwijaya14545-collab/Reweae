"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@/data/mockData";
import { rp } from "@/lib/format";
import { readJSON, STORAGE_KEYS, writeJSON } from "@/lib/storage";
import { useCart } from "./CartProvider";

// Aturan nego (simulasi): tawaran di bawah 50% harga ditolak otomatis,
// 50%–69% ditolak penjual, dan 70% ke atas langsung disetujui.
const MIN_OFFER_RATIO = 0.5;
const AUTO_ACCEPT_RATIO = 0.7;

// Tombol keranjang, wishlist, chat, dan nego harga di halaman detail produk.
export default function ProductActions({ product: p }: { product: Product }) {
  const router = useRouter();
  const { add } = useCart();
  const [wished, setWished] = useState(false);
  const [offer, setOffer] = useState("");
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Cek apakah produk ini sudah ada di wishlist (disimpan di localStorage).
  useEffect(() => {
    setWished(readJSON<string[]>(STORAGE_KEYS.wishlist, []).includes(p.id));
  }, [p.id]);

  const toggleWish = () => {
    const wishlist = readJSON<string[]>(STORAGE_KEYS.wishlist, []);
    const updated = wishlist.includes(p.id) ? wishlist.filter((id) => id !== p.id) : [...wishlist, p.id];
    writeJSON(STORAGE_KEYS.wishlist, updated);
    setWished(updated.includes(p.id));
  };

  const addToCart = () => {
    add(p.id, p.price);
    router.push("/cart");
  };

  const sendOffer = () => {
    const price = Math.round(Number(offer));

    // Tawaran tidak masuk akal: tampilkan pesan, isi kotak dibiarkan supaya bisa diperbaiki.
    if (!(price > 0) || price >= p.price) {
      return setMessage({ type: "err", text: "Tawaran harus lebih rendah dari harga saat ini." });
    }
    if (price < p.price * MIN_OFFER_RATIO) {
      return setMessage({ type: "err", text: "Tawaran terlalu rendah (minimal 50% dari harga)." });
    }

    // Tawaran sah: disetujui (masuk keranjang) atau ditolak penjual. Kotak dikosongkan.
    if (price >= p.price * AUTO_ACCEPT_RATIO) {
      add(p.id, price);
      setMessage({ type: "ok", text: `Nego disetujui! Masuk keranjang dengan harga ${rp(price)}.` });
    } else {
      setMessage({ type: "err", text: "Tawaran ditolak penjual. Coba tawar sedikit lebih tinggi." });
    }
    setOffer("");
  };

  return (
    <div className="stack">
      <div className="row">
        <button onClick={addToCart}>+ Keranjang</button>
        <button className="ghost" onClick={toggleWish}>{wished ? "♥ Di wishlist" : "♡ Wishlist"}</button>
        <Link href="/chat" className="btn ghost">💬 Chat penjual</Link>
      </div>
      <div className="box">
        <b>🤝 Nego harga</b>
        <div className="row" style={{ marginTop: 8 }}>
          <input type="number" placeholder={`Maks ${rp(p.price - 1000)}`} value={offer} onChange={(e) => setOffer(e.target.value)} />
          <button onClick={sendOffer} disabled={!offer}>Ajukan</button>
        </div>
        {message && <div className={message.type} style={{ marginTop: 8 }}>{message.text}</div>}
      </div>
    </div>
  );
}
