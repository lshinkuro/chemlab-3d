import { lessons } from '../data/lessons'
import { quizSize } from '../lib/quiz'
import { reactions } from '../engine/reactionEngine'
import { BADGES, levelOf, useProgress } from '../stores/progressStore'
import AccountBox from './AccountBox'
import { JoinClass } from './TeacherPage'
import Equation from './Equation'
import Mascot from './Mascot'

export default function ProfilePage() {
  const p = useProgress()
  const { level, title, progress } = levelOf(p.xp)
  const perfect = lessons.filter((l) => p.quizBest[l.slug] === quizSize(l.quiz)).length
  // Learning gain: chapters with both a pre-test and a quiz score.
  const paired = lessons.filter((l) => p.pretest[l.slug] && p.quizBest[l.slug] !== undefined)
  const avg = (xs: number[]) => Math.round(xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length))
  const prePct = avg(paired.map((l) => (100 * p.pretest[l.slug].score) / p.pretest[l.slug].total))
  const postPct = avg(paired.map((l) => (100 * p.quizBest[l.slug]) / quizSize(l.quiz)))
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
        <div className="stat tone-white">
          <b>{paired.length ? `${prePct}% → ${postPct}%` : '–'}</b>
          <span>{paired.length ? `Kenaikan skor (pre-test → kuis), ${paired.length} bab` : 'Kerjakan pre-test & kuis untuk melihat kenaikan skormu'}</span>
        </div>
      </section>

      <JoinClass />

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
              {got ? <Equation ce={r.equation} /> : <a href={`/lab/campur/${r.id}`}>Coba temukan →</a>}
            </li>
          )
        })}
      </ul>

      <button className="danger" onClick={() => confirm('Hapus semua progres (XP, badge, reaksi)?') && p.reset()}>Hapus progres</button>
    </div>
  )
}
