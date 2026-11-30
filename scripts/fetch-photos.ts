// Fetches freely licensed photos for every element and chapter from Wikipedia / Wikimedia Commons
// and writes src/data/photos.json (URL + author + licence, so we can attribute them as the licence requires).
//   npm run photos
import { writeFileSync } from 'node:fs'
import { EN } from '../src/data/en'
import { EQUIPMENT } from '../src/data/equipment'

const API = 'https://en.wikipedia.org/w/api.php'
const UA = 'ChemLab3D/1.0 (https://github.com/lshinkuro/chemlab-3d; educational project)'
const WIDTH = 640
// Free licences only (attribution / share-alike are fine: we show author + licence + link).
const FREE = /^(CC BY(-SA)? [\d.]+|CC0|Public domain|PD\b|FAL|Free Art License|GFDL)/i
const HOSTS = ['https://upload.wikimedia.org/', 'https://thumb.wikimedia.org/']

// Chapter → candidate English Wikipedia articles; the first with a free lead image wins.
const LESSON_ARTICLES: Record<string, string[]> = {
  'hakikat-kimia': ['Laboratory safety', 'Chemistry', 'Laboratory'],
  materi: ['State of matter', 'Phase transition', 'Matter'],
  'atom-unsur': ['Atom', 'Bohr model', 'Chemical element'],
  'konfigurasi-elektron': ['Atomic orbital', 'Electron configuration', 'Electron shell'],
  'sistem-periodik': ['Dmitri Mendeleev', 'Periodic table', 'History of the periodic table'],
  'ikatan-kimia': ['Sodium chloride', 'Chemical bond', 'Covalent bond'],
  'bentuk-molekul': ['VSEPR theory', 'Molecular geometry', 'Methane'],
  'gaya-antarmolekul': ['Hydrogen bond', 'Surface tension', 'Intermolecular force'],
  'tata-nama': ['Chemical formula', 'Chemical nomenclature', 'Chemical equation', 'Reagent', 'Laboratory glassware', 'Chemical compound'],
  'hukum-dasar': ['Antoine Lavoisier', 'Conservation of mass', 'Law of definite proportions'],
  stoikiometri: ['Stoichiometry', 'Mole (unit)', 'Avogadro constant'],
  elektrolit: ['Electrolyte', 'Electrical conductivity meter', 'Ion'],
  redoks: ['Redox', 'Rust', 'Thermite'],
  termokimia: ['Calorimeter', 'Exothermic reaction', 'Combustion'],
  'laju-reaksi': ['Reaction rate', 'Elephant toothpaste', 'Catalysis'],
  kesetimbangan: ['Chemical equilibrium', 'Haber process', "Le Chatelier's principle"],
  'asam-basa': ['PH indicator', 'Universal indicator', 'Litmus'],
  'penyangga-hidrolisis': ['Buffer solution', 'Blood', 'PH meter'],
  'kelarutan-ksp': ['Precipitation (chemistry)', 'Lead(II) iodide', 'Silver chloride'],
  koloid: ['Tyndall effect', 'Colloid', 'Milk'],
  koligatif: ['Osmosis', 'Freezing-point depression', 'Reverse osmosis'],
  elektrokimia: ['Galvanic cell', 'Electrolysis', 'Lemon battery'],
  'kimia-unsur': ['Flame test', 'Fireworks', 'Alkali metal'],
  organik: ['Organic chemistry', 'Alkane', 'Petroleum'],
  makromolekul: ['Polymer', 'Benzene', 'Protein'],
  'kimia-inti': ['Nuclear fission', 'Radioactive decay', 'Marie Curie'],
  'kimia-hijau': ['Green chemistry', 'Biodiesel', 'Bioplastic'],
  'kimia-lingkungan': ['Greenhouse effect', 'Acid rain', 'Ozone depletion'],
  nanoteknologi: ['Nanotechnology', 'Carbon nanotube', 'Graphene'],
}

// Lab 3D station → real-world reference photo of what the station simulates.
// "File:…" picks a Commons photo directly where the article's lead image is a diagram.
const STATION_ARTICLES: Record<string, string[]> = {
  campur: ['File:Un précipité bleu dans une solution aqueuse incolore.jpg', 'Precipitation (chemistry)'],
  nyala: ['Flame test'],
  baja: ['Blast furnace', 'Steelmaking'],
  koin: ['Brass', 'Copper'],
  karbon: ['File:Graphite-and-diamond-with-scale.jpg', 'Diamond'],
  elektrolisis: ['File:Wasserzersetzer (Firma LCEM).jpg', 'Hofmann voltameter'],
  minyak: ['File:Anacortes Refinery 31911.JPG', 'Oil refinery'],
  air: ['Water treatment', 'Water purification'],
  volta: ['File:LED Lighting by Lemon Battery.jpg', 'Lemon battery'],
}
const EQUIPMENT_ARTICLES = Object.fromEntries(EQUIPMENT.map((e) => [e.id, e.articles]))

type Photo = { src: string; page: string; artist: string; license: string; licenseUrl: string | null; alt: string }

