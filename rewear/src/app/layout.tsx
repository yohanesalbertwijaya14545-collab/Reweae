import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CartProvider from "@/components/CartProvider";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "reware - Thrift Fashion",
  description: "Jual beli baju bekas dengan label kondisi jelas dan foto minus transparan.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="container">{children}</main>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
