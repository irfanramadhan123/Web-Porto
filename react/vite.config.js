import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import seo from "./seo.js";

export default defineConfig({
  base: "./",
  plugins: [react(), seo()],
});
