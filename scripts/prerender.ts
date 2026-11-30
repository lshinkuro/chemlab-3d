// Writes dist/<page>/index.html for every public page with its own title, description, social preview tags
// and a short static text, so search engines and WhatsApp/Telegram link previews see the page without running JS.
// React replaces the static text in #root on load.   Runs after `vite build`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fullTitle, metaFor, SITE_URL } from '../src/lib/meta'
import { PATHS } from './paths'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const html = readFileSync('dist/index.html', 'utf8')

// Replace one tag's attribute value; throws if index.html no longer has the tag, so the build fails loudly.
function set(doc: string, re: RegExp, value: string) {
  if (!re.test(doc)) throw new Error(`prerender: ${re} not found in dist/index.html`)
  return doc.replace(re, (_, before: string) => `${before}${esc(value)}"`)
}

for (const path of PATHS) {
  const [page = '', param] = path.slice(1).split('/')
  const [title, description] = metaFor(page, param)
  const full = fullTitle(title)
  const url = SITE_URL + path
  let doc = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(full)}</title>`)
  doc = set(doc, /(<meta name="description" content=")[^"]*"/, description)
  doc = set(doc, /(<link rel="canonical" href=")[^"]*"/, url)
  doc = set(doc, /(<meta property="og:title" content=")[^"]*"/, full)
  doc = set(doc, /(<meta property="og:description" content=")[^"]*"/, description)
  doc = doc.replace('<meta property="og:type"', `<meta property="og:url" content="${esc(url)}" />\n    <meta property="og:type"`)
  doc = doc.replace(/<div id="root">[\s\S]*?<\/div>\n/, `<div id="root"><main style="font-family:system-ui;padding:2rem;color:#1d1b4b"><h1>${esc(title)}</h1><p>${esc(description)}</p><p>Memuat ChemLab… <noscript>ChemLab membutuhkan JavaScript.</noscript></p></main></div>\n`)
  const file = path === '/' ? 'dist/index.html' : `dist${path}/index.html`
  mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  writeFileSync(file, doc)
}
console.log(`prerender: ${PATHS.length} halaman`)
