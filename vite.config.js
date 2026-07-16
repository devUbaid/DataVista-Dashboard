import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Split heavy vendors into their own chunks for better caching.
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          redux: ["@reduxjs/toolkit", "react-redux"],
          charts: ["chart.js", "react-chartjs-2", "d3"],
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      // Dev only: proxy /api to the deployed backend. Change the target to
      // http://localhost:5000 if you run the backend locally.
      "/api": {
        target: "https://datavista-backend-08cn.onrender.com",
        changeOrigin: true,
      },
    },
  },
});
