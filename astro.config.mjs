// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Served from GitHub Pages at https://omayerhamdi.github.io/
export default defineConfig({
  site: "https://omayerhamdi.github.io",
  vite: {
    plugins: [tailwindcss()],
  },
});
