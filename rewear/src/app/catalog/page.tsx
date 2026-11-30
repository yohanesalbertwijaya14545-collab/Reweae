import { Suspense } from "react";
import CatalogView from "@/components/CatalogView";

// Halaman Katalog (Grid Produk). useSearchParams wajib dibungkus Suspense.
export default function CatalogPage() {
  return (
    <Suspense fallback={<p className="muted">Memuat...</p>}>
      <CatalogView />
    </Suspense>
  );
}
