import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Força o Vite a NÃO procurar postcss.config.* nem "postcss" no package.json
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [] // sem plugins = sem lookup externo
    }
  }
});
