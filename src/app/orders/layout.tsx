import RequireAuth from "@/components/RequireAuth";

// layout.tsx di dalam folder berlaku untuk semua halaman di folder ini: halaman /orders hanya terbuka kalau sudah login.
export default function OrdersLayout({ children }: { children: React.ReactNode }) {
  return <RequireAuth>{children}</RequireAuth>;
}
