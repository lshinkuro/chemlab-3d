import { useEffect, useState } from 'react'
import { practicums, type Practicum } from '../data/guides'
import { EQUIPMENT, equipmentFor } from '../data/equipment'
import Photo, { equipmentPhoto } from './Photo'
import { drawQuiz } from '../lib/quiz'
import { saveReport } from '../lib/sync'
import { useProgress } from '../stores/progressStore'
import GuidePanel, { useGuide } from './GuidePanel'
import { LabBench } from './LabPage'
import Mascot from './Mascot'
import ShareButton from './ShareButton'
import { canSpeak, speak } from '../lib/voice'
import { useNames, useT } from '../lib/i18n'

function PracticumList() {
  const t = useT()
  const names = useNames()
  const done = useProgress((s) => s.practicums)
  return (
    <div className="page">
      <a href="/lab" className="back">← Semua stasiun lab</a>
      <div className="page-head">
        <div>
          <h1>{t('Praktikum Terpandu')}</h1>
          <p>Seperti praktikum di sekolah: baca tujuan, siapkan alat & bahan, ikuti langkahnya, jawab pertanyaan analisis, lalu cetak laporanmu.</p>
        </div>
        <Mascot size={90} say="Setiap praktikum yang selesai memberi 150 XP!" />
      </div>
      <a href="/praktikum/alat" className="btn btn-orange">{t('🔍 Tur alat laboratorium')}</a>
      <ul className="chapters">
        {practicums.map((p) => (
          <li key={p.id}>
            <a href={`/praktikum/${p.id}`} className="chapter">
              <span className="chapter-emoji" aria-hidden>{p.icon}</span>
              <span className="chapter-no">{t('Kelas')} {p.kelas}</span>
              <b>{names.practicum(p.id, p.title)} {done.includes(p.id) && '✅'}</b>
              <small>{p.tujuan}</small>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Photo tour of real lab apparatus, one tool per page: /praktikum/alat/<tool id>.
function EquipmentTour({ tool }: { tool?: string }) {
  const t = useT()
  const i = Math.max(0, EQUIPMENT.findIndex((e) => e.id === tool))
  const e = EQUIPMENT[i]
  const photo = equipmentPhoto(e.id)
  const prev = EQUIPMENT[i - 1]
  const next = EQUIPMENT[i + 1]
  return (
    <div className="page tour">
      <a href="/praktikum" className="back">{t('← Daftar praktikum')}</a>
      <h1>{t('Tur Alat Laboratorium')}</h1>
      <p>Kenali bentuk asli alat-alat lab sebelum memakainya di praktikum virtual. Alat {i + 1} dari {EQUIPMENT.length}.</p>
      <section className="concept tour-card" aria-live="polite">
        {photo && <Photo photo={photo} alt={`${t('Foto')} ${e.name}`} className="tour-photo" />}
        <div>
          <h2>{e.name} <small>({e.en})</small></h2>
          <p>{e.use}</p>
          <p><b>{t('⚠️ Tips aman')}:</b> {e.tip}</p>
          <div className="report-actions">
            {prev && <a className="btn" href={`/praktikum/alat/${prev.id}`}>← {prev.name}</a>}
            {next ? <a className="btn btn-orange" href={`/praktikum/alat/${next.id}`}>{next.name} →</a> : <a className="btn btn-orange" href="/praktikum">{t('Selesai, pilih praktikum')}</a>}
          </div>
        </div>
      </section>
      <nav className="tour-chips" aria-label={t('Semua alat')}>
        {EQUIPMENT.map((x) => <a key={x.id} href={`/praktikum/alat/${x.id}`} className="btn" aria-current={x.id === e.id ? 'page' : undefined}>{x.name}</a>)}
      </nav>
    </div>
  )
}

function Briefing({ p, start }: { p: Practicum; start: () => void }) {
  const t = useT()
  const names = useNames()
  return (
    <div className="page briefing">
      <a href="/praktikum" className="back">{t('← Daftar praktikum')}</a>
      <header className="lesson-head">
        <span className="lesson-emoji" aria-hidden>{p.icon}</span>
        <div>
          <span className="chapter-no">Praktikum · Kelas {p.kelas}</span>
          <h1>{names.practicum(p.id, p.title)}</h1>
        </div>
      </header>
      <div className="brief-grid">
        <section className="concept">
          <h2>{t('🎯 Tujuan')}</h2>
          <p>{p.tujuan}</p>
          <h2>{t('📘 Dasar teori')}</h2>
          <p>{p.teori}</p>
        </section>
        <section className="concept">
          <h2>{t('🧰 Alat')}</h2>
          <ul>{p.alat.map((a) => {
            const tool = equipmentFor(a)
            return <li key={a}>{tool ? <a href={`/praktikum/alat/${tool.id}`} title={t('Lihat foto aslinya')}>{a} 📷</a> : a}</li>
          })}</ul>
          <h2>{t('🧪 Bahan')}</h2>
          <ul>{p.bahan.map((a) => <li key={a}>{a}</li>)}</ul>
        </section>
        <section className="concept">
          <h2>{t('📋 Prosedur')}</h2>
          <ol>{p.steps.map((s, i) => <li key={i}>{s.text}</li>)}</ol>
        </section>
      </div>
      <div className="report-actions">
        {canSpeak && <button className="btn" onClick={() => speak(`${p.title}. Tujuan: ${p.tujuan} ${p.teori}`)}>{t('🔊 Dengarkan penjelasan')}</button>}
        <button className="btn btn-orange start" onClick={start}>{t('Mulai praktikum')}</button>
      </div>
    </div>
  )
}

function Analysis({ p, events }: { p: Practicum; events: Parameters<Practicum['report']>[0] }) {
  const t = useT()
  const [picked, setPicked] = useState<Record<number, number>>({})
  const [questions] = useState(() => drawQuiz(p.questions, p.questions.length)) // all questions, options shuffled
  const addTo = useProgress((s) => s.addTo)
  const answered = Object.keys(picked).length === questions.length
  const score = questions.filter((q, i) => picked[i] === q.answer).length
  const rows = p.report(events)
  useEffect(() => {
    if (!answered) return
    addTo('practicums', p.id, 150)
    void saveReport(p.id, score, rows)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- save once, when the last question is answered
  }, [answered])

  return (
    <div className="page report">
      <header className="report-head">
        <h1>Laporan Praktikum: {p.title}</h1>
        <p>Tanggal: {new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })}</p>
      </header>
      <section className="concept">
        <h2>Tujuan</h2>
        <p>{p.tujuan}</p>
        <h2>{t('Data pengamatan')}</h2>
        <table className="obs">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k}><th>{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="quiz">
        <h2>{t('Pertanyaan analisis')}</h2>
        {questions.map((q, i) => (
          <fieldset key={q.q} className="question">
            <legend>{i + 1}. {q.q}</legend>
            <div className="options">
              {q.options.map((o, j) => {
                const state = picked[i] === undefined ? '' : j === q.answer ? 'right' : picked[i] === j ? 'wrong' : ''
                return (
                  <button key={o} className={`option ${state}`} disabled={picked[i] !== undefined} onClick={() => setPicked({ ...picked, [i]: j })}>{o}</button>
                )
              })}
            </div>
            {picked[i] !== undefined && <p className="why">{q.why}</p>}
          </fieldset>
        ))}
      </section>
      {answered && (
        <section className="concept">
          <h2>{t('Kesimpulan')}</h2>
          <p>{p.kesimpulan}</p>
          <p><b>Skor analisis: {score}/{questions.length}</b> · +150 XP</p>
          <div className="report-actions">
            <button className="btn-orange" onClick={() => window.print()}>🖨️ Cetak / simpan PDF</button>
            <a className="btn" href="/praktikum">Praktikum lain</a>
            <ShareButton text={`Aku baru menyelesaikan praktikum virtual "${p.title}" di ChemLab 3D, skor analisis ${score}/${questions.length}! Coba juga:`} path={`/praktikum/${p.id}`} />
          </div>
        </section>
      )}
    </div>
  )
}

function Run({ p }: { p: Practicum }) {
  const t = useT()
  const names = useNames()
  const guide = useGuide(p.steps)
  const [analysing, setAnalysing] = useState(false)
  if (analysing) return <Analysis p={p} events={guide.events} />
  return (
    <>
      <a href="/praktikum" className="back back-bar">{t('← Daftar praktikum')}</a>
      <LabBench
        allowed={p.allowed}
        highlight={guide.target}
        guide={
          <>
            <GuidePanel
              title={`${p.icon} ${names.practicum(p.id, p.title)}`}
              steps={p.steps}
              current={guide.current}
              finished={guide.finished}
              completeManual={guide.completeManual}
              doneText="Semua langkah selesai!"
            />
            {guide.finished && <button className="btn-orange" onClick={() => setAnalysing(true)}>{t('📝 Lanjut ke analisis & laporan')}</button>}
          </>
        }
      />
    </>
  )
}

export default function PracticumPage({ id, sub }: { id?: string; sub?: string }) {
  const [started, setStarted] = useState(false)
  if (id === 'alat') return <EquipmentTour tool={sub} />
  const p = practicums.find((x) => x.id === id)
  if (!p) return <PracticumList />
  return started ? <Run p={p} /> : <Briefing p={p} start={() => setStarted(true)} />
}
