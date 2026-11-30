import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/mockData";
import { rp } from "@/lib/format";

interface Props {
  product: Product;
  price: number;
  onRemove: () => void;
}

export default function CartItemRow({ product: p, price, onRemove }: Props) {
  return (
    <div className="row between">
      <div className="row">
        <Image src={p.photos[0]} alt="" width={56} height={72} style={{ objectFit: "cover", borderRadius: 8 }} />
        <div>
          <Link href={`/item/${p.id}`}>{p.title}</Link>
          <div className="muted">{p.size}</div>
        </div>
      </div>
      <div className="row">
        <div>
          {price < p.price && <span className="tag">Harga nego</span>}
          <b>{rp(price)}</b>
        </div>
        <button className="link" onClick={onRemove}>Hapus</button>
      </div>
    </div>
  );
}
