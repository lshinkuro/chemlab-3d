import { useEffect, useState } from 'react'
import { drawQuiz, quizSize } from '../lib/quiz'
import { useProgress } from '../stores/progressStore'
import { CURRICULUM, fase, IGCSE_TOPICS } from '../data/curriculum'
import { lessons, type Question, type Section } from '../data/lessons'
import { scientists } from '../data/scientists'
import Equation from './Equation'
import Mascot from './Mascot'
import Scientist from './Scientist'
import { useNames, useT } from '../lib/i18n'
import Photo, { lessonPhoto } from './Photo'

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
                <button key={o} className={`option ${state}`} disabled={picked[i] !== undefined} onClick={() => pick({ ...picked, [i]: j })}>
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
        </div>
      )}
    </section>
  )
}

function LessonSection({ s }: { s: Section }) {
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
  return (
    <section className="concept">
      <h2>{s.title}</h2>
      {s.text.map((line) => <p key={line}>{line}</p>)}
      {equations}
    </section>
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
          <span className="chapter-no">{t('Bab')} {lesson.no} · {t('Kelas')} {lesson.kelas}</span>
          <h1>{names.lesson(slug, lesson.title)}</h1>
        </div>
      </header>
      {lessonPhoto(slug) && (
        <Photo photo={lessonPhoto(slug)!} alt={`${t('Gambar ilustrasi')}: ${lessonPhoto(slug)!.article}`} className="lesson-photo" />
      )}
      <ul className="curriculum" aria-label="Pemetaan kurikulum">
        <li title="Kurikulum Merdeka">🇮🇩 Kurikulum Merdeka {fase(lesson.kelas)}</li>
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
          {lesson.sections.map((s) => (
            <LessonSection key={s.title} s={s} />
          ))}
          {lesson.tryIn && (
            <a className="btn btn-orange try" href={lesson.tryIn === 'lab' ? '/lab' : '/atom'}>
              {t(lesson.tryIn === 'lab' ? '🧪 Coba di Lab 3D' : '⚛️ Coba di Atom Builder')}
            </a>
          )}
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
