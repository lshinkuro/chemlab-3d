import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useProgress } from '../../stores/progressStore'
import { sfx } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

// Steps of a water treatment plant (PDAM), in order. Readings are typical values after each step.
const STEPS = [
  { id: 'tawas', button: '🧂 Tambah tawas (koagulasi)', title: 'Koagulasi', ntu: 120, ph: 6.4, germs: 'banyak', color: '#a58a5c',
    ce: 'Al^3+ + 3H2O -> Al(OH)3 + 3H+',
    text: 'Tawas, Al₂(SO₄)₃, terhidrolisis membentuk Al(OH)₃ berupa koloid. Koloid ini menetralkan muatan partikel lumpur sehingga partikel saling menempel menjadi gumpalan (flok). Air jadi sedikit asam karena H⁺.' },
  { id: 'endap', button: '⏳ Diamkan (pengendapan)', title: 'Sedimentasi', ntu: 25, ph: 6.4, germs: 'banyak', color: '#c9b48a',
    text: 'Flok lebih berat daripada air, sehingga turun ke dasar bak dan membawa sebagian besar lumpur dan kuman.' },
  { id: 'saring', button: '🪨 Alirkan ke saringan', title: 'Filtrasi', ntu: 2, ph: 6.5, germs: 'sedikit', color: '#d8e9f0',
    text: 'Air melewati lapisan pasir, kerikil, dan arang aktif. Pasir menahan sisa partikel, sedangkan arang aktif mengadsorpsi bau, warna, dan zat organik.' },
  { id: 'kapur', button: '🥛 Tambah kapur (netralisasi)', title: 'Netralisasi', ntu: 2, ph: 7.2, germs: 'sedikit', color: '#d8eef7',
    ce: 'Ca(OH)2 + 2H+ -> Ca^2+ + 2H2O',
    text: 'Kapur (Ca(OH)₂) menetralkan asam dari tawas agar pH kembali sekitar 7 dan pipa tidak berkarat.' },
  { id: 'kaporit', button: '🫧 Tambah kaporit (desinfeksi)', title: 'Desinfeksi', ntu: 1, ph: 7.3, germs: 'mati', color: '#c5f0ff',
    ce: 'Ca(OCl)2 + 2H2O -> Ca(OH)2 + 2HOCl',
    text: 'Kaporit menghasilkan asam hipoklorit (HOCl), oksidator yang membunuh bakteri. Sisa klor yang sedikit menjaga air tetap aman di dalam pipa sampai ke rumah.' },
] as const

const RAW = { ntu: 300, ph: 7.0, germs: 'banyak', color: '#7a5c3a' }

