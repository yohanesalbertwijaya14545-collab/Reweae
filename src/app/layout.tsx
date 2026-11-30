import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import CartProvider from "@/components/CartProvider";
import AuthProvider from "@/components/AuthProvider";

// Judul dan deskripsi tab browser. Next.js membaca `metadata` ini secara otomatis.
export const metadata: Metadata = {
  title: "reware - Thrift Fashion",
  description: "Jual beli baju bekas dengan label kondisi jelas dan foto minus transparan.",
  icons: { icon: "/favicon.ico" },
};

// layout.tsx membungkus SEMUA halaman; `children` adalah isi halaman yang sedang dibuka.
// Urutan pembungkus (dari luar ke dalam):
//   AuthProvider → menyimpan siapa yang login
//   CartProvider → menyimpan isi keranjang
//   AppShell     → navbar + penjaga login
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <AuthProvider>
          <CartProvider>
            <AppShell>{children}</AppShell>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
