import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";       // Tailwind’s Vite plugin

export default defineConfig(({ mode }) => {
  /* load every variable in .env (no prefix filter) */
  const env = loadEnv(mode, process.cwd(), "");

  /* optional sanity-check */
  if (!env.VITE_API_BASE_URL) {
    console.warn("⚠️  Missing VITE_API_BASE_URL in .env");
  }

  return {
    plugins: [
      react(),        // React fast-refresh / JSX transform
      tailwindcss()   // Tailwind CSS + autoprefixer
    ],
  };
});
