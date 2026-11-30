import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import HomePage from './components/HomePage'
import SettingsPanel from './components/SettingsPanel'
import { practicums } from './data/guides'
import { chapterNo, isKuliah, lessons } from './data/lessons'
import { loadContent, useContent } from './lib/content'
import { ErrorBoundary } from './lib/errors'
import { useMeta } from './lib/meta'
import { usePath } from './lib/router'
import { sfx } from './lib/sound'
import { levelOf, streakOf, useProgress } from './stores/progressStore'
import { useLang, useT } from './lib/i18n'
import { useAuth } from './lib/sync'

// Each page is its own chunk so the first visit downloads only what it shows.
const AtomBuilder = lazy(() => import('./components/AtomBuilder'))
const LabHub = lazy(() => import('./components/LabHub'))
const LessonView = lazy(() => import('./components/LessonView'))
const MateriPage = lazy(() => import('./components/MateriPage'))
const PeriodicPage = lazy(() => import('./components/PeriodicPage'))
const PracticumPage = lazy(() => import('./components/PracticumPage'))
const ProfilePage = lazy(() => import('./components/ProfilePage'))
const AboutPage = lazy(() => import('./components/InfoPages').then((m) => ({ default: m.AboutPage })))
const PrivacyPage = lazy(() => import('./components/InfoPages').then((m) => ({ default: m.PrivacyPage })))
const TeacherPage = lazy(() => import('./components/TeacherPage'))
const EditorPage = lazy(() => import('./components/EditorPage'))
const DetectivePage = lazy(() => import('./components/DetectivePage'))
const BalanceGame = lazy(() => import('./components/BalanceGame'))
const TriviaPage = lazy(() => import('./components/TriviaPage'))
const TermsPage = lazy(() => import('./components/InfoPages').then((m) => ({ default: m.TermsPage })))

const NAV = [
  { href: '/', label: 'Beranda', icon: '🏠' },
  { href: '/materi', label: 'Materi', icon: '📚' },
  { href: '/lab', label: 'Lab 3D', icon: '🧪' },
  { href: '/praktikum', label: 'Praktikum', icon: '🥼' },
  { href: '/tabel', label: 'Tabel Periodik', icon: '🗂️' },
  { href: '/atom', label: 'Atom Builder', icon: '⚛️' },
  { href: '/serba-serbi', label: 'Serba-serbi', icon: '🤯' },
]

function useRoute() {
  return usePath().slice(1).split('/') // '/materi/atom-unsur' -> ['materi', 'atom-unsur']
}

function Toast() {
  const toast = useProgress((s) => s.toast)
  const [shown, setShown] = useState<number | null>(null)
  useEffect(() => {
    if (!toast) return
    sfx.ding()
    setShown(toast.id)
    const t = window.setTimeout(() => setShown(null), 3000)
    return () => window.clearTimeout(t)
  }, [toast])
  return toast && shown === toast.id ? <div className="toast" role="status">{toast.text}</div> : null
}

function XpPill() {
  const xp = useProgress((s) => s.xp)
  const streak = streakOf(useProgress((s) => s.days))
  const { level, title, progress } = levelOf(xp)
  return (
    <a href="/profil" className="xp-pill" title={`${title}: buka profil`}>
      <b>Lv {level}</b>
      <span className="xp-bar"><span style={{ width: `${progress}%` }} /></span>
      <small>{xp} XP</small>
      {streak > 0 && <small title={`${streak} hari beruntun`}>🔥{streak}</small>}
    </a>
  )
}

const STATION_TITLES: Record<string, string> = {
  campur: 'Meja Campur', nyala: 'Uji Nyala', baja: 'Tanur Baja', koin: 'Alkimia Koin', karbon: 'Ikatan Karbon', elektrolisis: 'Elektrolisis Air', partikel: 'Simulasi Partikel', minyak: 'Kilang Minyak', air: 'Penjernihan Air', volta: 'Baterai Buah',
}

