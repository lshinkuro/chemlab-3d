import { useEffect, useState } from 'react'
import AtomBuilder from './components/AtomBuilder'
import HomePage from './components/HomePage'
import LabHub from './components/LabHub'
import LessonView from './components/LessonView'
import MateriPage from './components/MateriPage'
import PeriodicPage from './components/PeriodicPage'
import PracticumPage from './components/PracticumPage'
import ProfilePage from './components/ProfilePage'
import { loadContent, useContent } from './lib/content'
import { levelOf, useProgress } from './stores/progressStore'

const NAV = [
  { href: '#/', label: 'Beranda', icon: '🏠' },
  { href: '#/materi', label: 'Materi', icon: '📚' },
  { href: '#/lab', label: 'Lab 3D', icon: '🧪' },
  { href: '#/praktikum', label: 'Praktikum', icon: '🥼' },
  { href: '#/tabel', label: 'Tabel Periodik', icon: '🗂️' },
  { href: '#/atom', label: 'Atom Builder', icon: '⚛️' },
]

// shortcut: hash routing instead of react-router, enough for static hosting; swap when nested layouts are needed.
function useRoute() {
  const [hash, setHash] = useState(location.hash || '#/')
  useEffect(() => {
    const on = () => {
      setHash(location.hash || '#/')
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash.slice(2).split('/') // '#/materi/atom-unsur' -> ['materi', 'atom-unsur']
}

function Toast() {
  const toast = useProgress((s) => s.toast)
  const [shown, setShown] = useState<number | null>(null)
  useEffect(() => {
    if (!toast) return
    setShown(toast.id)
    const t = window.setTimeout(() => setShown(null), 3000)
    return () => window.clearTimeout(t)
  }, [toast])
  return toast && shown === toast.id ? <div className="toast" role="status">{toast.text}</div> : null
}

function XpPill() {
  const xp = useProgress((s) => s.xp)
  const { level, title, progress } = levelOf(xp)
  return (
    <a href="#/profil" className="xp-pill" aria-label={`Level ${level} ${title}, ${xp} XP. Buka profil`}>
      <b>Lv {level}</b>
      <span className="xp-bar"><span style={{ width: `${progress}%` }} /></span>
      <small>{xp} XP</small>
    </a>
  )
}

export default function App() {
  const [page, param, sub] = useRoute()
  const contentVersion = useContent((s) => s.version)
  useEffect(() => void loadContent(), [])
  const active = '#/' + (page ?? '')
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => setMenuOpen(false), [page, param, sub]) // close the phone menu after navigating
  return (
    <div className="app">
      <header className={`topbar ${menuOpen ? 'open' : ''}`}>
        <a className="brand" href="#/">
          <span className="brand-flask">⚗️</span> ChemLab
        </a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span aria-hidden>{menuOpen ? '✕' : '☰'}</span> Menu
        </button>
        <nav id="main-nav" aria-label="Menu utama">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href ? 'page' : undefined}>
              <span aria-hidden>{n.icon}</span> {n.label}
            </a>
          ))}
        </nav>
        <XpPill />
      </header>
      <main key={contentVersion /* re-render pages once Supabase content arrives */}>
        {page === 'materi' && param ? (
          <LessonView slug={param} />
        ) : page === 'materi' ? (
          <MateriPage />
        ) : page === 'lab' ? (
          <LabHub station={param} sub={sub} />
        ) : page === 'praktikum' ? (
          <PracticumPage key={param} id={param} />
        ) : page === 'profil' ? (
          <ProfilePage />
        ) : page === 'tabel' ? (
          <PeriodicPage />
        ) : page === 'atom' ? (
          <AtomBuilder />
        ) : (
          <HomePage />
        )}
      </main>
      <Toast />
      <footer className="disclaimer">⚠️ Simulasi ini untuk pembelajaran. Jangan mencoba reaksi berbahaya di rumah.</footer>
    </div>
  )
}
