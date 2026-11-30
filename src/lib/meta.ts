import { useEffect } from 'react'
import { CASES } from '../data/cases'
import { practicums } from '../data/guides'
import { chapterNo, isKuliah, lessons } from '../data/lessons'

export const SITE = 'ChemLab 3D'
export const SITE_URL = 'https://chemlab-3d-eight.vercel.app' // update when the custom domain is live

const STATION_TITLES: Record<string, string> = {
  campur: 'Meja Campur', nyala: 'Uji Nyala', baja: 'Tanur Baja', koin: 'Alkimia Koin', karbon: 'Ikatan Karbon', elektrolisis: 'Elektrolisis Air', partikel: 'Simulasi Partikel', minyak: 'Kilang Minyak', air: 'Penjernihan Air', volta: 'Baterai Buah',
}

// Title and description for a route; also used by scripts/prerender.ts to write each page's static HTML.
export function metaFor(page: string, param?: string): [string, string] {
  const lesson = page === 'materi' && param ? lessons.find((l) => l.slug === param) : undefined
  const prac = page === 'praktikum' && param ? practicums.find((p) => p.id === param) : undefined
  if (lesson) return [`${isKuliah(lesson.kelas) ? chapterNo(lesson) : `Bab ${lesson.no}`}: ${lesson.title}`, lesson.hook]
  if (prac) return [`Praktikum ${prac.title}`, prac.tujuan]
  const kasus = page === 'detektif' && param ? CASES.find((c) => c.id === param) : undefined
  if (kasus) return [`Detektif Kimia: ${kasus.title}`, kasus.story[0]]
  if (page === 'praktikum' && param === 'alat') return ['Tur Alat Laboratorium', 'Kenali alat-alat laboratorium kimia lewat foto asli: gelas kimia, buret, pipet, labu ukur, pembakar Bunsen, dan lainnya.']
  switch (page) {
    case 'materi': return ['Materi Kimia SMA & Kimia Dasar Kuliah', 'Bab kimia SMA kelas 10–12 (Kurikulum Merdeka) dan Kimia Dasar tahun pertama kuliah, dengan simulasi 3D, contoh soal, dan kuis acak.']
    case 'lab': return [param ? `Lab 3D: ${STATION_TITLES[param] ?? 'Stasiun'}` : 'Lab Kimia 3D', 'Laboratorium kimia virtual 3D: campur bahan, uji nyala, tanur baja, kilang minyak, penjernihan air, baterai buah, ikatan karbon, dan elektrolisis. Aman untuk bereksperimen.']
    case 'praktikum': return ['Praktikum Terpandu', 'Praktikum kimia virtual langkah demi langkah, lengkap dengan analisis dan laporan yang bisa dicetak.']
    case 'tabel': return ['Tabel Periodik Interaktif', '118 unsur lengkap dengan konfigurasi elektron, sifat, dan data PubChem.']
    case 'atom': return ['Atom Builder', 'Rakit atom dari proton, neutron, dan elektron. Pelajari isotop dan ion secara interaktif.']
    case 'detektif': return ['Detektif Kimia', 'Pecahkan misteri sehari-hari dengan uji kimia: tahu berformalin, madu oplosan, ikan mati di sungai, dan emas palsu.']
    case 'setarakan': return ['Game Setarakan Reaksi', 'Latihan menyetarakan persamaan reaksi kimia: atur koefisien sampai jumlah atom kiri dan kanan sama.']
    case 'serba-serbi': return ['Serba-serbi Kimia', 'Sejarah kimia, fakta unik, campuran seru, trik sehari-hari, dan ide usaha dari bahan kimia sederhana.']
    case 'profil': return ['Profil & Buku Reaksi', 'XP, badge, dan koleksi reaksi yang sudah kamu temukan.']
    case 'guru': return ['Mode Guru', 'Buat kelas, bagikan kode, dan pantau XP, kuis, praktikum, serta kenaikan skor siswa.']
    case 'editor': return ['Editor Konten', 'Kelola reaksi, soal kuis, dan status review materi.']
    case 'tentang': return ['Tentang & Metodologi', 'Sumber data, status review materi, dan batasan simulasi ChemLab 3D.']
    case 'privasi': return ['Kebijakan Privasi', 'Data apa yang dikumpulkan ChemLab 3D dan bagaimana kamu bisa mengunduh atau menghapusnya.']
    case 'syarat': return ['Syarat Layanan', 'Syarat penggunaan ChemLab 3D.']
    default: return ['ChemLab 3D', 'Belajar kimia SMA lewat lab virtual 3D: campur bahan, rakit atom, jelajahi 118 unsur, dan ikuti praktikum terpandu.']
  }
}

export const fullTitle = (title: string) => (title === SITE ? `${SITE}: Lab Kimia Virtual untuk SMA` : `${title} | ${SITE}`)

// Find or create a head tag identified by `key=value`, then set `attr` on it.
function setTag(tag: 'meta' | 'link', key: string, value: string, attr: string, content: string) {
  let el = document.head.querySelector(`${tag}[${key}="${value}"]`)
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(key, value)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, content)
}

// Per-page <title>, description, canonical URL and social preview tags.
export function useMeta(title: string, description: string) {
  useEffect(() => {
    const full = fullTitle(title)
    const url = SITE_URL + location.pathname
    document.title = full
    setTag('meta', 'name', 'description', 'content', description)
    setTag('link', 'rel', 'canonical', 'href', url)
    setTag('meta', 'property', 'og:title', 'content', full)
    setTag('meta', 'property', 'og:description', 'content', description)
    setTag('meta', 'property', 'og:url', 'content', url)
  }, [title, description])
}
