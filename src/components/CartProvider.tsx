"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { readJSON, STORAGE_KEYS, writeJSON } from "@/lib/storage";

// KERANJANG: disimpan di localStorage (sementara, sebelum ada backend).
// Harga disimpan per item karena bisa berbeda dari harga produk (mis. hasil nego).
//
// Pola "Provider": state keranjang dibuat sekali di sini, lalu semua komponen di dalam <CartProvider>
// (lihat app/layout.tsx) bisa mengambilnya lewat hook useCart().
export interface CartEntry {
  productId: string;
  price: number;
}

interface CartContextValue {
  items: CartEntry[];
  add: (productId: string, price: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart harus dipakai di dalam <CartProvider>");
  return context;
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [loaded, setLoaded] = useState(false); // supaya keranjang kosong tidak menimpa data tersimpan

  // 1) Saat pertama tampil: ambil keranjang yang tersimpan.
  useEffect(() => {
    setItems(readJSON<CartEntry[]>(STORAGE_KEYS.cart, []));
    setLoaded(true);
  }, []);

  // 2) Setiap keranjang berubah: simpan lagi.
  useEffect(() => {
    if (loaded) writeJSON(STORAGE_KEYS.cart, items);
  }, [items, loaded]);

  // Menambah barang. Kalau sudah ada, hanya harganya yang diperbarui (mis. setelah nego).
  const add = useCallback((productId: string, price: number) => {
    setItems((current) => {
      const exists = current.some((item) => item.productId === productId);
      if (exists) return current.map((item) => (item.productId === productId ? { ...item, price } : item));
      return [...current, { productId, price }];
    });
  }, []);

  const remove = useCallback((productId: string) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  return <CartContext.Provider value={{ items, add, remove, clear }}>{children}</CartContext.Provider>;
}
