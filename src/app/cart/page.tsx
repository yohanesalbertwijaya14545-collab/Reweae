"use client";

import Link from "next/link";
import { rp } from "@/lib/format";
import { useCart } from "@/components/CartProvider";
import { useCartLines } from "@/hooks/useCartLines";
import CartItemRow from "@/components/CartItemRow";

// Halaman keranjang: daftar barang, subtotal, dan tombol lanjut ke checkout.
export default function CartPage() {
  const { remove } = useCart();
  const { lines, subtotal } = useCartLines();

  if (lines.length === 0) {
    return <p className="center muted">Keranjang kosong. <Link href="/catalog"><b>Mulai belanja</b></Link></p>;
  }

  return (
    <div className="detail">
      <div className="card pad stack">
        <p className="eyebrow">YOUR SELECTION</p>
        <h2>Keranjang</h2>
        {lines.map((line) => (
          <CartItemRow key={line.product.id} product={line.product} price={line.price} onRemove={() => remove(line.product.id)} />
        ))}
      </div>

      <div className="card pad stack summary-card" style={{ alignSelf: "start" }}>
        <p className="eyebrow">ORDER SUMMARY</p>
        <h3>Ringkasan belanja</h3>
        <div className="row between"><span>Subtotal ({lines.length} barang)</span><b>{rp(subtotal)}</b></div>
        <div className="row between"><span>Ongkir</span><span className="muted">Dipilih saat checkout</span></div>
        <div className="row between total-row"><span>Subtotal sementara</span><b>{rp(subtotal)}</b></div>
        <Link href="/checkout" className="btn checkout-btn">Lanjut ke checkout <span>→</span></Link>
        <Link href="/catalog" className="text-link">← Lanjut belanja</Link>
      </div>
    </div>
  );
}
