import Link from "next/link";
import { CATEGORIES, products, sortByNewest, type Category } from "@/data/mockData";
import ProductCard from "@/components/ProductCard";

// Simbol hiasan untuk tiap kategori di beranda.
const CATEGORY_ICONS: Record<Category, string> = {
  Atasan: "♧",
  Bawahan: "▤",
  Outer: "◇",
  Dress: "✿",
  Sepatu: "⌁",
  Aksesoris: "✧",
};

// Beranda (alamat "/"). Ini Server Component: dijalankan di server, jadi tidak perlu "use client".
export default function Home() {
  const latestProducts = sortByNewest(products).slice(0, 8);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">PRELOVED. RELOVED.</p>
        <h1>Style baru. <span>Jejak lebih kecil.</span></h1>
        <p>Temukan pakaian preloved pilihan yang punya cerita baru untuk kamu.</p>
        <Link href="/catalog" className="hero-cta">Jelajahi koleksi <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="category-tiles" aria-label="Pilih kategori">
        {CATEGORIES.map((category) => (
          <Link key={category} href={`/catalog?category=${encodeURIComponent(category)}`} className="category-tile">
            <span className="category-art" aria-hidden="true">{CATEGORY_ICONS[category]}</span>
            <strong>{category}</strong>
            <span className="category-caption">Jelajahi</span>
          </Link>
        ))}
      </section>

      <div className="row between">
        <div><p className="eyebrow">PILIHAN MINGGU INI</p><h2>Baru masuk</h2></div>
        <Link href="/catalog" className="muted">Lihat semua →</Link>
      </div>
      <div className="grid">
        {latestProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
