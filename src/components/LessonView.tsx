import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { drawQuiz, quizSize } from '../lib/quiz'
import { useProgress } from '../stores/progressStore'
import { CURRICULUM, fase, IGCSE_TOPICS } from '../data/curriculum'
import { chapterNo, COURSES, isKuliah, lessons, type Question, type Section } from '../data/lessons'
import { scientists } from '../data/scientists'
import Equation from './Equation'
import Mascot from './Mascot'
import Scientist from './Scientist'
import { useNames, useT } from '../lib/i18n'
import Photo, { lessonPhoto } from './Photo'
import ShareButton from './ShareButton'
import Confetti from './Confetti'
import { sfx } from '../lib/sound'

type Picked = Record<number, number>

function QuestionList({ questions, picked, pick, explain = true }: { questions: Question[]; picked: Picked; pick: (p: Picked) => void; explain?: boolean }) {
  return (
    <>
      {questions.map((q, i) => (
        <fieldset key={q.q} className="question">
          <legend>
            {i + 1}. {q.q}
          </legend>
          <div className="options">
            {q.options.map((o, j) => {
              const state = picked[i] === undefined ? '' : j === q.answer ? 'right' : picked[i] === j ? 'wrong' : ''
              return (
                <button key={o} className={`option ${state}`} disabled={picked[i] !== undefined} onClick={() => ((j === q.answer ? sfx.right : sfx.wrong)(), pick({ ...picked, [i]: j }))}>
                  {o}
                </button>
              )
            })}
          </div>
          {explain && picked[i] !== undefined && (
            <p className={`why ${picked[i] === q.answer ? 'right' : 'wrong'}`}>
              {picked[i] === q.answer ? '✅ Benar! ' : '❌ Belum tepat. '}
              {q.why}
            </p>
          )}
        </fieldset>
      ))}
    </>
  )
}

const PRETEST_SIZE = 3

// A short check before reading; the first attempt is kept to measure learning gain against the quiz.
function Pretest({ slug, bank }: { slug: string; bank: Question[] }) {
  const t = useT()
  const result = useProgress((s) => s.pretest[slug])
  const best = useProgress((s) => s.quizBest[slug])
  const pretestDone = useProgress((s) => s.pretestDone)
  const [open, setOpen] = useState(!result)
  const [questions] = useState(() => drawQuiz(bank, PRETEST_SIZE))
  const [picked, setPicked] = useState<Picked>({})
  const answered = Object.keys(picked).length === questions.length
  useEffect(() => {
    if (answered) pretestDone(slug, questions.filter((q, i) => picked[i] === q.answer).length, questions.length)
  }, [answered, picked, questions, pretestDone, slug])

  if (result && !open)
    return (
      <p className="pretest-summary">
        📝 Pre-test: <b>{Math.round((100 * result.score) / result.total)}%</b>
        {best !== undefined && <> → kuis terbaik: <b>{Math.round((100 * best) / quizSize(bank))}%</b></>}
      </p>
    )
  return (
    <section className="pretest" aria-labelledby="pretest-title">
      <h2 id="pretest-title">{t('📝 Cek pemahaman awal')}</h2>
      <p>{PRETEST_SIZE} soal singkat sebelum membaca. Tidak apa-apa kalau salah: skornya hanya untuk melihat seberapa banyak kamu belajar dari bab ini.</p>
      <QuestionList questions={questions} picked={picked} pick={setPicked} explain={false} />
      {answered ? (
        <p className="observe">
          Skor awalmu: {questions.filter((q, i) => picked[i] === q.answer).length}/{questions.length}. Sekarang baca materinya, lalu kerjakan kuis di bawah.{' '}
          <button onClick={() => setOpen(false)}>Tutup</button>
        </p>
      ) : (
        <button onClick={() => setOpen(false)}>{t('Lewati pre-test')}</button>
      )}
    </section>
  )
}

