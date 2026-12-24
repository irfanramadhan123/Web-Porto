// Satu pintu untuk semua permintaan: /api?r=isi, foto, masuk, keluar, data, urutan
import { isAdmin, login, logout } from "../server/auth.js";
import { prepare, query, seed } from "../server/db.js";
import { education, experience, works } from "../src/data.js";
import { editable, photoUrl } from "../src/sections.js";

const maxPhoto = 1_500_000; // panjang base64, sekitar 1,1 MB
const json = (body, status = 200, headers = {}) => Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
const fail = (status, error) => json({ error }, status);

async function readAll() {
  const rows = await query("select id, section, data from items order by position, id");
  const content = Object.fromEntries(Object.keys(editable).map((section) => [section, []]));
  for (const { id, section, data } of rows) content[section]?.push({ ...data, id });
  return content;
}

// Hanya kolom yang dikenal dan isinya wajar yang disimpan
function check(section, input) {
  const { fields, photo, photoRequired } = editable[section];
  const data = {};
  for (const { name, label, max, required, link } of fields) {
    const value = typeof input?.[name] === "string" ? input[name].trim() : "";
    if (!value && required) return { error: `${label} harus diisi.` };
    if (value.length > max) return { error: `${label} maksimal ${max} karakter.` };
    if (value && link && !(URL.canParse(value) && value.startsWith("https://"))) return { error: `${label} harus diawali https://` };
    if (value) data[name] = value;
  }
  const image = input?.[photo];
  if (typeof image === "string" && (/^[\w-]+\/[\w-]+$/.test(image) || /^\/api\?r=foto&id=\d+$/.test(image))) data[photo] = image;
  else if (photoRequired) return { error: "Logo harus diisi." };
  return { data };
}

// Foto unggahan yang tidak dipakai lagi dihapus setelah satu jam
const cleanPhotos = () => query(
  `delete from photos where created_at < now() - interval '1 hour'
   and not exists (select 1 from items where $1 || photos.id in (items.data->>'img', items.data->>'logo'))`,
  [photoUrl("")],
);

async function savePhoto(dataUrl) {
  const [, type, base64] = (typeof dataUrl === "string" && dataUrl.length <= maxPhoto && dataUrl.match(/^data:(image\/(?:webp|jpeg));base64,([A-Za-z0-9+/]+=*)$/)) || [];
  const start = base64 && Buffer.from(base64.slice(0, 24), "base64").toString("latin1");
  const valid = type === "image/webp" ? start.startsWith("RIFF") && start.slice(8, 12) === "WEBP" : start?.startsWith("\xff\xd8\xff");
  if (!valid) return fail(400, "Foto tidak bisa dibaca atau terlalu besar.");
  const [{ id }] = await query("insert into photos (type, base64) values ($1, $2) returning id", [type, base64]);
  return json({ photo: photoUrl(id) });
}

async function publicRoute(route, params) {
  if (route === "isi") {
    const [seeded] = await query("select name from marks where name = 'seeded'");
    if (!seeded) return fail(503, "Database belum diisi.");
    return json(await readAll(), 200, { "Cache-Control": "public, max-age=0, s-maxage=20, stale-while-revalidate=300" });
  }
  const id = Number(params.get("id"));
  const [photo] = Number.isInteger(id) && id > 0 && id < 2 ** 31 ? await query("select type, base64 from photos where id = $1", [id]) : [];
  if (!photo) return fail(404, "Foto tidak ada.");
  return new Response(Buffer.from(photo.base64, "base64"), {
    headers: { "Content-Type": photo.type, "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}

async function adminRoute(route, method, body) {
  const id = Number.isInteger(body?.id) ? body.id : 0;
  if (route === "data" && method === "GET") {
    await seed({ ...works, Pendidikan: education, Pengalaman: experience });
    return json(await readAll());
  }
  if (route === "foto" && method === "POST") return savePhoto(body?.photo);
  if (route === "data" && method === "DELETE") {
    await query("delete from items where id = $1", [id]);
    await cleanPhotos();
    return json(await readAll());
  }
  if (!Object.hasOwn(editable, body?.section ?? "")) return fail(400, "Bagian tidak dikenal.");
  const { section } = body;
  if (route === "urutan" && method === "POST") {
    const ids = Array.isArray(body.ids) ? body.ids.filter(Number.isInteger) : [];
    await query(
      `update items set position = item.position
       from jsonb_array_elements_text($1::jsonb) with ordinality as item(id, position)
       where items.id = item.id::int and items.section = $2`,
      [JSON.stringify(ids), section],
    );
    return json(await readAll());
  }
  if (route === "data" && method === "POST") {
    const { data, error } = check(section, body.data);
    if (error) return fail(400, error);
    if (id) {
      const saved = await query("update items set data = $1::jsonb where id = $2 and section = $3 returning id", [JSON.stringify(data), id, section]);
      if (!saved.length) return fail(404, "Data ini sudah tidak ada. Muat ulang halaman.");
      await cleanPhotos();
    } else {
      await query(
        "insert into items (section, position, data) select $1, coalesce(max(position), 0) + 1, $2::jsonb from items where section = $1",
        [section, JSON.stringify(data)],
      );
    }
    return json(await readAll());
  }
  return fail(404, "Tidak ditemukan.");
}

async function handle(request) {
  const url = new URL(request.url);
  const route = url.searchParams.get("r");
  const { method } = request;
  if (method === "GET" && (route === "isi" || route === "foto")) return publicRoute(route, url.searchParams);

  let body = null;
  if (method !== "GET") {
    // Tolak permintaan yang dikirim dari situs lain
    const origin = request.headers.get("origin");
    if (!origin || !URL.canParse(origin) || new URL(origin).host !== (request.headers.get("host") ?? url.host)) return fail(403, "Ditolak.");
    if (!request.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Format tidak didukung.");
    body = await request.json().catch(() => null);
  }
  await prepare();
  if (route === "masuk" && method === "POST") {
    const result = await login(request, body?.password);
    return result.error ? fail(result.status, result.error) : json({ ok: true }, 200, { "Set-Cookie": result.cookie });
  }
  if (route === "keluar" && method === "POST") return json({ ok: true }, 200, { "Set-Cookie": await logout(request) });
  if (!(await isAdmin(request))) return fail(401, "Silakan masuk dulu.");
  return adminRoute(route, method, body);
}

export default {
  async fetch(request) {
    try {
      return await handle(request);
    } catch (error) {
      console.error(error);
      return fail(503, "Database sedang tidak bisa dihubungi.");
    }
  },
};
