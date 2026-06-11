import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  envDir: "../..",
  server: {
    port: 3005,
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
