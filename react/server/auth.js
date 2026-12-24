import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { query } from "./db.js";

const cookieName = "sesi_admin";
const days = 7;
const maxTries = 5; // per 15 menit untuk tiap alamat IP
const minLength = 12;

const hash = (value) => createHash("sha256").update(value).digest();
const hex = (value) => hash(value).toString("hex");
const tokenOf = (request) => (request.headers.get("cookie") ?? "").match(new RegExp(`(?:^|;\\s*)${cookieName}=([\\w-]+)`))?.[1];

const cookie = (request, value, maxAge) => {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${cookieName}=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
};

export async function isAdmin(request) {
  const token = tokenOf(request);
  if (!token) return false;
  const rows = await query("select 1 as ok from sessions where token_hash = $1 and expires_at > now()", [hex(token)]);
  return rows.length > 0;
}

// Mengembalikan { cookie } atau { error, status }
export async function login(request, password) {
  const correct = process.env.ADMIN_PASSWORD ?? "";
  if (correct.length < minLength) return { status: 503, error: `ADMIN_PASSWORD belum diatur atau kurang dari ${minLength} karakter.` };

  const ip = request.headers.get("x-real-ip") ?? "lokal";
  await query("delete from login_attempts where at < now() - interval '15 minutes'");
  await query("insert into login_attempts (ip) values ($1)", [ip]);
  const [{ tries }] = await query("select count(*)::int as tries from login_attempts where ip = $1", [ip]);
  if (tries > maxTries) return { status: 429, error: "Terlalu banyak percobaan. Coba lagi 15 menit lagi." };
  if (typeof password !== "string" || !timingSafeEqual(hash(password), hash(correct))) return { status: 401, error: "Password salah." };

  const token = randomBytes(32).toString("base64url");
  await query("delete from login_attempts where ip = $1", [ip]);
  await query("delete from sessions where expires_at < now()");
  await query("insert into sessions (token_hash, expires_at) values ($1, now() + $2::int * interval '1 day')", [hex(token), days]);
  return { cookie: cookie(request, token, days * 86400) };
}

export async function logout(request) {
  const token = tokenOf(request);
  if (token) await query("delete from sessions where token_hash = $1", [hex(token)]);
  return cookie(request, "", 0);
}
