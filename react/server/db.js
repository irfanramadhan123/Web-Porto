import { neon } from "@neondatabase/serverless";

let client;

// Di Vercel memakai Neon. Saat npm run dev tanpa DATABASE_URL, vite.config.js menyediakan database lokal.
export async function query(text, params = []) {
  if (globalThis.localQuery) return globalThis.localQuery(text, params);
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diatur");
  client ??= neon(process.env.DATABASE_URL);
  return client.query(text, params);
}

const tables = [
  `create table if not exists items (
    id integer generated always as identity primary key,
    section text not null,
    position integer not null,
    data jsonb not null
  )`,
  `create table if not exists photos (
    id integer generated always as identity primary key,
    type text not null,
    base64 text not null,
    created_at timestamptz not null default now()
  )`,
  "create table if not exists sessions (token_hash text primary key, expires_at timestamptz not null)",
  "create table if not exists login_attempts (ip text not null, at timestamptz not null default now())",
  "create table if not exists marks (name text primary key)",
];

let ready;
export function prepare() {
  ready ??= (async () => {
    for (const table of tables) await query(table);
  })().catch((error) => {
    ready = undefined;
    throw error;
  });
  return ready;
}

// Isi awal dari data.js, hanya sekali seumur database
export async function seed(sections) {
  const rows = Object.entries(sections).flatMap(([section, items]) => items.map((data, position) => ({ section, position, data })));
  await query(
    `with first as (insert into marks (name) values ('seeded') on conflict do nothing returning name)
     insert into items (section, position, data)
     select row.section, row.position, row.data
     from first, jsonb_to_recordset($1::jsonb) as row(section text, position integer, data jsonb)
     order by row.section, row.position`,
    [JSON.stringify(rows)],
  );
}
