import Link from "next/link";
import type { Product } from "@/data/mockData";
import { rp } from "@/lib/format";

// Daftar produk yang sudah diposting penjual ("closet").
export default function SellerListings({ products }: { products: Product[] }) {
  return (
    <section className="seller-listings">
      <div className="row between">
        <div><p className="eyebrow">YOUR CLOSET</p><h2>Listing kamu ({products.length})</h2></div>
        <Link href="/catalog" className="text-link">Lihat katalog ↗</Link>
      </div>

      {products.length ? (
        <div className="grid">
          {products.map((p) => (
            <article className="card pcard" key={p.id}>
              <img src={p.photos[0]} alt={p.title} />
              <div className="info">
                <p className="title">{p.title}</p>
                <p className="price">{rp(p.price)}</p>
                <span className="tag">{p.category}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-listing">Belum ada listing. Isi form di atas untuk mulai menjual pakaian.</div>
      )}
    </section>
  );
}
