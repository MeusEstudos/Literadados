import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// BASE_PATH permite publicar em subpastas (ex.: GitHub Pages em /Literadados/).
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  build: { chunkSizeWarningLimit: 800 },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png', 'og-image.png', 'og-image.jpg'],
      manifest: {
        id: base,
        name: 'Literadados — Os Pilares de Dados',
        short_name: 'Literadados',
        description:
          'Trilogia interativa que ensina Engenharia, Ciência e Análise de Dados através de Vinte Mil Léguas Submarinas, Alice no País das Maravilhas e O Pequeno Príncipe.',
        lang: 'pt-BR',
        dir: 'ltr',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#FBF5E8',
        theme_color: '#5B3A1E',
        categories: ['education', 'books'],
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        screenshots: [
          { src: 'og-image.png', sizes: '1200x630', type: 'image/png', form_factor: 'wide', label: 'Estante Literadados' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webp,woff2,json}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
      },
      devOptions: { enabled: false },
    }),
  ],
})
