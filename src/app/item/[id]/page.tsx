import { notFound } from "next/navigation";
import { CONDITIONS, getProduct } from "@/data/mockData";
import { rp } from "@/lib/format";
import ConditionBadge from "@/components/ConditionBadge";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";

// Halaman detail produk dinamis. Folder [id] artinya bagian URL ini berubah-ubah:
// /item/1, /item/2, dst. Nilainya tersedia di `params`.
// Di Next.js 15, `params` berupa Promise, jadi dibaca dengan `await`.
export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound(); // id tidak ada → tampilkan halaman 404
  const condition = CONDITIONS.find((c) => c.code === product.condition);

  return (
    <div className="detail">
      <ProductGallery product={product} />

      <div className="stack">
        <div>
          <h1>{product.title}</h1>
          <div className="big">{rp(product.price)}</div>
          <span className="tag">{product.size}</span>
          <span className="tag">{product.category}</span>
          {product.brand && <span className="tag">{product.brand}</span>}
          <ConditionBadge code={product.condition} />
        </div>

        <div className="box">
          <b>Panduan kondisi: {condition?.label}</b>
          <p className="muted" style={{ margin: "6px 0 0" }}>{condition?.desc}</p>
        </div>

        <p>{product.description}</p>
        <p className="muted">Penjual: <b>{product.seller}</b></p>

        <ProductActions product={product} />
      </div>
    </div>
  );
}
