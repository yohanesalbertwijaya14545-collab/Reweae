"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/components/AuthProvider";

// Gerbang utama aplikasi: hanya halaman login dan daftar yang bisa dibuka tanpa login.
// Semua halaman lain (children) ditampilkan di dalam <main>, dengan Navbar di atasnya.
export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  // Arahkan ke halaman yang sesuai setelah status login selesai dicek.
  useEffect(() => {
    if (ready && !user && !isAuthPage) router.replace("/login"); // belum login → ke login
    if (ready && user && isAuthPage) router.replace("/"); // sudah login → tidak perlu login lagi
  }, [ready, user, isAuthPage, router]);

  if (!ready) {
    return <main className="container"><p className="muted center">Memeriksa sesi akun...</p></main>;
  }

  const isRedirecting = (!user && !isAuthPage) || (user && isAuthPage);
  if (isRedirecting) {
    return <main className="container"><p className="muted center">Membuka halaman...</p></main>;
  }

  return (
    <>
      {user && <Navbar />}
      <main className="container">{children}</main>
    </>
  );
}
