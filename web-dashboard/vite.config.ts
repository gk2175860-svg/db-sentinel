import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import path from "path"

const apiProxyTarget = process.env.API_PROXY_TARGET || "http://localhost:8000"

const allowedHosts = [".up.railway.app", ".railway.app", "localhost"]

const proxy = {
  "/api/v1": {
    target: apiProxyTarget,
    changeOrigin: true,
  },
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    allowedHosts,
    proxy,
  },
  preview: {
    host: "0.0.0.0",
    port: 5173,
    allowedHosts,
    proxy,
  },
})
