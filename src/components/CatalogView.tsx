"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, sortByNewest, type Product, type Size } from "@/data/mockData";
import { useSellerProducts } from "@/hooks/useSellerProducts";
import FilterBar, { type Filters } from "./FilterBar";
import ProductCard from "./ProductCard";

const NO_FILTERS: Filters = { sizes: [], conditions: [], category: "", sort: "" };

// Menyaring produk berdasarkan kata pencarian dan pilihan filter.
function filterProducts(list: Product[], query: string, filters: Filters): Product[] {
  return list.filter((p) => {
    if (query && ![p.title, p.brand, p.category].some((text) => text.toLowerCase().includes(query))) return false;
    if (filters.sizes.length && !filters.sizes.includes(p.size)) return false;
    if (filters.conditions.length && !filters.conditions.includes(p.condition)) return false;
    if (filters.category && p.category !== filters.category) return false;
    return true;
  });
}

// Mengurutkan produk. Tanpa pilihan urutan = dari yang terbaru.
function sortProducts(list: Product[], sort: Filters["sort"]): Product[] {
  if (sort === "price_asc") return [...list].sort((a, b) => a.price - b.price);
  if (sort === "price_desc") return [...list].sort((a, b) => b.price - a.price);
  return sortByNewest(list);
}

// Isi halaman katalog. Kata pencarian dan filter awal dibaca dari URL, contoh: /catalog?q=jaket&category=Outer
export default function CatalogView() {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").toLowerCase();
  const sizeFromUrl = params.get("size") as Size | null;

  const [filters, setFilters] = useState<Filters>({
    ...NO_FILTERS,
    sizes: sizeFromUrl ? [sizeFromUrl] : [],
    category: params.get("category") ?? "",
  });
  const { products: sellerProducts } = useSellerProducts();

  const visibleProducts = useMemo(
    () => sortProducts(filterProducts([...sellerProducts, ...products], query, filters), filters.sort),
    [query, filters, sellerProducts],
  );

  return (
    <>
      <h2>{query ? `Hasil untuk “${query}”` : "Katalog"}</h2>
      <FilterBar filters={filters} onChange={setFilters} onReset={() => setFilters(NO_FILTERS)} />
      {visibleProducts.length === 0 ? (
        <p className="muted">Belum ada barang yang cocok.</p>
      ) : (
        <div className="grid">
          {visibleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
