// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Served from GitHub Pages at https://omayerhamdi.github.io/omayerhamdi/
export default defineConfig({
  site: "https://omayerhamdi.github.io",
  base: "/omayerhamdi",
  vite: {
    plugins: [tailwindcss()],
  },
});