function Flocs({ step }: { step: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const seeds = useMemo(() => Array.from({ length: 70 }, () => [Math.random(), Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const sink = useRef(0)
  useFrame(({ clock }, dt) => {
    mesh.current.visible = step >= 1
    if (step < 1) return
    sink.current = step >= 2 ? Math.min(1, sink.current + dt * 0.5) : 0 // restart floats them again
    seeds.forEach(([a, b, c], i) => {
      const float = 0.3 + b * 1.2 + Math.sin(clock.elapsedTime * (0.5 + c) + a * 9) * 0.05
      dummy.position.set((a - 0.5) * 1.8, THREE.MathUtils.lerp(float, 0.08 + c * 0.06, sink.current), (c - 0.5) * 1)
      dummy.scale.setScalar(0.04 + c * 0.05)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 70]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#5c4326" roughness={1} />
    </instancedMesh>
  )
}

// Plain see-through glass: transmission glass would hide the transparent water inside it.
function Tank({ x, w, color, level = 1.6 }: { x: number; w: number; color: string; level?: number }) {
  const mat = useRef<THREE.MeshStandardMaterial>(null!)
  const target = useMemo(() => new THREE.Color(), [])
  useFrame((_, dt) => {
    target.set(color)
    mat.current.color.lerp(target, Math.min(1, dt * 2))
  })
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[w, 2, 1.2]} />
        <meshStandardMaterial color="#e7f5ff" roughness={0.05} transparent opacity={0.2} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, level / 2 + 0.02, 0]}>
        <boxGeometry args={[w - 0.08, level, 1.12]} />
        <meshStandardMaterial ref={mat} transparent opacity={0.85} roughness={0.2} />
      </mesh>
    </group>
  )
}

function Plant({ step }: { step: number }) {
  const s = STEPS[step - 1] ?? RAW
  const filtered = step >= 3
  return (
    <group>
      {/* settling tank holds the raw water until it is pumped to the filter */}
      <group position={[-2, 0, 0]}>
        <Tank x={0} w={2} color={filtered ? STEPS[1].color : s.color} level={filtered ? 0.25 : 1.6} />
        <Flocs step={step} />
      </group>
      {/* sand filter: gravel, sand, activated charcoal (bottom to top) */}
      <group position={[0.6, 0, 0]}>
        {[['#868e96', 0.35], ['#e9d8a6', 0.45], ['#212529', 0.3]].map(([c, h], i, all) => {
          const y = all.slice(0, i).reduce((a, [, hh]) => a + (hh as number), 0)
          return (
            <mesh key={i} position={[0, y + (h as number) / 2, 0]}>
              <cylinderGeometry args={[0.55, 0.55, h as number, 32]} />
              <meshStandardMaterial color={c as string} roughness={1} />
            </mesh>
          )
        })}
        <mesh position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 2.2, 32, 1, true]} />
          <meshStandardMaterial color="#e7f5ff" roughness={0.05} transparent opacity={0.2} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {/* clean water reservoir */}
      <Tank x={2.6} w={1.6} color={filtered ? s.color : '#e7f5ff'} level={filtered ? 1.4 : 0.02} />
      {[-0.7, 1.55].map((x) => (
        <mesh key={x} position={[x, 1.9, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, 0.8, 12]} />
          <meshStandardMaterial color="#adb5bd" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

export default function WaterStation() {
  const [step, setStep] = useState(0)
  const addTo = useProgress((s) => s.addTo)
  const cur = STEPS[step - 1] ?? RAW
  const next = STEPS[step]

  const go = () => {
    const n = step + 1
    setStep(n)
    if (STEPS[n - 1].id === 'saring') sfx.pour()
    else if (STEPS[n - 1].id === 'kaporit') sfx.bubbles()
    else sfx.fizz()
    if (n < STEPS.length) return
    sfx.sparkle()
    addTo('stations', 'air', 50)
  }

  const say = !step
    ? 'Air sungai ini keruh dan penuh kuman. Ayo jernihkan seperti di PDAM, langkah demi langkah!'
    : step === STEPS.length
      ? 'Air sudah jernih, pH netral, dan kumannya mati. Inilah air yang mengalir ke keran di rumahmu!'
      : `${STEPS[step - 1].title} selesai. Langkah berikutnya: ${next.title.toLowerCase()}.`

  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>Tahap penjernihan</h2>
        <p className="hint">Ikuti urutannya seperti di instalasi pengolahan air.</p>
        {STEPS.map((s, i) => (
          <button key={s.id} className={i === step ? 'btn-orange glow' : ''} disabled={i !== step} onClick={go}>
            {s.button} {i < step && '✅'}
          </button>
        ))}
        <button onClick={() => setStep(0)}>♻️ Ulangi dengan air keruh</button>
      </aside>

      <section className="scene" aria-label="Instalasi penjernihan air 3D">
        <StationCanvas camera={[0.3, 3.6, 10]} target={[0.3, 0.9, 0]} bg="#d0ebff">
          <Plant step={step} />
        </StationCanvas>
        <div className="toolbar">
          <span>🌫️ {cur.ntu} NTU</span>
          <span>pH {cur.ph.toFixed(1)}</span>
          <span>🦠 {cur.germs}</span>
        </div>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={say} />
        <h2>Kualitas air</h2>
        <dl>
          <dt>Kekeruhan</dt>
          <dd>{cur.ntu} NTU {cur.ntu <= 5 ? '(layak, batas air minum 5 NTU)' : '(keruh)'}</dd>
          <dt>pH</dt>
          <dd>{cur.ph.toFixed(1)} {cur.ph >= 6.5 && cur.ph <= 8.5 ? '(sesuai standar 6,5–8,5)' : '(belum sesuai)'}</dd>
          <dt>Kuman</dt>
          <dd>{cur.germs}</dd>
        </dl>
        {STEPS.slice(0, step).reverse().map((s) => (
          <div key={s.id} className="reaction">
            <h3>{s.title}</h3>
            {'ce' in s && <Equation ce={s.ce} />}
            <p>{s.text}</p>
          </div>
        ))}
        {step === STEPS.length && (
          <p className="hint">Tetap rebus air keran sebelum diminum: pipa yang bocor bisa kemasukan kuman lagi.</p>
        )}
      </aside>
    </div>
  )
}
