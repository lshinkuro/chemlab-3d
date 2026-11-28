import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Installable app that keeps working offline (school Wi-Fi drops); updates itself on the next visit.
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'ChemLab 3D: Lab Kimia Virtual',
        short_name: 'ChemLab',
        description: 'Belajar kimia SMA lewat lab virtual 3D, praktikum terpandu, dan 26 bab materi.',
        lang: 'id',
        start_url: '/',
        display: 'standalone',
        background_color: '#eef0ff',
        theme_color: '#1d1b4b',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024, // the 3D chunk is ~1 MB
        navigateFallback: '/index.html',
        runtimeCaching: [
          // Element & chapter photos from Wikimedia, so they also show offline after the first visit.
          { urlPattern: /^https:\/\/(upload|thumb)\.wikimedia\.org\/.*/, handler: 'CacheFirst', options: { cacheName: 'photos', expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 90 }, cacheableResponse: { statuses: [0, 200] } } },
          { urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, handler: 'CacheFirst', options: { cacheName: 'fonts', expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 } } },
        ],
      },
    }),
  ],
  test: { exclude: ['tests/e2e/**', 'node_modules/**'] }, // Playwright runs those
})
