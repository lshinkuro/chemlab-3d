import { lessons } from '../data/lessons'
import { quizSize } from '../lib/quiz'
import { reactions } from '../engine/reactionEngine'
import { BADGES, levelOf, useProgress } from '../stores/progressStore'
import AccountBox from './AccountBox'
import Equation from './Equation'
import Mascot from './Mascot'

export default function ProfilePage() {
  const p = useProgress()
  const { level, title, progress } = levelOf(p.xp)
  const perfect = lessons.filter((l) => p.quizBest[l.slug] === quizSize(l.quiz)).length
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Profil & Buku Reaksi</h1>
          <AccountBox />
        </div>
        <Mascot size={90} say={`Level ${level}, gelar ${title}. ${100 - progress} XP lagi menuju level berikutnya!`} />
      </div>

      <section className="profile-stats">
        <div className="stat tone-grape"><b>Lv {level}</b><span>{title}</span></div>
        <div className="stat tone-mint"><b>{p.xp}</b><span>XP total</span></div>
        <div className="stat tone-lemon"><b>{p.discovered.length}/{reactions.length}</b><span>Reaksi ditemukan</span></div>
        <div className="stat tone-bubble"><b>{perfect}/{lessons.length}</b><span>Kuis sempurna</span></div>
      </section>

      <h2>Badge</h2>
      <ul className="badges">
        {BADGES.map((b) => {
          const got = p.badges.includes(b.id)
          return (
            <li key={b.id} className={got ? 'got' : ''}>
              <span className="badge-icon" aria-hidden>{got ? b.icon : '🔒'}</span>
              <b>{b.name}</b>
              <small>{b.how}</small>
            </li>
          )
        })}
      </ul>

      <h2>📖 Buku Reaksi</h2>
      <ul className="reaction-book">
        {reactions.map((r) => {
          const got = p.discovered.includes(r.id)
          return (
            <li key={r.id} className={`rarity-card rarity-${r.rarity} ${got ? '' : 'locked'}`}>
              <b>{got ? r.name : '???'}</b>
              <span className={`rarity rarity-${r.rarity}`}>{r.rarity}</span>
              {got ? <Equation ce={r.equation} /> : <a href={`#/lab/campur/${r.id}`}>Coba temukan →</a>}
            </li>
          )
        })}
      </ul>

      <button className="danger" onClick={() => confirm('Hapus semua progres (XP, badge, reaksi)?') && p.reset()}>Hapus progres</button>
    </div>
  )
}
