import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useProgress } from '../../stores/progressStore'
import { sfx } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const STAGES = [
  { action: '', coin: '#9c5a3c', title: 'Koin tembaga kusam', ce: '', text: 'Koin tembaga terlapis oksida, sehingga warnanya kusam.' },
  { action: '🧽 Rendam di cuka + garam', coin: '#d9774a', title: 'Koin tembaga mengilap',
    ce: 'CuO(s) + 2CH3COOH(aq) -> Cu(CH3COO)2(aq) + H2O(l)',
    text: 'Asam asetat melarutkan lapisan oksida tembaga, sehingga koin kembali berkilau jingga.' },
  { action: '🧪 Celup ke serbuk Zn + NaOH panas', coin: '#dfe3e8', title: 'Koin jadi "perak"',
    ce: 'Zn(s) + 2NaOH(aq) + 2H2O(l) -> Na2[Zn(OH)4](aq) + H2(g)',
    text: 'Seng larut sebagai ion zinkat, lalu mengendap tipis di permukaan tembaga. Koin berlapis seng, bukan perak sungguhan!' },
  { action: '🔥 Panaskan di atas api', coin: '#f2c14e', title: 'Koin jadi "emas"!',
    ce: 'Cu(s) + Zn(s) ->[\\Delta] CuZn (kuningan)',
    text: 'Panas membuat atom seng berdifusi ke dalam tembaga dan membentuk paduan kuningan (±60% Cu, 40% Zn) yang berwarna keemasan.' },
  { action: '⚖️ Uji massa jenis', coin: '#f2c14e', title: 'Emas asli atau bukan?', ce: '',
    text: 'Massa 5,0 g, volume 0,59 cm³, jadi ρ = m/V ≈ 8,5 g/cm³. Emas asli punya ρ = 19,3 g/cm³. Jadi ini kuningan, bukan emas! Para alkemis zaman dulu tertipu cara serupa.' },
]

function Coin({ color, heating, dipping }: { color: string; heating: boolean; dipping: boolean }) {
  const coin = useRef<THREE.Group>(null!)
  const mat = useRef<THREE.MeshStandardMaterial>(null!)
  const target = useMemo(() => new THREE.Color(), [])
  target.set(color)
  useFrame(({ clock }, dt) => {
    mat.current.color.lerp(target, Math.min(1, dt * 1.5))
    coin.current.rotation.y = clock.elapsedTime * 0.8
    const y = dipping ? 0.6 : heating ? 1.9 : 1.4
    coin.current.position.y += (y - coin.current.position.y) * Math.min(1, dt * 3)
  })
  return (
    <group ref={coin} position={[0, 1.4, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.1, 48]} />
        <meshStandardMaterial ref={mat} metalness={1} roughness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.03, 8, 48]} />
        <meshStandardMaterial color="#000" transparent opacity={0.15} />
      </mesh>
    </group>
  )
}

export default function CoinStation() {
  const [stage, setStage] = useState(0)
  const [busy, setBusy] = useState(false)
  const addTo = useProgress((s) => s.addTo)
  const s = STAGES[stage]
  const next = () => {
    setBusy(true)
    sfx.pour()
    window.setTimeout(() => {
      setBusy(false)
      if (stage + 1 === STAGES.length - 1) sfx.sparkle()
      else sfx.ding()
      setStage((x) => x + 1)
      if (stage + 1 === STAGES.length - 1) addTo('stations', 'koin', 50)
    }, 1800)
  }
  const nextStage = STAGES[stage + 1]
  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>Alkimia koin</h2>
        <p className="hint">Mitos lama: alkemis bisa mengubah logam biasa menjadi emas. Mari buktikan dengan kimia!</p>
        <ol className="steps">
          {STAGES.slice(1).map((st, i) => (
            <li key={st.action} className={i + 1 < stage ? 'done' : i + 1 === stage ? 'now' : ''}>{st.action}</li>
          ))}
        </ol>
        {nextStage && (
          <button className="btn-orange" disabled={busy} onClick={next}>{busy ? 'Sedang diproses…' : nextStage.action}</button>
        )}
        <button onClick={() => setStage(0)}>♻️ Ulangi dengan koin baru</button>
      </aside>
      <section className="scene" aria-label="Koin 3D">
        <StationCanvas camera={[0, 2.2, 4.5]} target={[0, 1.2, 0]} bg="#fff3bf">
          <Coin color={s.coin} heating={busy && stage === 2} dipping={busy && stage === 1} />
          {busy && stage === 1 && (
            <mesh position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.95, 0.9, 1, 32, 1, true]} />
              <meshPhysicalMaterial color="#e7f5ff" transmission={0.8} transparent opacity={0.5} side={THREE.DoubleSide} />
            </mesh>
          )}
          {busy && stage === 2 && (
            <mesh position={[0, 1.0, 0]}>
              <coneGeometry args={[0.3, 1.1, 20, 1, true]} />
              <meshBasicMaterial color="#ff8c2a" transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
          )}
        </StationCanvas>
      </section>
      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={stage === STAGES.length - 1 ? 'Ternyata bukan emas! Tapi kimianya nyata dan seru, kan?' : s.title} />
        <div className="reaction">
          <h3>{s.title}</h3>
          {s.ce && <Equation ce={s.ce} />}
          <p>{s.text}</p>
        </div>
        <h2>Fakta emas asli</h2>
        <p>Emas (Au, Aurum) adalah logam mulia: tidak berkarat dan tidak larut dalam asam biasa. Emas hanya larut dalam <b>air raja</b> (campuran HNO₃ dan HCl pekat 1 : 3).</p>
        <p>Emas 24 karat berarti emas murni. Emas 18 karat berisi 75% emas, sisanya tembaga atau perak agar lebih keras.</p>
      </aside>
    </div>
  )
}
