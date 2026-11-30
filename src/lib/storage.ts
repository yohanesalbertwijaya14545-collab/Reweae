// Pembungkus kecil untuk localStorage (penyimpanan di browser).
// Semua nama key dikumpulkan di sini supaya tidak salah ketik di banyak file.
// Hanya dipakai dari komponen client ("use client"), karena localStorage tidak ada di server.

export const STORAGE_KEYS = {
  cart: "reware_cart", // isi keranjang
  wishlist: "reware_wishlist", // daftar id produk yang di-wishlist
  sellerProducts: "reware-seller-products", // produk yang diposting dari halaman /seller
  storeName: "reware-store-name", // nama toko
  theme: "reware-theme", // "dark" atau "light"
} as const;

// Membaca data JSON. Kalau kosong atau rusak, kembalikan `fallback` supaya aplikasi tidak error.
export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

// Menyimpan data sebagai JSON. Kegagalan (mis. mode private) diabaikan.
export function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

// Versi untuk teks biasa (bukan JSON).
export function readText(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeText(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
