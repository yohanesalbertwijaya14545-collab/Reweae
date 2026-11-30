"use client";

import { useState } from "react";
import { getProduct, type Order } from "@/data/mockData";

interface Props {
  order: Order;
  onConfirmReceived: () => void; // dipanggil saat pembeli menekan "Pesanan sudah saya terima"
}

// Satu kartu pesanan. Form ulasan punya state sendiri (bintang, komentar, sudah terkirim atau belum).
export default function OrderCard({ order, onConfirmReceived }: Props) {
  const product = getProduct(order.productId);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewSent, setReviewSent] = useState(false);

  return (
    <div className="card pad stack">
      <div className="row between">
        <b>#{order.id} · {product?.title}</b>
        <span className={`status ${order.status}`}>{order.status}</span>
      </div>
      <div className="muted">{order.courier} · Resi: <b>{order.trackingNumber}</b></div>

      {order.status === "DIKIRIM" && <button onClick={onConfirmReceived}>✅ Pesanan sudah saya terima</button>}

      {/* Ulasan hanya bisa ditulis setelah pesanan selesai */}
      {order.status === "SELESAI" && !reviewSent && (
        <div className="box stack">
          <b>Beri ulasan</b>
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{"★".repeat(n)}</option>
            ))}
          </select>
          <textarea placeholder="Barangnya sesuai deskripsi?" value={comment} onChange={(e) => setComment(e.target.value)} />
          <button onClick={() => setReviewSent(true)}>Kirim ulasan</button>
        </div>
      )}
      {reviewSent && <span className="tag">Sudah diulas</span>}
    </div>
  );
}
