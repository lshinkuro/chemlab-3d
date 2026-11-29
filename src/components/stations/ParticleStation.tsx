import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { AB, applyCatalyst, count, createSim, DEAD, RADIUS, setSize, setTemp, step, type Mode, type Sim } from '../../engine/particles'
import { sfx } from '../../lib/sound'
import { useProgress } from '../../stores/progressStore'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const COLORS: Record<Mode, string[]> = {
  laju: ['#4dabf7', '#ff6b6b', '#9775fa'], // A, B, AB
  setimbang: ['#c2410c', '#c2410c', '#f1f3f5'], // NO₂, (unused), N₂O₄
}
const CENTER: [number, number, number] = [0, 2.2, 0]
const HISTORY = 60 // samples, one every 0.5 s

function Particles({ sim }: { sim: Sim }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const box = useRef<THREE.Group>(null!)
  const fill = useRef<THREE.MeshStandardMaterial>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const color = useMemo(() => new THREE.Color(), [])
  const brown = useMemo(() => new THREE.Color('#c2410c'), [])
  const clear = useMemo(() => new THREE.Color('#f8f9fa'), [])

  useFrame((_, dt) => {
    const s = sim
    step(s, Math.min(dt, 1 / 30))
    const palette = COLORS[s.mode]
    for (let i = 0; i < s.n; i++) {
      const k = s.kind[i]
      dummy.position.set(s.pos[i * 3], s.pos[i * 3 + 1], s.pos[i * 3 + 2])
      dummy.scale.setScalar(k === DEAD ? 0 : RADIUS * (k === AB ? 1.4 : 1))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
      if (k >= 0) mesh.current.setColorAt(i, color.set(palette[k]))
    }
    mesh.current.instanceMatrix.needsUpdate = true
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true
    box.current.scale.setScalar(s.size)
    // in the equilibrium box the gas itself looks browner the more NO₂ there is
    if (s.mode === 'setimbang') fill.current.color.copy(clear).lerp(brown, count(s).a / s.n)
    fill.current.opacity = s.mode === 'setimbang' ? 0.25 : 0.06
  })

  return (
    <group position={CENTER}>
      <group ref={box}>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(2, 2, 2)]} />
          <lineBasicMaterial color="#343a40" />
        </lineSegments>
        <mesh>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial ref={fill} color="#f8f9fa" transparent opacity={0.06} depthWrite={false} side={THREE.BackSide} />
        </mesh>
      </group>
      <instancedMesh key={sim.n} ref={mesh} args={[undefined, undefined, sim.n]}>
        <sphereGeometry args={[1, 14, 10]} />
        <meshStandardMaterial roughness={0.35} />
      </instancedMesh>
    </group>
  )
}

function Graph({ history, mode }: { history: { a: number; ab: number }[]; mode: Mode }) {
  const max = Math.max(1, ...history.map((h) => Math.max(h.a, h.ab)))
  const line = (key: 'a' | 'ab') => history.map((h, i) => `${(i / (HISTORY - 1)) * 260},${100 - (h[key] / max) * 92}`).join(' ')
  const [ca, , cab] = COLORS[mode]
  return (
    <figure className="sim-graph">
      <svg viewBox="0 0 260 104" role="img" aria-label="Grafik jumlah partikel terhadap waktu">
        <line x1="0" y1="100" x2="260" y2="100" stroke="currentColor" strokeOpacity="0.3" />
        <polyline points={line('a')} fill="none" stroke={ca} strokeWidth="3" />
        <polyline points={line('ab')} fill="none" stroke={mode === 'setimbang' ? '#868e96' : cab} strokeWidth="3" />
      </svg>
      <figcaption>
        <span><i className="legend-line" style={{ background: ca }} /> {mode === 'laju' ? 'A (pereaksi)' : 'NO₂'}</span>{' '}
        <span><i className="legend-line" style={{ background: mode === 'setimbang' ? '#868e96' : cab }} /> {mode === 'laju' ? 'AB (produk)' : 'N₂O₄'}</span>
        <small> · 30 detik terakhir</small>
      </figcaption>
    </figure>
  )
}

