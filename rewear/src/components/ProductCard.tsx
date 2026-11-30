import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/mockData";
import { rp } from "@/lib/format";
import ConditionBadge from "./ConditionBadge";

export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link href={`/item/${p.id}`} className="card pcard">
      <Image src={p.photos[0]} alt={p.title} width={600} height={800} />
      <div className="info">
        <div className="title">{p.title}</div>
        <div className="price">{rp(p.price)}</div>
        <div style={{ marginTop: 6 }}>
          <span className="tag">{p.size}</span>
          <ConditionBadge code={p.condition} />
        </div>
      </div>
    </Link>
  );
}
