import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Local dev proxy; deployments can set VITE_API_BASE_URL.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": { target: process.env.VITE_DEV_API_TARGET || "http://localhost:5000", changeOrigin: true } } }
});
