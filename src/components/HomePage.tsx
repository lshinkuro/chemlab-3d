import { lessons } from '../data/lessons'
import { scientists } from '../data/scientists'
import Scientist from './Scientist'
import Tutorial from './Tutorial'
import { useT } from '../lib/i18n'

const FEATURES = [
  { href: '/lab', icon: '🧪', title: 'Lab 3D', text: 'Enam stasiun: meja campur, uji nyala, tanur baja, alkimia koin, ikatan karbon, elektrolisis.', tone: 'mint' },
  { href: '/materi', icon: '📚', title: `${lessons.length} bab materi`, text: 'Kimia SMA kelas 10–12, lengkap dengan kuis tiap bab.', tone: 'grape' },
  { href: '/tabel', icon: '🗂️', title: 'Tabel periodik', text: 'Semua 118 unsur, lengkap dengan konfigurasi elektron dan fakta seru.', tone: 'lemon' },
  { href: '/atom', icon: '⚛️', title: 'Atom Builder', text: 'Rakit atommu sendiri dari proton, neutron, dan elektron.', tone: 'bubble' },
]

const GALLERY = ['democritus', 'lavoisier', 'dalton', 'mendeleev', 'curie', 'rutherford', 'bohr', 'lewis']

export default function HomePage() {
  const t = useT()
  return (
    <div className="home">
      <Tutorial />
      <section className="hero">
        <div className="hero-copy">
          <h1>{t('Kimia SMA yang bisa kamu coba sendiri.')}</h1>
          <p>{t('Campur bahan di lab virtual, rakit atom, jelajahi 118 unsur, dan pelajari 26 bab bareng Prof. Atom. Salah campur? Tenang, di sini tidak ada yang benar-benar meledak.')}</p>
          <div className="hero-actions">
            <a className="btn btn-orange" href="/lab">{t('Mulai eksperimen')}</a>
            <a className="btn" href="/materi/atom-unsur">{t('Belajar dari atom')}</a>
          </div>
        </div>
        <div className="hero-prof">
          <div className="orbit" aria-hidden>
            <span /><span /><span />
          </div>
          <Scientist look={scientists.prof.look} size={260} title="Prof. Atom" />
          <p className="bubble">{t('Halo! Aku Prof. Atom. Mau bikin "hujan emas" hari ini?')}</p>
        </div>
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <a key={f.href} href={f.href} className={`feature tone-${f.tone}`}>
            <span className="feature-icon" aria-hidden>{f.icon}</span>
            <h2>{t(f.title)}</h2>
            <p>{f.text}</p>
          </a>
        ))}
      </section>

      <section className="gallery">
        <h2>{t('Kenalan dengan para ilmuwan')}</h2>
        <div className="gallery-row">
          {GALLERY.map((id) => {
            const s = scientists[id]
            return (
              <figure key={id} className="sci-card">
                <Scientist look={s.look} size={110} title={s.name} />
                <figcaption>
                  <b>{s.name}</b>
                  <small>{s.years}</small>
                  <span>{s.fact}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </section>
    </div>
  )
}
