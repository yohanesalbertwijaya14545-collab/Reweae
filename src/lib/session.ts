// Sesi login: cookie httpOnly berisi token bertanda tangan HMAC (tidak bisa dipalsukan tanpa SESSION_SECRET).
import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export const COOKIE_NAME = "reware_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 hari

function secret(): string {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET (min. 16 karakter) wajib diatur di production");
  return "dev-only-secret-ganti-di-env-local";
}

const sign = (data: string) => createHmac("sha256", secret()).update(data).digest("base64url");

export function createToken(userId: string): string {
  const payload = Buffer.from(JSON.stringify({ uid: userId, exp: Math.floor(Date.now() / 1000) + MAX_AGE })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

// Mengembalikan userId bila token valid dan belum kedaluwarsa, selain itu null.
export function verifyToken(token: string | undefined): string | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const { uid, exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof uid === "string" && typeof exp === "number" && exp > Date.now() / 1000 ? uid : null;
  } catch {
    return null;
  }
}

// Membaca cookie sesi dari sebuah request, lalu mengembalikan userId (atau null kalau belum login).
export function getUserIdFromRequest(req: NextRequest): string | null {
  return verifyToken(req.cookies.get(COOKIE_NAME)?.value);
}

export const cookieOptions = (maxAge = MAX_AGE) => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});
