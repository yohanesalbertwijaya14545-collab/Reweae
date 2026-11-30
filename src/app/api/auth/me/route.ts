import { NextRequest, NextResponse } from "next/server";
import { findById, toPublic } from "@/lib/users";
import { getUserIdFromRequest } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/auth/me: dipanggil AuthProvider saat halaman dibuka untuk tahu siapa yang sedang login.
export async function GET(req: NextRequest) {
  const uid = getUserIdFromRequest(req);
  const user = uid ? findById(uid) : undefined;
  return NextResponse.json({ user: user ? toPublic(user) : null });
}
