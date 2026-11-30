// Mengubah isi keranjang (id + harga) menjadi daftar baris lengkap dengan data produknya,
// plus subtotal. Dipakai di halaman keranjang dan checkout.

import { useMemo } from "react";
import { getProduct, type Product } from "@/data/mockData";
import { useCart } from "@/components/CartProvider";
import { useSellerProducts } from "./useSellerProducts";

export interface CartLine {
  product: Product;
  price: number; // bisa lebih murah dari harga produk (hasil nego)
}

export function useCartLines() {
  const { items } = useCart();
  const { products: sellerProducts } = useSellerProducts();

  const lines = useMemo(
    () =>
      items.flatMap((item): CartLine[] => {
        // Produk bisa berasal dari data demo atau dari produk yang diposting penjual.
        const product = getProduct(item.productId) ?? sellerProducts.find((p) => p.id === item.productId);
        return product ? [{ product, price: item.price }] : [];
      }),
    [items, sellerProducts],
  );

  const subtotal = lines.reduce((sum, line) => sum + line.price, 0);

  return { lines, subtotal };
}
