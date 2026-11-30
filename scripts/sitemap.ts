// Writes public/sitemap.xml and public/robots.txt from the bundled content (runs before every build).
import { writeFileSync } from 'node:fs'
import { CASES } from '../src/data/cases'
import { practicums } from '../src/data/guides'
import { lessons } from '../src/data/lessons'
import { SITE_URL } from '../src/lib/meta'

const paths = [
  '/', '/materi', '/lab', '/praktikum', '/praktikum/alat', '/tabel', '/atom', '/serba-serbi', '/setarakan', '/detektif', '/tentang', '/privasi', '/syarat',
  ...lessons.map((l) => `/materi/${l.slug}`),
  ...['campur', 'nyala', 'baja', 'koin', 'karbon', 'elektrolisis', 'minyak', 'air', 'volta', 'partikel'].map((s) => `/lab/${s}`),
  ...practicums.map((p) => `/praktikum/${p.id}`),
  ...CASES.map((c) => `/detektif/${c.id}`),
]
const today = new Date().toISOString().slice(0, 10)
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`)
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /editor\nDisallow: /profil\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`sitemap: ${paths.length} URL`)
