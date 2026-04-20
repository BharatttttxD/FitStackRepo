import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      "/diet-plan": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
      "/diet-plan-pdf": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
      "/api/calorie": {
        target: "http://localhost:5001",
        changeOrigin: true,
      },
      "/api/diary": {
        target: "http://localhost:5001",
        changeOrigin: true,
      },
      "/api/gallery": {
        target: "http://localhost:5002",
        changeOrigin: true,
      },
      "/api/workouts": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
      // Leaderboard backend (port 5000 — shared with workout, or adjust if different)
      "/api/leaderboard": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
      // Login / Auth backend (port 5003)
      "/api/v1": {
        target: "http://localhost:5003",
        changeOrigin: true,
      },
    },
  },
});