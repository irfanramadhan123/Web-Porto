import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import seo from "./seo.js";

export default defineConfig({
  base: "./",
  build: { rolldownOptions: { input: ["index.html", "proyek.html"] } },
  plugins: [react(), seo()],
});
