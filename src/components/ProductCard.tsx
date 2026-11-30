"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { isSellerProduct, type Product } from "@/data/mockData";
import { rp } from "@/lib/format";
import ConditionBadge from "./ConditionBadge";
import { useCart } from "./CartProvider";

// Kartu produk di beranda dan katalog.
// - Produk demo: seluruh kartu adalah link ke halaman detail /item/[id].
// - Produk dari penjual (disimpan di localStorage): belum punya halaman detail,
//   jadi kartunya bukan link dan punya tombol "+ Keranjang" langsung.
export default function ProductCard({ product: p }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const fromSeller = isSellerProduct(p);

  const content = (
    <>
      {/* `unoptimized`: URL foto penjual bebas, jadi tidak lewat pengoptimal gambar Next.js */}
      <Image src={p.photos[0]} alt={p.title} width={600} height={800} unoptimized={fromSeller} />
      <div className="info">
        <div className="product-brand">{p.brand || p.seller}</div>
        <div className="title">{p.title}</div>
        <div className="price">{rp(p.price)}</div>
        <div className="product-tags"><span className="tag">{p.size}</span><ConditionBadge code={p.condition} /></div>
        {fromSeller && (
          <button
            type="button"
            className="product-add"
            onClick={(e) => {
              e.preventDefault();
              add(p.id, p.price);
              setAdded(true);
            }}
          >
            {added ? "✓ Ditambahkan" : "+ Keranjang"}
          </button>
        )}
      </div>
    </>
  );

  if (fromSeller) return <article className="card pcard">{content}</article>;
  return <Link href={`/item/${p.id}`} className="card pcard">{content}</Link>;
}
