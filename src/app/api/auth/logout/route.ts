import { NextResponse } from "next/server";
import { COOKIE_NAME, cookieOptions } from "@/lib/session";

export const runtime = "nodejs";

// POST /api/auth/logout: menghapus cookie sesi.
export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", cookieOptions(0));
  return res;
}
