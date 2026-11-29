import { challengeFor, dayNumber } from '../data/daily'
import { lessons } from '../data/lessons'
import { scientists } from '../data/scientists'
import { trivia } from '../data/trivia'
import { canSpeak, speak } from '../lib/voice'
import { streakOf, today, useProgress } from '../stores/progressStore'
import Scientist from './Scientist'
import Tutorial from './Tutorial'
import { useT } from '../lib/i18n'

const FEATURES = [
  { href: '/lab', icon: '🧪', title: 'Lab 3D', text: 'Sepuluh stasiun: meja campur, uji nyala, tanur baja, kilang minyak, penjernihan air, baterai buah, dan lainnya.', tone: 'mint' },
  { href: '/materi', icon: '📚', title: `${lessons.length} bab materi`, text: 'Kimia SMA kelas 10–12 sampai Kimia Dasar kuliah, lengkap dengan kuis tiap bab.', tone: 'grape' },
  { href: '/atom', icon: '⚛️', title: 'Atom Builder', text: 'Rakit atommu sendiri dari proton, neutron, dan elektron.', tone: 'bubble' },
  { href: '/setarakan', icon: '⚖️', title: 'Setarakan reaksi', text: 'Game 25 persamaan, dari pembentukan air sampai pembakaran bensin.', tone: 'orange' },
  { href: '/detektif', icon: '🕵️', title: 'Detektif Kimia', text: 'Pecahkan misteri tahu berformalin, madu oplosan, sampai emas palsu dengan uji kimia.', tone: 'grape' },
  { href: '/serba-serbi', icon: '🤯', title: 'Serba-serbi', text: 'Sejarah, fakta unik, campuran seru, trik, dan ide usaha dari bahan kimia.', tone: 'sky' },
]

// Streak, today's challenge and fact of the day: a reason to come back tomorrow.
function Today() {
  const t = useT()
  const date = today()
  const days = useProgress((s) => s.days)
  const done = useProgress((s) => s.dailyDone.includes(date))
  const streak = streakOf(days, date)
  const challenge = challengeFor(date)
  const fact = trivia[dayNumber(date) % trivia.length]
  return (
    <section className="today" aria-label={t('Hari ini')}>
      <div className="today-card tone-orange">
        <span className="today-icon" aria-hidden>🔥</span>
        <h2>{streak ? `${streak} ${t('hari beruntun')}` : t('Mulai streak-mu')}</h2>
        <p>{days.includes(date) ? t('Hari ini sudah tercatat. Sampai jumpa besok!') : streak ? t('Lakukan satu kegiatan hari ini agar tidak putus.') : t('Lakukan satu kegiatan untuk memulai.')}</p>
      </div>
      <a className={`today-card tone-mint ${done ? 'done' : ''}`} href={challenge.href}>
        <span className="today-icon" aria-hidden>{done ? '✅' : '🎯'}</span>
        <h2>{t('Tantangan hari ini')}</h2>
        <p>{t(challenge.text)} {done ? t('· selesai!') : '· +25 XP'}</p>
      </a>
      {fact && (
        <div className="today-card tone-lemon">
          <span className="today-icon" aria-hidden>{fact.emoji}</span>
          <h2>{t('Fakta hari ini')}</h2>
          <p><b>{fact.title}.</b> {fact.text}</p>
          <p className="today-links">
            {canSpeak && <button onClick={() => speak(`${fact.title}. ${fact.text}`)}>🔊 {t('Dengarkan')}</button>}
            <a href="/serba-serbi">{t('Fakta lainnya')} →</a>
          </p>
        </div>
      )}
    </section>
  )
}

const GALLERY = ['democritus', 'lavoisier', 'dalton', 'mendeleev', 'curie', 'rutherford', 'bohr', 'lewis']

export default function HomePage() {
  const t = useT()
  return (
    <div className="home">
      <Tutorial />
      <section className="hero">
        <div className="hero-copy">
          <h1>{t('Kimia SMA yang bisa kamu coba sendiri.')}</h1>
          <p>{t('Campur bahan di lab virtual, rakit atom, jelajahi 118 unsur, dan pelajari materi dari SMA sampai Kimia Dasar kuliah bareng Prof. Atom. Salah campur? Tenang, di sini tidak ada yang benar-benar meledak.')}</p>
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

      <Today />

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
