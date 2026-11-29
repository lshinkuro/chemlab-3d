import { useState } from 'react'
import { chapterNo, KULIAH, lessons } from '../data/lessons'
import Mascot from './Mascot'
import { useNames, useT } from '../lib/i18n'

const LEVELS = {
  sma: { label: 'SMA', groups: [10, 11, 12] },
  kuliah: { label: 'Kuliah', groups: [KULIAH] },
} as const
type Level = keyof typeof LEVELS
const TONE: Record<number, string> = { 10: 'mint', 11: 'grape', 12: 'orange', [KULIAH]: 'sky' }

export default function MateriPage() {
  const t = useT()
  const names = useNames()
  // /materi?jenjang=kuliah opens the university track directly
  const [level, setLevel] = useState<Level>(() => (new URLSearchParams(location.search).get('jenjang') === 'kuliah' ? 'kuliah' : 'sma'))
  const choose = (l: Level) => {
    setLevel(l)
    history.replaceState(null, '', l === 'kuliah' ? '/materi?jenjang=kuliah' : '/materi')
  }
  const count = (l: Level) => lessons.filter((x) => (LEVELS[l].groups as readonly number[]).includes(x.kelas)).length
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{t('Materi Kimia')}</h1>
          <p>
            {level === 'sma'
              ? `${count('sma')} ${t('bab dari kelas 10 sampai 12. Setiap bab berisi pembuka, konsep, contoh soal, rangkuman, glosarium, dan kuis.')}`
              : `${count('kuliah')} ${t('bab Kimia Dasar tahun pertama kuliah, jembatan dari kimia SMA ke kimia universitas.')}`}
          </p>
        </div>
        <Mascot say={level === 'sma' ? 'Mulai dari bab 3 kalau kamu baru kenal kimia. Semua hal dibangun dari atom!' : 'Kimia Dasar memakai lebih banyak matematika. Kerjakan contoh soalnya dulu sebelum kuis!'} size={90} />
      </div>
      <div className="seg level-switch" role="group" aria-label={t('Jenjang')}>
        {(Object.keys(LEVELS) as Level[]).map((l) => (
          <button key={l} aria-pressed={level === l} onClick={() => choose(l)}>
            {l === 'sma' ? '🏫' : '🎓'} {t(LEVELS[l].label)} <small>({count(l)})</small>
          </button>
        ))}
      </div>
      {LEVELS[level].groups.map((k) => (
        <section key={k} className="kelas">
          <h2 className={`kelas-title tone-${TONE[k]}`}>{k === KULIAH ? t('Kimia Dasar') : `${t('Kelas')} ${k}`}</h2>
          <ol className="chapters">
            {lessons
              .filter((l) => l.kelas === k)
              .map((l) => (
                <li key={l.slug}>
                  <a href={`/materi/${l.slug}`} className="chapter">
                    <span className="chapter-emoji" aria-hidden>{l.emoji}</span>
                    <span className="chapter-no">{k === KULIAH ? chapterNo(l) : `${t('Bab')} ${l.no}`}</span>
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
