// Penyimpanan user sementara berbasis file JSON (data/users.json).
// Nanti ganti dengan Prisma (model User di prisma/schema.prisma). Hanya untuk server, jangan diimpor dari komponen client.
import fs from "node:fs";
import path from "node:path";
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";

export interface User {
  id: string;
  username: string;
  passwordHash: string; // format "salt:hash" (scrypt)
  fullName: string;
  address: string;
  phone: string;
  createdAt: string;
}
export type PublicUser = Omit<User, "passwordHash">;

const DIR = path.join(process.cwd(), "data");
const FILE = path.join(DIR, "users.json");

function readAll(): User[] {
  try {
    return JSON.parse(fs.readFileSync(FILE, "utf8")) as User[];
  } catch {
    return [];
  }
}

function writeAll(users: User[]) {
  fs.mkdirSync(DIR, { recursive: true });
  const tmp = `${FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(users, null, 2));
  fs.renameSync(tmp, FILE); // tulis atomik agar file tidak rusak di tengah jalan
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// Hash palsu untuk menyamakan waktu respons saat username tidak ditemukan (mencegah user enumeration via timing).
const DUMMY_HASH = hashPassword("dummy-password-for-timing");
export const burnPasswordCheck = (password: string) => verifyPassword(password, DUMMY_HASH);

export const toPublic = ({ passwordHash: _ph, ...rest }: User): PublicUser => rest;

export const findByUsername = (username: string) => readAll().find((u) => u.username === username);
export const findById = (id: string) => readAll().find((u) => u.id === id);

export function createUser(input: { username: string; password: string; fullName: string; address: string; phone: string }): User | "USERNAME_TAKEN" {
  const users = readAll();
  if (users.some((u) => u.username === input.username)) return "USERNAME_TAKEN";
  const user: User = {
    id: randomUUID(),
    username: input.username,
    passwordHash: hashPassword(input.password),
    fullName: input.fullName,
    address: input.address,
    phone: input.phone,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeAll(users);
  return user;
}


// Memperbarui data profil tanpa mengubah username atau password.
export function updateUserProfile(id: string, input: { fullName: string; address: string; phone: string }): User | null {
  const users = readAll();
  const index = users.findIndex((u) => u.id === id);
  if (index < 0) return null;
  users[index] = { ...users[index], ...input };
  writeAll(users);
  return users[index];
}
