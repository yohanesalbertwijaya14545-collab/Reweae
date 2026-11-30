"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/mockData";

// Galeri foto di halaman detail: foto utama + foto area cacat/minus (diberi penanda khusus).
export default function ProductGallery({ product: p }: { product: Product }) {
  const media = [
    ...p.photos.map((src) => ({ src, defect: false })),
    ...p.defectPhotos.map((src) => ({ src, defect: true })),
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const current = media[activeIndex];

  return (
    <div className="gallery">
      <Image src={current.src} alt={p.title} width={600} height={800} priority />
      {current.defect && <div className="err" style={{ marginTop: 8 }}>📍 Foto area cacat / minus</div>}
      <div className="thumbs">
        {media.map((m, index) => (
          // key memakai index karena satu URL foto bisa muncul dua kali (foto utama sekaligus foto minus)
          <button key={index} className={index === activeIndex ? "on" : ""} onClick={() => setActiveIndex(index)} title={m.defect ? "Foto minus" : "Foto"}>
            <Image src={m.src} alt="" width={64} height={80} />
          </button>
        ))}
      </div>
    </div>
  );
}
