import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { CASES, starsFor, type Case, type Result } from '../data/cases'
import { useT } from '../lib/i18n'
import { sfx } from '../lib/sound'
import { useProgress } from '../stores/progressStore'
import StationCanvas from '../three/StationCanvas'
import Confetti from './Confetti'
import Equation from './Equation'
import Mascot from './Mascot'
import ShareButton from './ShareButton'

const caseKey = (id: string) => `kasus-${id}` // solved cases are stored as stations, so they sync and earn XP like one

function Tube({ x, base, result, active }: { x: number; base: string; result?: Result; active: boolean }) {
  const liquid = useRef<THREE.MeshStandardMaterial>(null!)
  const bubbles = useRef<THREE.Group>(null!)
  const target = useMemo(() => new THREE.Color(), [])
  useFrame(({ clock }, dt) => {
    target.set(result?.color ?? base)
    liquid.current.color.lerp(target, Math.min(1, dt * 3))
    bubbles.current.visible = !!result?.gas
    bubbles.current.children.forEach((b, i) => (b.position.y = 0.2 + ((clock.elapsedTime * 0.5 + i * 0.23) % 1) * 0.9))
  })
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 1.5, 24, 1, true]} />
        <meshStandardMaterial color="#e7f5ff" transparent opacity={0.25} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.9, 24]} />
        <meshStandardMaterial ref={liquid} transparent opacity={0.85} roughness={0.2} />
      </mesh>
      {result?.solid && (
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.21, 0.2, 0.12, 24]} />
          <meshStandardMaterial color={result.solid} roughness={1} />
        </mesh>
      )}
      <group ref={bubbles}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[(i % 2 ? 0.07 : -0.07), 0.2, 0]}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color="#fff" transparent opacity={0.8} />
          </mesh>
        ))}
      </group>
      {/* marker ring under the tube that was tested last */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.38, 32]} />
        <meshBasicMaterial color={active ? '#ff922b' : '#adb5bd'} />
      </mesh>
    </group>
  )
}

