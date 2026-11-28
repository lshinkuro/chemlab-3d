import { lessons } from '../data/lessons'
import Mascot from './Mascot'
import { useNames, useT } from '../lib/i18n'

const KELAS = [10, 11, 12] as const
const TONE = { 10: 'mint', 11: 'grape', 12: 'orange' }

export default function MateriPage() {
  const t = useT()
  const names = useNames()
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{t('Materi Kimia SMA')}</h1>
          <p>{t('26 bab dari kelas 10 sampai 12. Setiap bab berisi pembuka, konsep, persamaan, tokoh, dan kuis.')}</p>
        </div>
        <Mascot say="Mulai dari bab 3 kalau kamu baru kenal kimia. Semua hal dibangun dari atom!" size={90} />
      </div>
      {KELAS.map((k) => (
        <section key={k} className="kelas">
          <h2 className={`kelas-title tone-${TONE[k]}`}>{t('Kelas')} {k}</h2>
          <ol className="chapters">
            {lessons
              .filter((l) => l.kelas === k)
              .map((l) => (
                <li key={l.slug}>
                  <a href={`/materi/${l.slug}`} className="chapter">
                    <span className="chapter-emoji" aria-hidden>{l.emoji}</span>
                    <span className="chapter-no">{t('Bab')} {l.no}</span>
                    <b>{names.lesson(l.slug, l.title)}</b>
                    <small>{l.sections.length} {t('subbab')} · {t('bank soal')} {l.quiz.length}</small>
                  </a>
                </li>
              ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