function Quiz({ slug, bank }: { slug: string; bank: Question[] }) {
  const t = useT()
  const [questions, setQuestions] = useState(() => drawQuiz(bank))
  const [picked, setPicked] = useState<Picked>({})
  const quizDone = useProgress((s) => s.quizDone)
  const best = useProgress((s) => s.quizBest[slug])
  const done = Object.keys(picked).length
  const correct = questions.filter((q, i) => picked[i] === q.answer).length
  useEffect(() => {
    if (done === questions.length) quizDone(slug, correct, questions.length)
  }, [done, correct, questions.length, quizDone, slug])
  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <Confetti fire={done === questions.length && correct === questions.length && questions} />
      <h2 id="quiz-title">{t('Kuis')} {best !== undefined && <small className="best">{t('Skor terbaik')}: {best}/{questions.length}</small>}</h2>
      <p className="quiz-note">{questions.length} soal diacak dari bank {bank.length} soal. Setiap kali diulang, soal dan urutan jawabannya berbeda.</p>
      <QuestionList questions={questions} picked={picked} pick={setPicked} />
      {done === questions.length && (
        <div className="score">
          <b>
            {t('Skor')}: {correct}/{questions.length}
          </b>
          <button
            onClick={() => {
              setQuestions(drawQuiz(bank))
              setPicked({})
            }}
          >
            {t('🔀 Soal baru')}
          </button>
          <ShareButton text={`Skor kuis kimia "${lessons.find((l) => l.slug === slug)?.title}" aku ${correct}/${questions.length} di ChemLab 3D. Berani coba?`} path={`/materi/${slug}`} />
        </div>
      )}
    </section>
  )
}

type Gloss = { re: RegExp; def: Map<string, string> } | null

// Glossary terms ("Term: definition" lines) become tappable inline in the text.
function glossOf(sections: Section[]): Gloss {
  const def = new Map<string, string>()
  for (const s of sections.filter((x) => x.kind === 'glosarium'))
    for (const line of s.text) {
      const i = line.indexOf(': ')
      if (i > 2) def.set(line.slice(0, i).toLowerCase(), line.slice(i + 2))
    }
  if (!def.size) return null
  const terms = [...def.keys()].sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return { re: new RegExp(`(?<![\\p{L}])(${terms.join('|')})(?![\\p{L}])`, 'giu'), def }
}

function Term({ word, def }: { word: string; def: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="term" aria-expanded={open} onClick={() => setOpen(!open)}>{word}</button>
      {open && <span className="term-def" role="note">{def}</span>}
    </>
  )
}

// Each term is marked only at its first appearance in a section, to keep the text calm.
function Glossed({ text, gloss, seen }: { text: string; gloss: Gloss; seen: Set<string> }) {
  if (!gloss) return <>{text}</>
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(gloss.re)) {
    const key = m[0].toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(text.slice(last, m.index), <Term key={m.index} word={m[0]} def={gloss.def.get(key)!} />)
    last = m.index! + m[0].length
  }
  out.push(text.slice(last))
  return <>{out}</>
}

function LessonSection({ s, gloss = null }: { s: Section; gloss?: Gloss }) {
  const t = useT()
  const equations = s.ce?.map((c) => (
    <div key={c} className="ce">
      <Equation ce={c} />
    </div>
  ))
  if (s.kind === 'contoh')
    return (
      <section className="concept contoh">
        <h2>✏️ {s.title}</h2>
        <p className="soal">{s.text[0]}</p>
        <details>
          <summary>{t('Lihat pembahasan')}</summary>
          <ol>
            {s.text.slice(1).map((line) => <li key={line}>{line}</li>)}
          </ol>
          {equations}
        </details>
      </section>
    )
  if (s.kind === 'rangkuman')
    return (
      <section className="concept rangkuman">
        <h2>📌 {t('Rangkuman')}</h2>
        <ul>{s.text.map((line) => <li key={line}>{line}</li>)}</ul>
      </section>
    )
  if (s.kind === 'glosarium')
    return (
      <section className="concept glosarium">
        <h2>📖 {t('Glosarium')}</h2>
        <dl>
          {s.text.map((line) => {
            const i = line.indexOf(': ')
            return [<dt key={`t${line}`}>{line.slice(0, i)}</dt>, <dd key={`d${line}`}>{line.slice(i + 2)}</dd>]
          })}
        </dl>
      </section>
    )
  const seen = new Set<string>()
  return (
    <section className="concept">
      <h2>{s.title}</h2>
      {s.text.map((line) => <p key={line}><Glossed text={line} gloss={gloss} seen={seen} /></p>)}
      {equations}
    </section>
  )
}

