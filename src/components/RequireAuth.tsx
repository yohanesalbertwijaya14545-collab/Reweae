"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "./AuthProvider";

// Membungkus halaman yang wajib login (dipakai di layout.tsx tiap folder halaman).
// Catatan: ini hanya mengatur tampilan. Pengecekan data yang sebenarnya tetap harus dilakukan di API.
export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  if (!ready || !user) return <p className="muted center">Memuat...</p>;
  return <>{children}</>;
}