function metaFor(page: string, param?: string): [string, string] {
  const lesson = page === 'materi' && param ? lessons.find((l) => l.slug === param) : undefined
  const prac = page === 'praktikum' && param ? practicums.find((p) => p.id === param) : undefined
  if (lesson) return [`${isKuliah(lesson.kelas) ? chapterNo(lesson) : `Bab ${lesson.no}`}: ${lesson.title}`, lesson.hook]
  if (prac) return [`Praktikum ${prac.title}`, prac.tujuan]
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

export default function App() {
  const t = useT()
  const lang = useLang()
  useEffect(() => void (document.documentElement.lang = lang), [lang])
  const [page = '', param, sub] = useRoute()
  useMeta(...metaFor(page, param))
  // Move focus to the page heading after navigation so screen readers announce the new page.
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) return void (first.current = false)
    const t = window.setTimeout(() => {
      const target = mainRef.current?.querySelector('h1') ?? mainRef.current
      target?.setAttribute('tabindex', '-1') // headings are not focusable by default
      target?.focus({ preventScroll: true })
    }, 50)
    return () => window.clearTimeout(t)
  }, [page, param, sub])
  // Subscribing re-renders the pages with Supabase content once it arrives, without remounting them
  // (a remount would wipe a quiz the student is in the middle of).
  const contentVersion = useContent((s) => s.version)
  useEffect(() => void loadContent(), [])
  const active = '/' + (page ?? '')
  const [menuOpen, setMenuOpen] = useState(false)
  const isEditor = useAuth((s) => s.role === 'editor')
  useEffect(() => setMenuOpen(false), [page, param, sub]) // close the phone menu after navigating
  return (
    <div className="app">
      <a className="skip-link" href="#konten" onClick={(e) => (e.preventDefault(), mainRef.current?.focus())}>{t('Lewati ke konten')}</a>
      <header className={`topbar ${menuOpen ? 'open' : ''}`}>
        <a className="brand" href="/">
          <span className="brand-flask">⚗️</span> ChemLab
        </a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span aria-hidden>{menuOpen ? '✕' : '☰'}</span> {t('Menu')}
        </button>
        <nav id="main-nav" aria-label="Menu utama">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? 'page' : undefined}>
              <span aria-hidden>{n.icon}</span> {t(n.label)}
            </a>
          ))}
          {isEditor && (
            <a href="/editor" aria-current={active === '/editor' ? 'page' : undefined}>
              <span aria-hidden>✏️</span> {t('Editor')}
            </a>
          )}
        </nav>
        <XpPill />
        <SettingsPanel />
      </header>
      <main id="konten" ref={mainRef} tabIndex={-1} data-content={contentVersion}>
        <ErrorBoundary key={page + (param ?? '')}>
        <Suspense fallback={<p className="page loading-page">{t('Memuat…')}</p>}>
        {page === 'materi' && param ? (
          <LessonView slug={param} />
        ) : page === 'materi' ? (
          <MateriPage />
        ) : page === 'lab' ? (
          <LabHub station={param} sub={sub} />
        ) : page === 'praktikum' ? (
          <PracticumPage key={param} id={param} sub={sub} />
        ) : page === 'profil' ? (
          <ProfilePage />
        ) : page === 'tabel' ? (
          <PeriodicPage />
        ) : page === 'detektif' ? (
          <DetectivePage id={param} />
        ) : page === 'setarakan' ? (
          <BalanceGame />
        ) : page === 'serba-serbi' ? (
          <TriviaPage />
        ) : page === 'atom' ? (
          <AtomBuilder />
        ) : page === 'guru' ? (
          <TeacherPage />
        ) : page === 'editor' ? (
          <EditorPage />
        ) : page === 'tentang' ? (
          <AboutPage />
        ) : page === 'privasi' ? (
          <PrivacyPage />
        ) : page === 'syarat' ? (
          <TermsPage />
        ) : (
          <HomePage />
        )}
        </Suspense>
        </ErrorBoundary>
      </main>
      <Toast />
      <footer className="site-footer">
        <p>{t('⚠️ Simulasi ini untuk pembelajaran. Jangan mencoba reaksi berbahaya di rumah.')}</p>
        <nav aria-label="Tautan bawah">
          <a href="/guru">{t('Mode Guru')}</a>
          <a href="/tentang">{t('Tentang & metodologi')}</a>
          <a href="/privasi">{t('Privasi')}</a>
          <a href="/syarat">{t('Syarat')}</a>
          <a href="https://github.com/lshinkuro/chemlab-3d/issues/new" target="_blank" rel="noreferrer">{t('Laporkan kesalahan')}</a>
        </nav>
      </footer>
      <Analytics />
      <SpeedInsights />
    </div>
  )
}