export default function ParticleStation() {
  const [mode, setMode] = useState<Mode>('laju')
  const [temp, setT] = useState(300)
  const [amount, setAmount] = useState(30)
  const [catalyst, setCatalyst] = useState(false)
  const [size, setBox] = useState(2)
  const [stats, setStats] = useState({ a: 0, b: 0, ab: 0, hits: 0, reacted: 0 })
  const [history, setHistory] = useState<{ a: number; ab: number }[]>([])
  const addTo = useProgress((s) => s.addTo)
  // A fresh box of particles when the experiment or the amount changes; temperature, catalyst and volume act on the running one.
  const [sim, setSim] = useState(() => createSim('laju', 30, 300))
  const restart = (m: Mode, n: number, t: number) => setSim(createSim(m, m === 'laju' ? n : n * 2, t))

  useEffect(() => {
    const t = window.setInterval(() => {
      const s = sim
      const c = count(s)
      setStats({ ...c, hits: s.hits * 2, reacted: s.reacted * 2 }) // per second
      s.hits = 0
      s.reacted = 0
      setHistory((h) => [...h, { a: c.a, ab: c.ab }].slice(-HISTORY))
    }, 500)
    return () => {
      window.clearInterval(t)
      setHistory([])
    }
  }, [sim])

  const tried = () => addTo('stations', 'partikel', 50)
  const changeTemp = (v: number) => {
    setT(v)
    setTemp(sim, v)
    tried()
  }
  const changeSize = (v: number) => {
    setBox(v)
    setSize(sim, v)
    tried()
  }
  const switchMode = (m: Mode) => {
    sfx.click()
    setMode(m)
    const t = m === 'laju' ? 300 : 320
    setT(t)
    setBox(2)
    setCatalyst(false)
    restart(m, amount, t)
  }

  const total = mode === 'laju' ? amount : amount * 2
  const no2 = stats.a / Math.max(1, total)
  const say = mode === 'laju'
    ? 'Setiap bola biru dan merah yang bertabrakan cukup keras, dengan arah yang tepat, bergabung menjadi molekul ungu. Coba naikkan suhunya, tambah partikelnya, atau pakai katalis!'
    : 'Ini gas NO₂ yang cokelat dan N₂O₄ yang tak berwarna. Panaskan, dinginkan, atau perkecil wadahnya, lalu lihat ke mana kesetimbangan bergeser.'

  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>Percobaan</h2>
        <div className="seg" role="group" aria-label="Jenis simulasi">
          <button aria-pressed={mode === 'laju'} onClick={() => switchMode('laju')}>⏱️ Laju reaksi</button>
          <button aria-pressed={mode === 'setimbang'} onClick={() => switchMode('setimbang')}>⚖️ Kesetimbangan</button>
        </div>
        <label className="field">
          🌡️ Suhu: {temp} K ({temp - 273} °C)
          <input type="range" min={mode === 'laju' ? 250 : 280} max={mode === 'laju' ? 500 : 420} step={5} value={temp} onChange={(e) => changeTemp(Number(e.target.value))} />
        </label>
        {mode === 'laju' ? (
          <>
            <h3>Konsentrasi (jumlah partikel)</h3>
            <div className="seg" role="group" aria-label="Jumlah partikel">
              {[15, 30, 45].map((n) => (
                <button key={n} aria-pressed={amount === n} onClick={() => (sfx.click(), setAmount(n), setCatalyst(false), restart(mode, n, temp), tried())}>{n} + {n}</button>
              ))}
            </div>
            <label className="check">
              <input type="checkbox" checked={catalyst} onChange={(e) => (setCatalyst(e.target.checked), applyCatalyst(sim, e.target.checked), tried())} /> ⚗️ Tambah katalis
            </label>
          </>
        ) : (
          <label className="field">
            📦 Volume wadah {size < 2 ? '(ditekan)' : ''}
            <input type="range" min={1.2} max={2.2} step={0.05} value={size} onChange={(e) => changeSize(Number(e.target.value))} />
          </label>
        )}
        <button onClick={() => (sfx.whoosh(), setBox(2), setCatalyst(false), restart(mode, amount, temp))}>♻️ Mulai ulang</button>
      </aside>

      <section className="scene" aria-label="Simulasi partikel 3D">
        <StationCanvas camera={[0, 2.6, 9.5]} target={[0, 2.1, 0]} bg="#dbe4ff">
          <Particles sim={sim} />
        </StationCanvas>
        <div className="toolbar">
          {mode === 'laju' ? (
            <>
              <span>💥 {stats.hits} tumbukan/s</span>
              <span>✨ {stats.reacted} efektif/s</span>
            </>
          ) : (
            <span>🟤 NO₂ {Math.round(no2 * 100)}%</span>
          )}
        </div>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={say} />
        {mode === 'laju' ? (
          <>
            <Equation ce="A + B -> AB" />
            <dl>
              <dt>Pereaksi A</dt><dd>{stats.a}</dd>
              <dt>Produk AB</dt><dd>{stats.ab}</dd>
              <dt>Tumbukan</dt><dd>{stats.hits}/s, efektif {stats.reacted}/s</dd>
            </dl>
          </>
        ) : (
          <>
            <Equation ce="2NO2(g) <=> N2O4(g)" />
            <p><small>ΔH = −57 kJ: ke kanan eksoterm.</small></p>
            <dl>
              <dt>NO₂ (cokelat)</dt><dd>{stats.a} molekul</dd>
              <dt>N₂O₄</dt><dd>{stats.ab} molekul</dd>
            </dl>
          </>
        )}
        <Graph history={history} mode={mode} />
        <h2>Apa yang terjadi?</h2>
        {mode === 'laju' ? (
          <p>
            Reaksi hanya terjadi pada <b>tumbukan efektif</b>: cukup keras (melewati energi aktivasi) dan arahnya tepat. Suhu tinggi membuat
            partikel lebih cepat, konsentrasi tinggi membuat tumbukan lebih sering, dan katalis menurunkan energi aktivasi.
          </p>
        ) : (
          <p>
            Pada kesetimbangan, NO₂ terus bergabung dan N₂O₄ terus terurai dengan laju yang sama. Dipanaskan, kesetimbangan bergeser ke arah
            endoterm (lebih banyak NO₂, makin cokelat). Wadah diperkecil (tekanan naik), kesetimbangan bergeser ke jumlah molekul yang lebih
            sedikit (N₂O₄).
          </p>
        )}
      </aside>
    </div>
  )
}
