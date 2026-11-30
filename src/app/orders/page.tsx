"use client";

import { useState } from "react";
import { initialOrders } from "@/data/mockData";
import OrderCard from "@/components/OrderCard";

// Halaman pesanan: pembeli mengonfirmasi barang diterima, lalu bisa memberi ulasan (lihat OrderCard).
export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);

  const confirmReceived = (orderId: string) =>
    setOrders((current) => current.map((o) => (o.id === orderId ? { ...o, status: "SELESAI" as const } : o)));

  return (
    <div className="stack">
      <h2>Pesanan Saya</h2>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} onConfirmReceived={() => confirmReceived(order.id)} />
      ))}
    </div>
  );
}
