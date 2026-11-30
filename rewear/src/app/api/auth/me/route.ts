import { NextRequest, NextResponse } from "next/server";
import { findById, toPublic } from "@/lib/users";
import { COOKIE_NAME, verifyToken } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Dipanggil AuthProvider saat halaman dibuka untuk tahu siapa yang sedang login.
export async function GET(req: NextRequest) {
  const uid = verifyToken(req.cookies.get(COOKIE_NAME)?.value);
  const user = uid ? findById(uid) : undefined;
  return NextResponse.json({ user: user ? toPublic(user) : null });
}
