import { lessons } from '../data/lessons'
import Mascot from './Mascot'

const KELAS = [10, 11, 12] as const
const TONE = { 10: 'mint', 11: 'grape', 12: 'orange' }

export default function MateriPage() {
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Materi Kimia SMA</h1>
          <p>26 bab dari kelas 10 sampai 12. Setiap bab berisi pembuka, konsep, persamaan, tokoh, dan kuis.</p>
        </div>
        <Mascot say="Mulai dari bab 3 kalau kamu baru kenal kimia. Semua hal dibangun dari atom!" size={90} />
      </div>
      {KELAS.map((k) => (
        <section key={k} className="kelas">
          <h2 className={`kelas-title tone-${TONE[k]}`}>Kelas {k}</h2>
          <ol className="chapters">
            {lessons
              .filter((l) => l.kelas === k)
              .map((l) => (
                <li key={l.slug}>
                  <a href={`#/materi/${l.slug}`} className="chapter">
                    <span className="chapter-emoji" aria-hidden>{l.emoji}</span>
                    <span className="chapter-no">Bab {l.no}</span>
                    <b>{l.title}</b>
                    <small>{l.sections.length} subbab · bank {l.quiz.length} soal</small>
                  </a>
                </li>
              ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
