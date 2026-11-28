import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useProgress } from '../../stores/progressStore'
import { sfx, useHum } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const TUBE_H = 2.6
const MAX_ML = 20 // H2 tube capacity

function Tube({ x, gasMl, label, color }: { x: number; gasMl: number; label: string; color: string }) {
  const gas = (gasMl / MAX_ML) * (TUBE_H - 0.2)
  return (
    <group position={[x, 0.6, 0]}>
      <mesh position={[0, TUBE_H / 2, 0]}>
        <cylinderGeometry args={[0.22, 0.22, TUBE_H, 24, 1, true]} />
        <meshPhysicalMaterial transmission={1} roughness={0.05} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* water fills what the gas has not pushed down */}
      <mesh position={[0, (TUBE_H - gas) / 2, 0]}>
        <cylinderGeometry args={[0.2, 0.2, Math.max(0.01, TUBE_H - gas), 24]} />
        <meshStandardMaterial color="#a5d8ff" transparent opacity={0.7} />
      </mesh>
      {gas > 0.01 && (
        <mesh position={[0, TUBE_H - gas / 2, 0]}>
          <cylinderGeometry args={[0.2, 0.2, gas, 24]} />
          <meshStandardMaterial color={color} transparent opacity={0.25} />
        </mesh>
      )}
      {/* stopcock + electrode */}
      <mesh position={[0, TUBE_H + 0.1, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.25, 12]} />
        <meshStandardMaterial color="#495057" />
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.08, 0.5, 0.02]} />
        <meshStandardMaterial color="#ced4da" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.05]} />
        <meshBasicMaterial color={label === '−' ? '#4dabf7' : '#ff6b6b'} />
      </mesh>
    </group>
  )
}

function Bubbles({ on }: { on: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const seeds = useMemo(() => Array.from({ length: 30 }, (_, i) => [i % 3 === 2 ? 1 : -1, Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    mesh.current.visible = on
    if (!on) return
    seeds.forEach(([side, a, s], i) => {
      const t = (clock.elapsedTime * (0.6 + s) + a) % 1
      dummy.position.set(side * 0.9 + (a - 0.5) * 0.2, 0.9 + t * 1.6, (s - 0.5) * 0.2)
      dummy.scale.setScalar(0.03 + s * 0.02)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 30]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#fff" />
    </instancedMesh>
  )
}

function Apparatus({ on, h2 }: { on: boolean; h2: number }) {
  return (
    <group>
      <Tube x={-0.9} gasMl={h2} label="−" color="#ffffff" />
      <Tube x={0.9} gasMl={h2 / 2} label="+" color="#ffe3e3" />
      {/* centre reservoir */}
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.3, 0.2, 0.8, 24, 1, true]} />
        <meshPhysicalMaterial transmission={1} roughness={0.05} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[2.1, 0.18, 0.4]} />
        <meshPhysicalMaterial color="#a5d8ff" transmission={0.6} transparent opacity={0.6} />
      </mesh>
      {/* battery */}
      <group position={[2.6, 0.3, 0.4]}>
        <mesh>
          <boxGeometry args={[0.9, 0.6, 0.5]} />
          <meshStandardMaterial color="#212529" />
        </mesh>
        <mesh position={[0, 0.31, 0]}>
          <boxGeometry args={[0.92, 0.02, 0.52]} />
          <meshStandardMaterial color={on ? '#51cf66' : '#fab005'} emissive={on ? '#51cf66' : '#000'} emissiveIntensity={on ? 1 : 0} />
        </mesh>
      </group>
      <Bubbles on={on && h2 < MAX_ML} />
    </group>
  )
}

export default function ElectrolysisStation() {
  const [on, setOn] = useState(false)
  const [h2, setH2] = useState(0)
  const [tested, setTested] = useState<{ h2?: boolean; o2?: boolean }>({})
  const addTo = useProgress((s) => s.addTo)
  useHum('buzz', on)

  useEffect(() => {
    if (!on) return
    const t = window.setInterval(() => setH2((v) => Math.min(MAX_ML, v + 0.5)), 150)
    return () => window.clearInterval(t)
  }, [on])
  useEffect(() => {
    if (tested.h2 && tested.o2) addTo('stations', 'elektrolisis', 50)
  }, [tested, addTo])

  const enough = h2 >= 8
  const say = tested.h2 && tested.o2
    ? 'Terbukti: H₂ meletup, O₂ menyalakan bara. Perbandingan volumenya 2 : 1!'
    : enough
      ? 'Gasnya sudah cukup. Sekarang uji kedua gas!'
      : on
        ? 'Perhatikan: gas di kutub negatif (katode) dua kali lebih banyak.'
        : 'Air ditambah sedikit Na₂SO₄ supaya bisa menghantar listrik. Nyalakan arusnya!'

  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>Alat Hofmann</h2>
        <button className="btn-orange" onClick={() => (sfx.click(), setOn(!on))}>{on ? '⏸ Matikan arus' : '⚡ Nyalakan arus'}</button>
        <button disabled={!enough} onClick={() => (sfx.pop(), setTested({ ...tested, h2: true }))}>🕯️ Uji gas katode dengan nyala lilin</button>
        <button disabled={!enough} onClick={() => (sfx.whoosh(), setTested({ ...tested, o2: true }))}>🔥 Uji gas anode dengan bara api</button>
        <button onClick={() => (setOn(false), setH2(0), setTested({}))}>♻️ Ulangi</button>
        <dl>
          <dt>Gas H₂ (katode −)</dt>
          <dd>{h2.toFixed(1)} mL</dd>
          <dt>Gas O₂ (anode +)</dt>
          <dd>{(h2 / 2).toFixed(1)} mL</dd>
        </dl>
      </aside>
      <section className="scene" aria-label="Elektrolisis air 3D">
        <StationCanvas camera={[0.8, 2.2, 6]} target={[0.4, 1.5, 0]} bg="#d0ebff">
          <Apparatus on={on} h2={h2} />
        </StationCanvas>
      </section>
      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={say} />
        {tested.h2 && <p className="observe">🕯️ <b>"Pop!"</b> Gas katode meletup kecil, berarti itu <b>hidrogen</b>.</p>}
        {tested.o2 && <p className="observe">🔥 Bara menyala terang, berarti itu <b>oksigen</b>.</p>}
        <h2>Reaksi elektrolisis</h2>
        <div className="reaction">
          <p>Katode (−), reduksi:</p>
          <Equation ce="4H2O(l) + 4e- -> 2H2(g) + 4OH-(aq)" />
          <p>Anode (+), oksidasi:</p>
          <Equation ce="2H2O(l) -> O2(g) + 4H+(aq) + 4e-" />
          <p>Total:</p>
          <Equation ce="2H2O(l) -> 2H2(g) + O2(g)" />
        </div>
        <p>Koefisien 2 : 1 berarti volume H₂ dua kali volume O₂ (hukum Gay-Lussac). Elektrolisis air dipakai untuk membuat "hidrogen hijau" sebagai bahan bakar bersih.</p>
      </aside>
    </div>
  )
}
