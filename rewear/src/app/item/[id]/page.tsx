import { notFound } from "next/navigation";
import { CONDITIONS, getProduct } from "@/data/mockData";
import { rp } from "@/lib/format";
import ConditionBadge from "@/components/ConditionBadge";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";

// Halaman Detail Produk Dinamis. Di Next 15, `params` berupa Promise.
export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) notFound();
  const cond = CONDITIONS.find((c) => c.code === p.condition);

  return (
    <div className="detail">
      <ProductGallery product={p} />

      <div className="stack">
        <div>
          <h1>{p.title}</h1>
          <div className="big">{rp(p.price)}</div>
          <span className="tag">{p.size}</span>
          <span className="tag">{p.category}</span>
          {p.brand && <span className="tag">{p.brand}</span>}
          <ConditionBadge code={p.condition} />
        </div>

        <div className="box">
          <b>Panduan kondisi: {cond?.label}</b>
          <p className="muted" style={{ margin: "6px 0 0" }}>{cond?.desc}</p>
        </div>

        <p>{p.description}</p>
        <p className="muted">Penjual: <b>{p.seller}</b></p>

        <ProductActions product={p} />
      </div>
    </div>
  );
}
