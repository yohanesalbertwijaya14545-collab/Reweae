// Hook = fungsi khusus React yang namanya diawali "use" dan boleh memakai useState/useEffect.
// Hook ini mengurus produk yang diposting penjual (disimpan di localStorage, bukan database).
// Dipakai di katalog, keranjang, checkout, dan halaman toko, jadi logikanya cukup ditulis sekali di sini.

import { useEffect, useState } from "react";
import type { Product } from "@/data/mockData";
import { readJSON, STORAGE_KEYS, writeJSON } from "@/lib/storage";

export function useSellerProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  // localStorage hanya ada di browser, jadi dibaca di useEffect (setelah halaman tampil).
  useEffect(() => {
    setProducts(readJSON<Product[]>(STORAGE_KEYS.sellerProducts, []));
  }, []);

  // Produk baru ditaruh paling depan, lalu disimpan ke localStorage.
  const addProduct = (product: Product) => {
    const updated = [product, ...products];
    writeJSON(STORAGE_KEYS.sellerProducts, updated);
    setProducts(updated);
  };

  return { products, addProduct };
}
