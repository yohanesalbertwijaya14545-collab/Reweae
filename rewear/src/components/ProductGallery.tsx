"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/mockData";

// Foto detail + foto area cacat/minus (ditandai khusus).
export default function ProductGallery({ product: p }: { product: Product }) {
  const media = [
    ...p.photos.map((src) => ({ src, defect: false })),
    ...p.defectPhotos.map((src) => ({ src, defect: true })),
  ];
  const [active, setActive] = useState(0);
  const cur = media[active];

  return (
    <div className="gallery">
      <Image src={cur.src} alt={p.title} width={600} height={800} priority />
      {cur.defect && <div className="err" style={{ marginTop: 8 }}>📍 Foto area cacat / minus</div>}
      <div className="thumbs">
        {media.map((m, i) => (
          <button key={m.src} className={i === active ? "on" : ""} onClick={() => setActive(i)} title={m.defect ? "Foto minus" : "Foto"}>
            <Image src={m.src} alt="" width={64} height={80} />
          </button>
        ))}
      </div>
    </div>
  );
}
