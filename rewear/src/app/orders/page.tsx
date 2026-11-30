"use client";

import { useState } from "react";
import { getProduct, initialOrders } from "@/data/mockData";

// Halaman Manajemen Pesanan: pembeli konfirmasi terima, lalu beri ulasan.
export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [reviews, setReviews] = useState<Record<string, { rating: number; comment: string; sent: boolean }>>({});

  const confirm = (id: string) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, status: "SELESAI" as const } : x)));
  const setReview = (id: string, patch: Partial<{ rating: number; comment: string; sent: boolean }>) =>
    setReviews((r) => ({ ...r, [id]: { rating: 5, comment: "", sent: false, ...r[id], ...patch } }));

  return (
    <div className="stack">
      <h2>Pesanan Saya</h2>
      {orders.map((o) => {
        const p = getProduct(o.productId);
        const r = reviews[o.id];
        return (
          <div key={o.id} className="card pad stack">
            <div className="row between">
              <b>#{o.id} · {p?.title}</b>
              <span className={`status ${o.status}`}>{o.status}</span>
            </div>
            <div className="muted">{o.courier} · Resi: <b>{o.trackingNumber}</b></div>

            {o.status === "DIKIRIM" && <button onClick={() => confirm(o.id)}>✅ Pesanan sudah saya terima</button>}

            {o.status === "SELESAI" && !r?.sent && (
              <div className="box stack">
                <b>Beri ulasan</b>
                <select value={r?.rating ?? 5} onChange={(e) => setReview(o.id, { rating: Number(e.target.value) })}>
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>{"★".repeat(n)}</option>
                  ))}
                </select>
                <textarea placeholder="Barangnya sesuai deskripsi?" value={r?.comment ?? ""} onChange={(e) => setReview(o.id, { comment: e.target.value })} />
                <button onClick={() => setReview(o.id, { sent: true })}>Kirim ulasan</button>
              </div>
            )}
            {r?.sent && <span className="tag">Sudah diulas</span>}
          </div>
        );
      })}
    </div>
  );
}
