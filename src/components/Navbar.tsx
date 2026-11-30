"use client";

// NAVBAR: edit susunan menu/ikon di file ini. Warna, jarak, dan ukuran diatur di globals.css.
// Menu profil (nama, dropdown, mode gelap) ada di ProfileMenu.tsx.

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { CATEGORIES, SIZES } from "@/data/mockData";
import { useAuth } from "./AuthProvider";
import { useCart } from "./CartProvider";
import ProfileMenu from "./ProfileMenu";

// Menu ikon di navbar. `badge` = angka notifikasi kecil (opsional).
const NAV_LINKS = [
  { href: "/catalog", label: "Katalog", icon: "▦" },
  { href: "/chat", label: "Chat", icon: "▱", badge: 1 },
  { href: "/orders", label: "Pesanan", icon: "▤" },
  { href: "/seller", label: "Toko Saya", icon: "♧" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { items } = useCart();
  const { user } = useAuth();
  const [query, setQuery] = useState("");

  // Navbar hanya ditampilkan setelah login (lihat AppShell).
  if (!user) return null;

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const keyword = query.trim();
    router.push(keyword ? `/catalog?q=${encodeURIComponent(keyword)}` : "/catalog");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="logo" aria-label="Reware beranda">re<span>ware</span></Link>

        {/* Menu "Kategori" yang terbuka saat disorot kursor (gaya diatur di CSS) */}
        <div className="mega">
          <Link href="/catalog" className="chip">Kategori <span aria-hidden="true">⌄</span></Link>
          <div className="mega-panel">
            <div>
              <h4>Kategori</h4>
              {CATEGORIES.map((c) => (
                <Link key={c} href={`/catalog?category=${encodeURIComponent(c)}`}>{c}</Link>
              ))}
            </div>
            <div>
              <h4>Ukuran</h4>
              {SIZES.map((s) => (
                <Link key={s} href={`/catalog?size=${encodeURIComponent(s)}`}>{s}</Link>
              ))}
            </div>
          </div>
        </div>

        <form className="search" onSubmit={onSearch} role="search">
          <input aria-label="Cari produk" placeholder="Cari kemeja, jaket, sneakers..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </form>

        <nav className="nav-links" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-label={link.label}
              title={link.label}
              className={`nav-icon-link ${pathname.startsWith(link.href) ? "active" : ""}`}
            >
              <span className="nav-symbol" aria-hidden="true">{link.icon}</span>
              {link.badge ? <span className="nav-notification">{link.badge}</span> : null}
              <span className="nav-icon-label">{link.label}</span>
            </Link>
          ))}

          <Link href="/cart" className={`nav-cart ${pathname === "/cart" ? "active" : ""}`} aria-label={`Keranjang, ${items.length} barang`} title="Keranjang">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
            {items.length > 0 && <span className="nav-cart-count">{items.length}</span>}
          </Link>

          <ProfileMenu user={user} />
        </nav>
      </div>
    </header>
  );
}
