import { NextRequest, NextResponse } from "next/server";
import { findById, toPublic, updateUserProfile } from "@/lib/users";
import { getUserIdFromRequest } from "@/lib/session";
import { validateProfile } from "@/lib/validation";

export const runtime = "nodejs";

// PATCH /api/auth/profile: menyimpan perubahan nama, alamat, dan nomor telepon user yang sedang login.
export async function PATCH(req: NextRequest) {
  // 1) Pastikan user login
  const uid = getUserIdFromRequest(req);
  if (!uid || !findById(uid)) return NextResponse.json({ error: "Silakan masuk kembali." }, { status: 401 });

  // 2) Periksa isian
  const body = await req.json().catch(() => null);
  const { data, errors } = validateProfile(body ?? {});
  if (!data) return NextResponse.json({ errors }, { status: 400 });

  // 3) Simpan
  const updated = updateUserProfile(uid, data);
  if (!updated) return NextResponse.json({ error: "Akun tidak ditemukan." }, { status: 404 });
  return NextResponse.json({ user: toPublic(updated) });
}
