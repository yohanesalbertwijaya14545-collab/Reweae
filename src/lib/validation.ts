// Validasi dipakai di browser (umpan balik cepat) dan di server (yang sebenarnya menentukan).

export interface RegisterInput {
  username: string;
  password: string;
  fullName: string;
  address: string;
  phone: string;
}

export type FieldErrors = Partial<Record<keyof RegisterInput, string>>;

export const USERNAME_RE = /^[a-z0-9_]{3,20}$/;
// Nomor HP Indonesia: 08xx..., +628xx..., atau 628xx... (total 10-13 digit setelah 0/62)
export const PHONE_RE = /^(\+62|62|0)8[0-9]{8,11}$/;

export const normalizeUsername = (v: string) => v.trim().toLowerCase();
export const normalizePhone = (v: string) => v.replace(/[\s-]/g, "");

export function validateRegister(input: Partial<RegisterInput>): { data?: RegisterInput; errors?: FieldErrors } {
  const errors: FieldErrors = {};
  const username = normalizeUsername(String(input.username ?? ""));
  const password = String(input.password ?? "");
  const fullName = String(input.fullName ?? "").trim().replace(/\s+/g, " ");
  const address = String(input.address ?? "").trim();
  const phone = normalizePhone(String(input.phone ?? ""));

  if (!USERNAME_RE.test(username)) errors.username = "Username 3-20 karakter: huruf kecil, angka, atau underscore.";
  if (password.length < 8) errors.password = "Password minimal 8 karakter.";
  else if (password.length > 72) errors.password = "Password maksimal 72 karakter.";
  else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) errors.password = "Password harus mengandung huruf dan angka.";
  if (fullName.length < 3 || fullName.length > 60) errors.fullName = "Nama asli 3-60 karakter.";
  if (address.length < 10 || address.length > 300) errors.address = "Alamat lengkap 10-300 karakter (jalan, kota, kode pos).";
  if (!PHONE_RE.test(phone)) errors.phone = "Nomor telepon tidak valid (contoh: 081234567890).";

  if (Object.keys(errors).length) return { errors };
  return { data: { username, password, fullName, address, phone } };
}

// ---------- Validasi edit profil ----------
// Dipakai API /api/auth/profile. Username dan password tidak bisa diubah dari sini.

export interface ProfileInput {
  fullName: string;
  address: string;
  phone: string;
}

export type ProfileErrors = Partial<Record<keyof ProfileInput, string>>;

export function validateProfile(input: Partial<ProfileInput>): { data?: ProfileInput; errors?: ProfileErrors } {
  const errors: ProfileErrors = {};
  const fullName = String(input.fullName ?? "").trim().replace(/\s+/g, " ");
  const address = String(input.address ?? "").trim();
  const phone = normalizePhone(String(input.phone ?? ""));

  if (fullName.length < 3 || fullName.length > 60) errors.fullName = "Nama harus berisi 3-60 karakter.";
  if (address.length < 10 || address.length > 300) errors.address = "Alamat harus berisi 10-300 karakter.";
  if (!PHONE_RE.test(phone)) errors.phone = "Nomor telepon tidak valid.";

  if (Object.keys(errors).length) return { errors };
  return { data: { fullName, address, phone } };
}
