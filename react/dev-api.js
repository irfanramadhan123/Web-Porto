// Hanya untuk npm run dev: menjalankan /api di komputer sendiri.
// Tanpa DATABASE_URL di .env.local, datanya disimpan di folder .local-db.
import { loadEnv } from "vite";

export default function devApi() {
  return {
    name: "dev-api",
    apply: "serve",
    async configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, "");
      process.env.ADMIN_PASSWORD ??= env.ADMIN_PASSWORD;
      if (env.DATABASE_URL) process.env.DATABASE_URL ??= env.DATABASE_URL;
      else {
        const { PGlite } = await import("@electric-sql/pglite");
        const db = globalThis.localDb ??= new PGlite(`${server.config.root}/.local-db`);
        globalThis.localQuery = async (text, params) => (await db.query(text, params)).rows;
      }
      server.middlewares.use(async (req, res, next) => {
        if (!/^\/api(\?|$)/.test(req.url)) return next();
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const { default: api } = await server.ssrLoadModule("/api/index.js");
        const response = await api.fetch(new Request(`http://${req.headers.host}${req.url}`, {
          method: req.method,
          headers: req.headers,
          body: chunks.length ? Buffer.concat(chunks) : undefined,
        }));
        res.statusCode = response.status;
        response.headers.forEach((value, name) => res.setHeader(name, value));
        res.end(Buffer.from(await response.arrayBuffer()));
      });
    },
  };
}
