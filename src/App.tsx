import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import HomePage from './components/HomePage'
import SettingsPanel from './components/SettingsPanel'
import FabMenu from './components/FabMenu'
import { loadContent, useContent } from './lib/content'
import { ErrorBoundary } from './lib/errors'
import { metaFor, useMeta } from './lib/meta'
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
      <FabMenu />
      <Analytics />
      <SpeedInsights />
    </div>
  )
}
