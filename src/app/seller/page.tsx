"use client";

// HALAMAN TOKO (/seller): membuat nama toko dan memposting pakaian (demo).
// Nama toko dan produk disimpan di localStorage browser, bukan database server.

import { useEffect, useState } from "react";
import type { Product } from "@/data/mockData";
import { useAuth } from "@/components/AuthProvider";
import { useSellerProducts } from "@/hooks/useSellerProducts";
import { readText, STORAGE_KEYS, writeText } from "@/lib/storage";
import StoreNameForm from "@/components/seller/StoreNameForm";
import NewListingForm from "@/components/seller/NewListingForm";
import SellerListings from "@/components/seller/SellerListings";

export default function SellerPage() {
  const { user } = useAuth();
  const { products: myProducts, addProduct } = useSellerProducts();
  const [savedStore, setSavedStore] = useState(""); // nama toko yang aktif
  const [notice, setNotice] = useState(""); // pesan hasil aksi terakhir

  // Ambil nama toko yang tersimpan. Kalau belum ada, pakai "<username> closet".
  useEffect(() => {
    setSavedStore(readText(STORAGE_KEYS.storeName) || `${user?.username ?? "user"} closet`);
  }, [user]);

  const saveStoreName = (input: string) => {
    const name = input.trim();
    if (!name) return setNotice("Isi nama toko terlebih dahulu.");
    writeText(STORAGE_KEYS.storeName, name);
    setSavedStore(name);
    setNotice("Nama toko tersimpan di browser ini.");
  };

  const publishProduct = (product: Product) => {
    addProduct(product);
    setNotice("Produk berhasil diposting di demo ini. Buka katalog untuk melihat hasilnya.");
  };

  return (
    <div className="seller-page">
      <header className="seller-hero">
        <p className="eyebrow">SELLER STUDIO</p>
        <h1>Toko kamu, <span>cerita kamu.</span></h1>
        <p>Jual pakaian yang sudah tidak kamu pakai dan beri kesempatan untuk pemilik baru.</p>
        <div className="seller-store-label">TOKO AKTIF <b>{savedStore || "Toko Saya"}</b></div>
      </header>

      <div className="seller-layout">
        <StoreNameForm onSave={saveStoreName} />
        <NewListingForm
          sellerName={savedStore || user?.username || "Toko Saya"}
          notice={notice}
          onNotice={setNotice}
          onPublish={publishProduct}
        />
      </div>

      <SellerListings products={myProducts} />

      <p className="muted small">Catatan demo: nama toko dan produk disimpan di localStorage browser, belum ke database dan belum tersinkron ke akun/perangkat lain.</p>
    </div>
  );
}
