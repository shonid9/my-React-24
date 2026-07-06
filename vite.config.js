import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// TO SURVIVER — build config
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
  },
  build: {
    target: "es2020",
    outDir: "dist",
  },
});
