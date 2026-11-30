import { NextResponse } from "next/server";
import { burnPasswordCheck, findByUsername, toPublic, verifyPassword } from "@/lib/users";
import { COOKIE_NAME, cookieOptions, createToken } from "@/lib/session";
import { normalizeUsername } from "@/lib/validation";

export const runtime = "nodejs";

// POST /api/auth/login: memeriksa username + password, lalu menyimpan sesi di cookie.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const username = normalizeUsername(String(body?.username ?? ""));
  const password = String(body?.password ?? "");
  if (!username || !password || password.length > 72) return NextResponse.json({ error: "Username dan password wajib diisi." }, { status: 400 });

  const user = findByUsername(username);
  // Pesan sama untuk "username tidak ada" dan "password salah" agar akun tidak bisa ditebak.
  if (!user) {
    burnPasswordCheck(password);
    return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });
  }
  if (!verifyPassword(password, user.passwordHash)) return NextResponse.json({ error: "Username atau password salah." }, { status: 401 });

  const res = NextResponse.json({ user: toPublic(user) });
  res.cookies.set(COOKIE_NAME, createToken(user.id), cookieOptions());
  return res;
}
