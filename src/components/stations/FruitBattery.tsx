import { useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useProgress } from '../../stores/progressStore'
import { sfx } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const METALS = [
  { id: 'Mg', name: 'Magnesium', e: -2.37, color: '#dee2e6' },
  { id: 'Zn', name: 'Seng (paku galvanis)', e: -0.76, color: '#a9b4bd' },
  { id: 'Fe', name: 'Besi', e: -0.44, color: '#6c757d' },
  { id: 'Cu', name: 'Tembaga (koin/kabel)', e: 0.34, color: '#d9480f' },
  { id: 'Ag', name: 'Perak', e: 0.8, color: '#f1f3f5' },
] as const
type Metal = (typeof METALS)[number]

const FRUITS = [
  { id: 'lemon', name: 'Lemon', color: '#ffd43b', scale: [0.55, 0.42, 0.42] as [number, number, number] },
  { id: 'kentang', name: 'Kentang', color: '#c08552', scale: [0.6, 0.38, 0.42] as [number, number, number] },
]

type Fruit = (typeof FRUITS)[number]

const LED_V = 1.8 // a red LED needs about 1.8 V
// shortcut: a fruit cell gives roughly 80% of E°sel and its internal resistance is ignored; enough to show the trend.
const EFFICIENCY = 0.8

