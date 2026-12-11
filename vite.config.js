import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      manifest: {
        name: "Sistema de Gestão Escolar",
        short_name: "Gestão Escolar",
        description: "Sistema de gerenciamento escolar",
        theme_color: "#1e293b",
        background_color: "#f1f5f9",
        display: "standalone",
        start_url: "/",
        lang: "pt-BR",

        icons: [
          {
            src: "/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    })
  ]
});