type Step = { section: Section } | { check: Question }
const CHECK_EVERY = 3 // a quick question after every few concept sections

// One section per card with a progress bar, instead of one long page. "Tampilkan semua" brings the long page back.
function Reader({ sections, bank, footer }: { sections: Section[]; bank: Question[]; footer: ReactNode }) {
  const t = useT()
  const gloss = useMemo(() => glossOf(sections), [sections])
  const [steps] = useState(() => {
    const checks = drawQuiz(bank, Math.floor(sections.filter((s) => !s.kind).length / CHECK_EVERY))
    const out: Step[] = []
    let concepts = 0
    for (const section of sections) {
      out.push({ section })
      if (!section.kind && ++concepts % CHECK_EVERY === 0 && checks.length) out.push({ check: checks.shift()! })
    }
    return out
  })
  const [i, setI] = useState(0)
  const [all, setAll] = useState(false)
  const [finished, setFinished] = useState(false)
  const [picked, setPicked] = useState<Record<number, Picked>>({})
  const top = useRef<HTMLDivElement>(null)
  const last = i === steps.length - 1

  const go = (k: number) => {
    if (k >= steps.length) {
      setFinished(true)
      sfx.sparkle()
      document.getElementById('quiz-title')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    if (k < 0) return
    setI(k)
    sfx.flip()
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: 'start' })
  }
  useEffect(() => {
    if (all) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.altKey || e.metaKey || e.ctrlKey) return
      if (e.key === 'ArrowRight') go(i + 1)
      if (e.key === 'ArrowLeft') go(i - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const label = (s: Step) => ('check' in s ? t('Cek pemahaman') : s.section.title)
  return (
    <div className="reader" ref={top}>
      <Confetti fire={finished} />
      <div className="reader-bar">
        {!all && (
          <>
            <span className="reader-progress" aria-hidden><span style={{ width: `${(100 * (i + 1)) / steps.length}%` }} /></span>
            <select className="reader-toc" aria-label={t('Daftar isi')} value={i} onChange={(e) => go(Number(e.target.value))}>
              {steps.map((s, k) => <option key={k} value={k}>{k + 1}/{steps.length} · {label(s)}</option>)}
            </select>
          </>
        )}
        <button className="reader-mode" onClick={() => setAll(!all)}>{all ? t('📇 Mode kartu') : t('📜 Tampilkan semua')}</button>
      </div>
      {steps.map((s, k) => (
        <div key={k} className={`step ${all || k === i ? '' : 'off'}`}>
          {'check' in s ? (
            <section className="concept checkpoint">
              <h2>🧠 {t('Cek pemahaman')}</h2>
              <QuestionList questions={[s.check]} picked={picked[k] ?? {}} pick={(p) => setPicked({ ...picked, [k]: p })} />
            </section>
          ) : (
            <LessonSection s={s.section} gloss={gloss} />
          )}
        </div>
      ))}
      {!all && (
        <div className="reader-nav">
          <button disabled={i === 0} onClick={() => go(i - 1)}>← {t('Sebelumnya')}</button>
          <button className="btn-orange" onClick={() => go(i + 1)}>{last ? t('Selesai, lanjut kuis 🎉') : `${t('Lanjut')} →`}</button>
        </div>
      )}
      {(all || last || finished) && footer}
    </div>
  )
}

export default function LessonView({ slug }: { slug: string }) {
  const t = useT()
  const names = useNames()
  const i = lessons.findIndex((l) => l.slug === slug)
  const lesson = lessons[i]
  if (!lesson) return <p className="page">Bab tidak ditemukan. <a href="/materi">Kembali ke daftar materi</a>.</p>
  const prev = lessons[i - 1]
  const next = lessons[i + 1]

  return (
    <article className="page lesson" key={slug}>
      <a href="/materi" className="back">{t('← Semua bab')}</a>
      <header className="lesson-head">
        <span className="lesson-emoji" aria-hidden>{lesson.emoji}</span>
        <div>
          <span className="chapter-no">
            {isKuliah(lesson.kelas) ? `${chapterNo(lesson)} · ${t('Kuliah')}: ${t(COURSES[lesson.kelas].name)}` : `${t('Bab')} ${lesson.no} · ${t('Kelas')} ${lesson.kelas}`}
          </span>
          <h1>{names.lesson(slug, lesson.title)}</h1>
        </div>
      </header>
      {lessonPhoto(slug) && (
        <Photo photo={lessonPhoto(slug)!} alt={`${t('Gambar ilustrasi')}: ${lessonPhoto(slug)!.article}`} className="lesson-photo" />
      )}
      <ul className="curriculum" aria-label="Pemetaan kurikulum">
        {isKuliah(lesson.kelas) ? (
          <li title="Mata kuliah">🎓 {t('Mata kuliah')}: {t(COURSES[lesson.kelas].name)}</li>
        ) : (
          <li title="Kurikulum Merdeka">🇮🇩 Kurikulum Merdeka {fase(lesson.kelas)}</li>
        )}
        {CURRICULUM[slug]?.igcse.map((t) => (
          <li key={t} title="Cambridge IGCSE Chemistry 0620">{t === 'A' ? '🎓 Setara A Level' : `🇬🇧 IGCSE 0620 · ${t}. ${IGCSE_TOPICS[t]}`}</li>
        ))}
        {CURRICULUM[slug]?.ngss.map((c) => <li key={c} title="Next Generation Science Standards">🇺🇸 NGSS {c}</li>)}
        <li className={lesson.reviewedBy ? 'reviewed' : 'unreviewed'}>
          {lesson.reviewedBy ? `✅ ${names.lang === 'en' ? 'Reviewed by' : 'Direview'} ${lesson.reviewedBy}${lesson.reviewedAt ? `, ${lesson.reviewedAt}` : ''}` : t('⏳ Belum direview guru')}
        </li>
      </ul>
      <Mascot say={lesson.hook} />

      <div className="lesson-body">
        <div className="sections">
          {names.lang === 'en' && <p className="observe" lang="en">🌐 {t('Isi bab ini belum tersedia dalam bahasa Inggris. Terjemahan menyusul setelah materi direview guru.')}</p>}
          <Pretest key={slug} slug={slug} bank={lesson.quiz} />
          <Reader
            key={slug}
            sections={lesson.sections}
            bank={lesson.quiz}
            footer={
              lesson.tryIn && (
                <a className="btn btn-orange try" href={lesson.tryIn === 'lab' ? '/lab' : '/atom'}>
                  {t(lesson.tryIn === 'lab' ? '🧪 Coba di Lab 3D' : '⚛️ Coba di Atom Builder')}
                </a>
              )
            }
          />
          <Quiz key={slug} slug={slug} bank={lesson.quiz} />
        </div>

        {lesson.scientists && (
          <aside className="tokoh">
            <h2>{t('Tokoh di bab ini')}</h2>
            {lesson.scientists.map((id) => {
              const s = scientists[id]
              return (
                <figure key={id} className="sci-card">
                  <Scientist look={s.look} size={90} title={s.name} />
                  <figcaption>
                    <b>{s.name}</b>
                    <small>{s.years}</small>
                    <span>{s.fact}</span>
                  </figcaption>
                </figure>
              )
            })}
          </aside>
        )}
      </div>

      <nav className="lesson-nav" aria-label="Bab lain">
        {prev ? <a className="btn" href={`/materi/${prev.slug}`}>← {t('Bab')} {prev.no}: {names.lesson(prev.slug, prev.title)}</a> : <span />}
        {next && <a className="btn" href={`/materi/${next.slug}`}>{t('Bab')} {next.no}: {names.lesson(next.slug, next.title)} →</a>}
      </nav>
    </article>
  )
}
