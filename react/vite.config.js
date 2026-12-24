import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import devApi from "./dev-api.js";
import seo from "./seo.js";

export default defineConfig({
  base: "./",
  build: { rolldownOptions: { input: ["index.html", "proyek.html", "admin.html"] } },
  plugins: [react(), seo(), devApi()],
});
