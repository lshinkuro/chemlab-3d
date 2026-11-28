import { useState } from 'react'
import { check, PUZZLES, tally, type Puzzle } from '../data/equations'
import { useT } from '../lib/i18n'
import { sfx } from '../lib/sound'
import { useProgress } from '../stores/progressStore'
import Confetti from './Confetti'
import Equation from './Equation'
import Mascot from './Mascot'

const LEVELS = [
  { id: 1, label: 'Mudah' },
  { id: 2, label: 'Sedang' },
  { id: 3, label: 'Sulit' },
] as const

const SAY = {
  benar: 'Setara! Jumlah tiap atom di kiri dan kanan sudah sama. Hukum kekekalan massa terpenuhi.',
  sederhanakan: 'Sudah setara, tapi koefisiennya masih bisa dibagi. Tulis dalam bilangan bulat terkecil.',
  salah: 'Belum setara. Lihat tabel atom: unsur yang bertanda ❌ jumlahnya masih berbeda.',
}

function Side({ formulas, coefs, offset, set }: { formulas: string[]; coefs: number[]; offset: number; set: (i: number, v: number) => void }) {
  return formulas.map((f, i) => {
    const k = offset + i
    return (
      <span key={k} className="bal-term">
        {i > 0 && <span className="bal-plus">+</span>}
        <span className="bal-step">
          <button onClick={() => set(k, coefs[k] - 1)} disabled={coefs[k] <= 1} aria-label={`Kurangi koefisien ${f}`}>−</button>
          <output aria-label={`Koefisien ${f}`}>{coefs[k]}</output>
          <button onClick={() => set(k, coefs[k] + 1)} disabled={coefs[k] >= 30} aria-label={`Tambah koefisien ${f}`}>+</button>
        </span>
        <Equation ce={f} />
      </span>
    )
  })
}

function Board({ p, onNext }: { p: Puzzle; onNext: () => void }) {
  const t = useT()
  const solve = useProgress((s) => s.solve)
  const [coefs, setCoefs] = useState(() => p.answer.map(() => 1))
  const [result, setResult] = useState<keyof typeof SAY | null>(null)
  const { left, right } = tally(p, coefs)
  const els = [...new Set([...Object.keys(left), ...Object.keys(right)])]

  const set = (i: number, v: number) => {
    setCoefs(coefs.map((c, j) => (j === i ? v : c)))
    setResult(null)
    sfx.click()
  }
  const submit = () => {
    const r = check(p, coefs)
    setResult(r)
    if (r !== 'benar') return sfx.wrong()
    sfx.right()
    solve(p.id)
  }

  return (
    <section className="bal-board" aria-label={p.name}>
      <h2>{p.name}</h2>
      <div className="bal-eq">
        <Side formulas={p.left} coefs={coefs} offset={0} set={set} />
        <span className="bal-arrow" aria-label="menjadi">→</span>
        <Side formulas={p.right} coefs={coefs} offset={p.left.length} set={set} />
      </div>

      <table className="bal-tally">
        <caption>{t('Hitung atom')}</caption>
        <thead><tr><th scope="col">{t('Unsur')}</th><th scope="col">{t('Kiri')}</th><th scope="col">{t('Kanan')}</th><th scope="col"><span className="sr-only">{t('Status')}</span></th></tr></thead>
        <tbody>
          {els.map((el) => (
            <tr key={el} className={left[el] === right[el] ? 'ok' : ''}>
              <th scope="row">{el}</th><td>{left[el] ?? 0}</td><td>{right[el] ?? 0}</td><td>{left[el] === right[el] ? '✅' : '❌'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bal-actions">
        <button className="btn-orange" onClick={submit}>{t('Periksa')}</button>
        {result === 'benar' && <button onClick={onNext}>{t('Soal berikutnya')} →</button>}
      </div>
      <Confetti fire={result === 'benar' ? p.id : null} />
      <Mascot size={70} speak={!!result} say={result ? SAY[result] : 'Ubah koefisien dengan tombol + dan −. Mulai dari unsur yang hanya muncul sekali di tiap sisi, sisakan H dan O untuk terakhir.'} />
    </section>
  )
}

export default function BalanceGame() {
  const t = useT()
  const solved = useProgress((s) => s.balanced)
  const [level, setLevel] = useState<1 | 2 | 3>(1)
  const list = PUZZLES.filter((p) => p.level === level)
  const [idx, setIdx] = useState(0)
  const p = list[idx % list.length]

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{t('Setarakan Reaksi')}</h1>
          <p>{t('Atom tidak bisa muncul atau hilang begitu saja. Atur koefisien sampai jumlah tiap atom di kiri sama dengan di kanan.')}</p>
        </div>
        <p className="bal-score">⚖️ {solved.length}/{PUZZLES.length} {t('setara')}</p>
      </div>
      <div className="bal-nav">
        <div className="seg" role="group" aria-label={t('Tingkat kesulitan')}>
          {LEVELS.map((l) => (
            <button key={l.id} aria-pressed={level === l.id} onClick={() => (setLevel(l.id), setIdx(0))}>{t(l.label)}</button>
          ))}
        </div>
        <label>
          {t('Soal')}{' '}
          <select value={idx % list.length} onChange={(e) => setIdx(Number(e.target.value))}>
            {list.map((x, i) => <option key={x.id} value={i}>{i + 1}. {x.name}{solved.includes(x.id) ? ' ✅' : ''}</option>)}
          </select>
        </label>
      </div>
      <Board key={p.id} p={p} onNext={() => setIdx(idx + 1)} />
    </div>
  )
}
