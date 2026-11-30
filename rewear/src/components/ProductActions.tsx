"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@/data/mockData";
import { rp } from "@/lib/format";
import { useCart } from "./CartProvider";

const WISH_KEY = "reware_wishlist";

// Tombol keranjang, wishlist, chat, dan nego harga.
export default function ProductActions({ product: p }: { product: Product }) {
  const router = useRouter();
  const { add } = useCart();
  const [wished, setWished] = useState(false);
  const [offer, setOffer] = useState("");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    try {
      const w: string[] = JSON.parse(localStorage.getItem(WISH_KEY) ?? "[]");
      setWished(w.includes(p.id));
    } catch {}
  }, [p.id]);

  const toggleWish = () => {
    try {
      const w: string[] = JSON.parse(localStorage.getItem(WISH_KEY) ?? "[]");
      const next = w.includes(p.id) ? w.filter((x) => x !== p.id) : [...w, p.id];
      localStorage.setItem(WISH_KEY, JSON.stringify(next));
      setWished(next.includes(p.id));
    } catch {}
  };

  const buy = () => {
    add(p.id, p.price);
    router.push("/cart");
  };

  // Tombol Nego (simulasi): tawaran >= 70% harga langsung "disetujui" dan masuk keranjang.
  const sendOffer = () => {
    const price = Math.round(Number(offer));
    if (!(price > 0) || price >= p.price) return setMsg({ type: "err", text: "Tawaran harus lebih rendah dari harga saat ini." });
    if (price < p.price * 0.5) return setMsg({ type: "err", text: "Tawaran terlalu rendah (minimal 50% dari harga)." });
    if (price >= p.price * 0.7) {
      add(p.id, price);
      setMsg({ type: "ok", text: `Nego disetujui! Masuk keranjang dengan harga ${rp(price)}.` });
    } else {
      setMsg({ type: "err", text: "Tawaran ditolak penjual. Coba tawar sedikit lebih tinggi." });
    }
    setOffer("");
  };

  return (
    <div className="stack">
      <div className="row">
        <button onClick={buy}>+ Keranjang</button>
        <button className="ghost" onClick={toggleWish}>{wished ? "♥ Di wishlist" : "♡ Wishlist"}</button>
        <Link href="/chat" className="btn ghost">💬 Chat penjual</Link>
      </div>
      <div className="box">
        <b>🤝 Nego harga</b>
        <div className="row" style={{ marginTop: 8 }}>
          <input type="number" placeholder={`Maks ${rp(p.price - 1000)}`} value={offer} onChange={(e) => setOffer(e.target.value)} />
          <button onClick={sendOffer} disabled={!offer}>Ajukan</button>
        </div>
        {msg && <div className={msg.type} style={{ marginTop: 8 }}>{msg.text}</div>}
      </div>
    </div>
  );
}
