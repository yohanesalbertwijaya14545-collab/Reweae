import { NextResponse } from "next/server";
import { validateRegister } from "@/lib/validation";
import { createUser, toPublic } from "@/lib/users";
import { COOKIE_NAME, cookieOptions, createToken } from "@/lib/session";

export const runtime = "nodejs";

// POST /api/auth/register: memvalidasi data, membuat akun baru, lalu langsung login (cookie sesi).
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });

  const { data, errors } = validateRegister(body);
  if (!data) return NextResponse.json({ errors }, { status: 400 });

  const user = createUser(data);
  if (user === "USERNAME_TAKEN") return NextResponse.json({ errors: { username: "Username sudah dipakai." } }, { status: 409 });

  const res = NextResponse.json({ user: toPublic(user) }, { status: 201 });
  res.cookies.set(COOKIE_NAME, createToken(user.id), cookieOptions());
  return res;
}
