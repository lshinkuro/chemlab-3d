// Every public page, for the sitemap and the prerendered HTML.
import { CASES } from '../src/data/cases'
import { practicums } from '../src/data/guides'
import { lessons } from '../src/data/lessons'

export const PATHS = [
  '/', '/materi', '/lab', '/praktikum', '/praktikum/alat', '/tabel', '/atom', '/serba-serbi', '/setarakan', '/detektif', '/tentang', '/privasi', '/syarat',
  ...lessons.map((l) => `/materi/${l.slug}`),
  ...['campur', 'nyala', 'baja', 'koin', 'karbon', 'elektrolisis', 'minyak', 'air', 'volta', 'partikel'].map((s) => `/lab/${s}`),
  ...practicums.map((p) => `/praktikum/${p.id}`),
  ...CASES.map((c) => `/detektif/${c.id}`),
]
