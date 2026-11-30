"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

// Keranjang disimpan di localStorage (sementara, sebelum ada backend).
// Harga bisa berbeda dari harga produk (mis. hasil nego), jadi disimpan per item.
export interface CartEntry {
  productId: string;
  price: number;
}

interface CartCtx {
  items: CartEntry[];
  add: (productId: string, price: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "reware_cart";

export function useCart(): CartCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart harus dipakai di dalam <CartProvider>");
  return c;
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  const add = useCallback((productId: string, price: number) => {
    setItems((cur) => {
      const exist = cur.find((i) => i.productId === productId);
      if (exist) return cur.map((i) => (i.productId === productId ? { ...i, price } : i));
      return [...cur, { productId, price }];
    });
  }, []);
  const remove = useCallback((id: string) => setItems((cur) => cur.filter((i) => i.productId !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  return <Ctx.Provider value={{ items, add, remove, clear }}>{children}</Ctx.Provider>;
}
