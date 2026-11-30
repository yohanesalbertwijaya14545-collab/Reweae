"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, type Size } from "@/data/mockData";
import FilterBar, { type Filters } from "./FilterBar";
import ProductCard from "./ProductCard";

export default function CatalogView() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase();
  const initialSize = params.get("size") as Size | null;

  const empty: Filters = { sizes: initialSize ? [initialSize] : [], conditions: [], category: params.get("category") ?? "", sort: "" };
  const [filters, setFilters] = useState<Filters>(empty);

  const items = useMemo(() => {
    let list = products.filter((p) => {
      if (q && ![p.title, p.brand, p.category].some((x) => x.toLowerCase().includes(q))) return false;
      if (filters.sizes.length && !filters.sizes.includes(p.size)) return false;
      if (filters.conditions.length && !filters.conditions.includes(p.condition)) return false;
      if (filters.category && p.category !== filters.category) return false;
      return true;
    });
    if (filters.sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (filters.sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return list;
  }, [q, filters]);

  return (
    <>
      <h2>{q ? `Hasil untuk “${q}”` : "Katalog"}</h2>
      <FilterBar filters={filters} onChange={setFilters} onReset={() => setFilters({ sizes: [], conditions: [], category: "", sort: "" })} />
      {items.length === 0 ? (
        <p className="muted">Belum ada barang yang cocok.</p>
      ) : (
        <div className="grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