function CaseFile({ c }: { c: Case }) {
  const t = useT()
  const addTo = useProgress((s) => s.addTo)
  const act = useProgress((s) => s.act)
  const [started, setStarted] = useState(false)
  const [sample, setSample] = useState(c.samples[0].id)
  const [done, setDone] = useState<{ sample: string; test: string }[]>([])
  const [last, setLast] = useState<{ sample: string; test: string } | null>(null)
  const [wrong, setWrong] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const solved = picked === c.answer
  const left = c.budget - done.length
  const ran = (s: string, tt: string) => done.some((d) => d.sample === s && d.test === tt)
  const lastShown = (s: string) => [...done].reverse().find((d) => d.sample === s)

  const run = (test: string) => {
    if (left <= 0 || ran(sample, test)) return
    const r = c.results[sample][test]
    setDone([...done, { sample, test }])
    setLast({ sample, test })
    if (r.gas) sfx.fizz()
    else if (r.solid) sfx.pop()
    else sfx.pour()
  }
  const accuse = (i: number) => {
    setPicked(i)
    if (i !== c.answer) {
      setWrong(wrong + 1)
      sfx.wrong()
      return
    }
    sfx.right()
    act('case')
    addTo('stations', caseKey(c.id), 50)
  }
  const restart = () => {
    setDone([])
    setLast(null)
    setWrong(0)
    setPicked(null)
    setSample(c.samples[0].id)
  }

  const sampleName = (id: string) => c.samples.find((s) => s.id === id)!.name
  const testOf = (id: string) => c.tests.find((x) => x.id === id)!
  const lastResult = last && c.results[last.sample][last.test]
  const say = solved
    ? `Kasus terpecahkan! ${c.explanation[0]}`
    : picked !== null
      ? `Hmm, buktinya belum mendukung. ${c.hint}`
      : lastResult
        ? `${sampleName(last.sample)}, ${testOf(last.test).name}: ${lastResult.text}`
        : !started
          ? c.story.join(' ')
          : 'Pilih sampel, lalu pilih uji. Jatah ujimu terbatas, jadi pilih dengan cermat!'

  if (!started)
    return (
      <div className="page case-brief">
        <a href="/detektif" className="back">{t('← Semua kasus')}</a>
        <p className="case-place">📍 {c.place}</p>
        <h1>{c.emoji} {c.title}</h1>
        <Mascot size={90} speak say={say} />
        <div className="case-meta">
          <span>🧪 {c.samples.length} sampel</span>
          <span>🔬 {c.tests.length} jenis uji</span>
          <span>🎫 Jatah {c.budget} uji</span>
        </div>
        <button className="btn-orange" onClick={() => (sfx.whoosh(), setStarted(true))}>🕵️ {t('Mulai menyelidiki')}</button>
      </div>
    )

  return (
    <div className="lab">
      <h1 className="sr-only">{c.title}</h1>
      <aside className="panel shelf">
        <a href="/detektif" className="back">{t('← Semua kasus')}</a>
        <h2>1. Pilih sampel</h2>
        <div className="seg case-samples" role="group" aria-label="Sampel">
          {c.samples.map((s) => (
            <button key={s.id} aria-pressed={sample === s.id} onClick={() => (sfx.click(), setSample(s.id))}>{s.name}</button>
          ))}
        </div>
        <h2>2. Jalankan uji</h2>
        <p className="hint">🎫 Sisa jatah uji: <b>{left}</b> dari {c.budget}</p>
        {c.tests.map((x) => (
          <button key={x.id} className="reagent" disabled={left <= 0 || ran(sample, x.id) || solved} onClick={() => run(x.id)}>
            <span aria-hidden>{x.icon}</span>
            <span><b>{x.name}</b>{x.note && <small>{x.note}</small>}{ran(sample, x.id) && <small>✅ sudah diuji</small>}</span>
          </button>
        ))}
        <button onClick={restart}>♻️ {t('Ulangi kasus')}</button>
      </aside>

      <section className="scene" aria-label="Rak tabung uji 3D">
        <StationCanvas camera={[0, 2.2, 5]} target={[0, 0.7, 0]} bg="#e5dbff">
          {c.samples.map((s, i) => {
            const d = lastShown(s.id)
            return <Tube key={s.id} x={(i - (c.samples.length - 1) / 2) * 1.1} base={s.color} result={d && c.results[s.id][d.test]} active={last?.sample === s.id} />
          })}
        </StationCanvas>
        <div className="toolbar">
          {c.samples.map((s) => <span key={s.id}>{s.name}</span>)}
        </div>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={say} />
        <h2>📓 {t('Buku catatan')}</h2>
        {done.length === 0 && <p className="hint">Belum ada hasil uji.</p>}
        {c.samples.filter((s) => done.some((d) => d.sample === s.id)).map((s) => (
          <div key={s.id} className="reaction">
            <h3>{s.name}</h3>
            <ul className="case-notes">
              {done.filter((d) => d.sample === s.id).map((d) => (
                <li key={d.test}><b>{testOf(d.test).icon} {testOf(d.test).name}:</b> {c.results[s.id][d.test].text}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>🔎 {t('Kesimpulan')}</h2>
        <p><b>{c.question}</b></p>
        <div className="options case-options">
          {c.options.map((o, i) => (
            <button
              key={o}
              disabled={done.length === 0 || solved}
              className={`option ${picked === i ? (solved ? 'right' : 'wrong') : ''}`}
              onClick={() => accuse(i)}
            >
              {o}
            </button>
          ))}
        </div>
        {done.length === 0 && <p className="hint">Kumpulkan bukti dulu sebelum menuduh.</p>}
        {solved && (
          <div className="reaction case-solved">
            <h3>{'⭐'.repeat(starsFor(c, done.length, wrong))}{'☆'.repeat(3 - starsFor(c, done.length, wrong))} Kasus ditutup!</h3>
            {c.explanation.map((p) => <p key={p}>{p}</p>)}
            {c.ce && <Equation ce={c.ce} />}
            <p><small>Bintang: 3 jika langsung benar dengan ≤ {c.par} uji. Kamu memakai {done.length} uji{wrong ? ` dan ${wrong}× salah tuduh` : ''}.</small></p>
            <p><a href={`/materi/${c.lesson}`}>📚 Pelajari materinya</a> · <a href="/detektif">🕵️ Kasus berikutnya</a></p>
            <ShareButton text={`Aku memecahkan kasus "${c.title}" di Detektif Kimia ChemLab 3D ${'⭐'.repeat(starsFor(c, done.length, wrong))}. Bisa kamu pecahkan?`} path={`/detektif/${c.id}`} />
          </div>
        )}
        <Confetti fire={solved ? c.id : null} />
      </aside>
    </div>
  )
}

export default function DetectivePage({ id }: { id?: string }) {
  const t = useT()
  const stations = useProgress((s) => s.stations)
  const c = CASES.find((x) => x.id === id)
  if (c) return <CaseFile key={c.id} c={c} />
  const solved = CASES.filter((x) => stations.includes(caseKey(x.id))).length
  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>🕵️ {t('Detektif Kimia')}</h1>
          <p>{t('Pecahkan misteri di sekitar kita dengan uji kimia. Pilih uji dengan cermat, karena jatahnya terbatas!')}</p>
        </div>
        <Mascot size={90} say={`Kamu sudah memecahkan ${solved} dari ${CASES.length} kasus. Ada misteri baru yang menunggu!`} />
      </div>
      <ol className="chapters">
        {CASES.map((x) => (
          <li key={x.id}>
            <a href={`/detektif/${x.id}`} className="chapter">
              <span className="chapter-emoji" aria-hidden>{x.emoji}</span>
              <span className="chapter-no">{'🔍'.repeat(x.level)} · {x.place}</span>
              <b>{x.title}</b>
              <small>{stations.includes(caseKey(x.id)) ? '✅ Terpecahkan' : `${x.samples.length} sampel · jatah ${x.budget} uji`}</small>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
