"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { CATEGORIES, SIZES } from "@/data/mockData";
import { useAuth } from "./AuthProvider";
import { useCart } from "./CartProvider";

const LINKS = [
  { href: "/catalog", label: "Katalog" },
  { href: "/chat", label: "Chat" },
  { href: "/orders", label: "Pesanan" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { items } = useCart();
  const { user, ready, logout } = useAuth();
  const [q, setQ] = useState("");

  const onLogout = async () => {
    await logout();
    router.push("/");
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : "/catalog");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="logo">
          re<span>ware</span>
        </Link>

        {/* Mega menu: muncul saat hover / fokus keyboard */}
        <div className="mega">
          <Link href="/catalog" className="chip">Kategori ▾</Link>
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

        <form className="search" onSubmit={onSearch}>
          <input placeholder="Cari kemeja, jaket, sneakers..." value={q} onChange={(e) => setQ(e.target.value)} />
        </form>

        <nav className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname.startsWith(l.href) ? "active" : ""}>
              {l.label}
            </Link>
          ))}
          <Link href="/cart" className={pathname === "/cart" ? "active" : ""}>
            Keranjang{items.length > 0 && <b className="badge">{items.length}</b>}
          </Link>

          {ready && (user ? (
            <>
              <span className="muted">Halo, <b>{user.username}</b></span>
              <button className="link" onClick={onLogout}>Keluar</button>
            </>
          ) : (
            <>
              <Link href="/login" className="chip">Masuk</Link>
              <Link href="/register" className="btn" style={{ padding: "6px 12px", fontSize: 13 }}>Daftar</Link>
            </>
          ))}
        </nav>
      </div>
    </header>
  );
}
