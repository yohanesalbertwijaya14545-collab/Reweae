import Link from "next/link";
import { CATEGORIES, products } from "@/data/mockData";
import ProductCard from "@/components/ProductCard";

// Beranda
export default function Home() {
  const latest = [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 8);

  return (
    <>
      <section className="hero">
        <h1>Thrift cerdas, gaya tetap kece ♻️</h1>
        <p>Jual beli baju bekas dengan label kondisi jelas, foto minus transparan, dan pembayaran aman.</p>
      </section>

      <div className="filters">
        {CATEGORIES.map((c) => (
          <Link key={c} href={`/catalog?category=${encodeURIComponent(c)}`} className="chip">{c}</Link>
        ))}
      </div>

      <div className="row between">
        <h2>Baru masuk</h2>
        <Link href="/catalog" className="muted">Lihat semua →</Link>
      </div>
      <div className="grid">
        {latest.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