async function api(params: Record<string, string>) {
  const url = `${API}?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`
  const res = await fetch(url, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json() as Promise<{ query?: { pages?: Record<string, unknown>[]; normalized?: { from: string; to: string }[]; redirects?: { from: string; to: string }[] } }>
}

// Commons author fields are free text: drop "(talk)" links, site names and the "no machine-readable author" boilerplate.
function cleanArtist(raw: string): string {
  const assumed = raw.match(/No machine-readable author provided\.\s*(.+?)\s+assumed/i)
  const name = (assumed ? assumed[1] : raw)
    .replace(/~\w+wiki/g, '')
    .replace(/\(talk\)/gi, '')
    .replace(/\(?www\.[^\s)]+\)?/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
  // Long free-text credits: keep the first sentence (the full credit is on the linked file page).
  const short = name.length > 60 ? name.split(/\.\s|\s+derivative work/i)[0] : name
  return short.slice(0, 80) || 'Unknown'
}

const stripHtml = (s: string) => s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/\s+/g, ' ').trim()

// Lead image file names for article titles (50 per request), resolving redirects.
async function leadImages(titles: string[]): Promise<Map<string, string | null>> {
  const out = new Map<string, string | null>()
  for (let i = 0; i < titles.length; i += 50) {
    const batch = titles.slice(i, i + 50)
    const data = await api({ action: 'query', prop: 'pageimages|pageprops', piprop: 'name', ppprop: 'disambiguation', titles: batch.join('|'), redirects: '1' })
    const alias = new Map<string, string>()
    for (const n of [...(data.query?.normalized ?? []), ...(data.query?.redirects ?? [])]) alias.set(n.from, n.to)
    const byTitle = new Map((data.query?.pages ?? []).map((p) => [p.title as string, p]))
    for (const t of batch) {
      let final = t
      while (alias.has(final)) final = alias.get(final)!
      const page = byTitle.get(final) as { pageimage?: string; pageprops?: { disambiguation?: string } } | undefined
      out.set(t, page && !page.pageprops?.disambiguation && page.pageimage ? page.pageimage : null)
    }
  }
  return out
}

// Thumbnail URL + licence metadata for file names (50 per request); non-free files are dropped.
async function fileInfo(files: string[]): Promise<Map<string, Photo>> {
  const out = new Map<string, Photo>()
  for (let i = 0; i < files.length; i += 50) {
    const batch = files.slice(i, i + 50)
    const data = await api({ action: 'query', prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: String(WIDTH), titles: batch.map((f) => `File:${f}`).join('|') })
    const alias = new Map((data.query?.normalized ?? []).map((n) => [n.to, n.from]))
    for (const p of data.query?.pages ?? []) {
      const info = (p.imageinfo as { thumburl?: string; descriptionurl?: string; extmetadata?: Record<string, { value: string }> }[] | undefined)?.[0]
      const meta = info?.extmetadata ?? {}
      const license = stripHtml(meta.LicenseShortName?.value ?? '')
      if (!HOSTS.some((h) => info?.thumburl?.startsWith(h)) || !FREE.test(license)) continue
      const file = (alias.get(p.title as string) ?? (p.title as string)).replace(/^File:/, '')
      out.set(file.replace(/ /g, '_'), {
        src: info.thumburl,
        page: info.descriptionurl ?? '',
        artist: cleanArtist(stripHtml(meta.Artist?.value ?? '')),
        license,
        licenseUrl: meta.LicenseUrl?.value ?? null,
        alt: stripHtml(meta.ImageDescription?.value ?? '').slice(0, 160),
      })
    }
  }
  return out
}

async function main() {
  // Elements: plain name first, "<name> (element)" when the plain title is a disambiguation page.
  const names = EN.elements
  let leads = await leadImages(names)
  const retry = names.filter((n) => !leads.get(n))
  const second = await leadImages(retry.map((n) => `${n} (element)`))
  const elementFile = names.map((n) => leads.get(n) ?? second.get(`${n} (element)`) ?? null)

  const groups = { lessons: LESSON_ARTICLES, equipment: EQUIPMENT_ARTICLES, stations: STATION_ARTICLES }
  const lessonTitles = [...new Set(Object.values(groups).flatMap((g) => Object.values(g).flat()))]
  leads = await leadImages(lessonTitles.filter((t) => !t.startsWith('File:')))
  for (const t of lessonTitles) if (t.startsWith('File:')) leads.set(t, t.slice(5).replace(/ /g, '_'))

  const files = [...new Set([...elementFile, ...lessonTitles.map((t) => leads.get(t))].filter((f): f is string => !!f))]
  const info = await fileInfo(files)

  const elements: Record<number, Photo | null> = {}
  names.forEach((_, i) => (elements[i + 1] = (elementFile[i] && info.get(elementFile[i]!)) || null))
  // Key → first candidate article with a free lead image.
  const pick = (articles: Record<string, string[]>) => {
    const out: Record<string, (Photo & { article: string }) | null> = {}
    for (const [key, titles] of Object.entries(articles)) {
      const hit = titles.find((t) => leads.get(t) && info.get(leads.get(t)!))
      out[key] = hit ? { ...info.get(leads.get(hit)!)!, article: hit.replace(/^File:/, '') } : null
    }
    return out
  }
  const [lessons, equipment, stations] = [pick(LESSON_ARTICLES), pick(EQUIPMENT_ARTICLES), pick(STATION_ARTICLES)]

  writeFileSync('src/data/photos.json', JSON.stringify({ fetchedAt: new Date().toISOString().slice(0, 10), elements, lessons, equipment, stations }, null, 1) + '\n')
  const count = (o: Record<string, unknown>) => `${Object.values(o).filter(Boolean).length}/${Object.keys(o).length}`
  console.log(`unsur: ${count(elements)}, bab: ${count(lessons)}, alat: ${count(equipment)}, stasiun: ${count(stations)} berfoto`)
  for (const [k, v] of Object.entries({ ...equipment, ...stations })) if (!v) console.log(`  tanpa foto: ${k}`)
}

await main()
