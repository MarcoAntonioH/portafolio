import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" permite abrir el build desde cualquier subcarpeta (GitHub Pages, Hostinger, etc.)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