function Cell({ x, fruit, a, b }: { x: number; fruit: Fruit; a: Metal; b: Metal }) {
  return (
    <group position={[x, 0.42, 0]}>
      <mesh scale={fruit.scale} castShadow>
        <sphereGeometry args={[1, 32, 24]} />
        <meshStandardMaterial color={fruit.color} roughness={0.7} />
      </mesh>
      {[[a, -0.18], [b, 0.18]].map(([m, dx]) => (
        <mesh key={dx as number} position={[dx as number, 0.42, 0]}>
          <boxGeometry args={[0.1, 0.5, 0.02]} />
          <meshStandardMaterial color={(m as Metal).color} metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  )
}

function Led({ volts }: { volts: number }) {
  const halo = useRef<THREE.Mesh>(null!)
  const light = useRef<THREE.PointLight>(null!)
  const on = volts >= LED_V
  useFrame(({ clock }) => {
    // brighter with more voltage above the LED's threshold
    const glow = on ? Math.min(2, (volts - LED_V) + 1) * (1 + Math.sin(clock.elapsedTime * 3) * 0.05) : 0
    halo.current.visible = on
    halo.current.scale.setScalar(0.3 + glow * 0.12)
    light.current.intensity = glow * 4
  })
  return (
    <group position={[0, 1.6, -0.3]}>
      <mesh>
        <sphereGeometry args={[0.16, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color={on ? '#ff3b3b' : '#a35d5d'} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial color="#ff4d4d" transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.25, 24]} />
        <meshBasicMaterial color={on ? '#ff3b3b' : '#a35d5d'} transparent opacity={0.9} />
      </mesh>
      {[-0.06, 0.06].map((x) => (
        <mesh key={x} position={[x, -0.55, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.6, 6]} />
          <meshStandardMaterial color="#adb5bd" metalness={1} />
        </mesh>
      ))}
      <pointLight ref={light} color="#ff4d4d" distance={4} />
    </group>
  )
}

export default function FruitBattery() {
  const [anode, setAnode] = useState<Metal>(METALS[1])
  const [cathode, setCathode] = useState<Metal>(METALS[3])
  const [count, setCount] = useState(1)
  const [fruit, setFruit] = useState<Fruit>(FRUITS[0])
  const addTo = useProgress((s) => s.addTo)

  const cellV = +((cathode.e - anode.e) * EFFICIENCY).toFixed(2)
  const volts = +(cellV * count).toFixed(2)
  const lit = volts >= LED_V

  useEffect(() => {
    if (!lit) return
    sfx.ding()
    addTo('stations', 'volta', 50)
  }, [lit, addTo])
  const pick = (id: string) => (sfx.click(), METALS.find((m) => m.id === id)!)

  const say = anode.id === cathode.id
    ? 'Dua logam yang sama tidak menghasilkan beda potensial. Pilih dua logam berbeda!'
    : volts < 0
      ? 'Tegangannya negatif: kutubnya tertukar! Logam yang lebih mudah teroksidasi harus jadi anode (−).'
      : lit
        ? `LED menyala dengan ${volts} V! Elektron mengalir dari ${anode.name.split(' ')[0].toLowerCase()} ke ${cathode.name.split(' ')[0].toLowerCase()} lewat kabel.`
        : `Baru ${volts} V, padahal LED merah butuh ±${LED_V} V. Tambah ${fruit.name.toLowerCase()} secara seri, atau pilih pasangan logam yang selisih E°-nya lebih besar.`

  const span = 1.3
  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>Rakit baterai</h2>
        <label className="field">Buah
          <select value={fruit.id} onChange={(e) => setFruit(FRUITS.find((f) => f.id === e.target.value)!)}>
            {FRUITS.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select>
        </label>
        <label className="field">Anode (−)
          <select value={anode.id} onChange={(e) => setAnode(pick(e.target.value))}>
            {METALS.map((m) => <option key={m.id} value={m.id}>{m.name} (E° {m.e} V)</option>)}
          </select>
        </label>
        <label className="field">Katode (+)
          <select value={cathode.id} onChange={(e) => setCathode(pick(e.target.value))}>
            {METALS.map((m) => <option key={m.id} value={m.id}>{m.name} (E° {m.e} V)</option>)}
          </select>
        </label>
        <h3>Jumlah sel (seri): {count}</h3>
        <div className="seg" role="group" aria-label="Jumlah sel">
          {[1, 2, 3, 4].map((n) => (
            <button key={n} aria-pressed={count === n} onClick={() => (sfx.click(), setCount(n))}>{n}</button>
          ))}
        </div>
      </aside>

      <section className="scene" aria-label="Baterai buah 3D">
        <StationCanvas camera={[0, 2.6, 6]} target={[0, 0.8, 0]} bg="#fff3bf">
          {Array.from({ length: count }, (_, i) => (
            <Cell key={i} x={(i - (count - 1) / 2) * span} fruit={fruit} a={anode} b={cathode} />
          ))}
          {/* wires: each copper plate to the next fruit's zinc plate, the ends up to the LED */}
          {Array.from({ length: count - 1 }, (_, i) => (
            <mesh key={i} position={[(i - (count - 1) / 2) * span + span / 2, 1.0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.015, 0.015, span - 0.36, 6]} />
              <meshStandardMaterial color="#e03131" />
            </mesh>
          ))}
          <Led volts={volts} />
        </StationCanvas>
        <div className="toolbar">
          <span>🔋 {volts} V</span>
          <span>{lit ? '💡 LED menyala' : '⚫ LED padam'}</span>
        </div>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={say} />
        <div className="reaction">
          <h3>Voltmeter: {volts} V</h3>
          <p>Satu sel: E°sel = {cathode.e} − ({anode.e}) = {(cathode.e - anode.e).toFixed(2)} V. Di dalam buah tegangannya sekitar {cellV} V, karena larutannya tidak dalam keadaan standar.</p>
          <p>{count} sel disusun seri, jadi tegangannya dijumlahkan: {count} × {cellV} = {volts} V.</p>
        </div>
        {anode.id !== cathode.id && (
          <div className="reaction">
            <h3>Reaksi di elektrode</h3>
            <p>Anode (oksidasi):</p>
            <Equation ce={`${anode.id} -> ${anode.id}^{${anode.id === 'Ag' ? '+' : '2+'}} + ${anode.id === 'Ag' ? 'e-' : '2e-'}`} />
            <p>Katode (reduksi): ion H⁺ dari asam sitrat dalam {fruit.name.toLowerCase()} menangkap elektron.</p>
            <Equation ce="2H+ + 2e- -> H2" />
          </div>
        )}
        <h2>Kenapa buah?</h2>
        <p>
          Buah dan kentang mengandung asam dan ion yang bertindak sebagai elektrolit. Buahnya sendiri tidak menyimpan listrik. Energinya
          berasal dari logam yang teroksidasi, sehingga lempeng seng lama-lama habis.
        </p>
      </aside>
    </div>
  )
}
