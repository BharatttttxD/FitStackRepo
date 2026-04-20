import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    strictPort: true,
    host: true,

    proxy: {
      "/diet-plan": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
      "/diet-plan-pdf": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});