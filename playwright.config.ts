import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: 'http://localhost:4173',
    locale: 'id-ID', // the default UI language for Indonesian browsers; one test switches to English
    // Software WebGL so the 3D scenes render on CI machines without a GPU.
    launchOptions: { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1366, height: 820 } } },
    { name: 'hp', use: { ...devices['Pixel 7'] } },
  ],
  // Built without Supabase env so tests run on the bundled content, independent of what is in the live database.
  webServer: { command: 'VITE_SUPABASE_URL= VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY= VITE_SUPABASE_ANON_KEY= npm run build && npx vite preview --port 4173 --strictPort', port: 4173, reuseExistingServer: false, timeout: 180_000 },
})
