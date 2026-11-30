// Writes public/sitemap.xml and public/robots.txt from the bundled content (runs before every build).
import { writeFileSync } from 'node:fs'
import { SITE_URL } from '../src/lib/meta'
import { PATHS as paths } from './paths'
const today = new Date().toISOString().slice(0, 10)
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`)
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /editor\nDisallow: /profil\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`sitemap: ${paths.length} URL`)
