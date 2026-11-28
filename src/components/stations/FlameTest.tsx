import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useProgress } from '../../stores/progressStore'
import { sfx, useHum } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const SAMPLES = [
  { id: 'Li', salt: 'LiCl', name: 'Litium', color: '#ff2a55', label: 'merah krimson', use: 'Kembang api merah tua' },
  { id: 'Na', salt: 'NaCl', name: 'Natrium', color: '#ffb300', label: 'kuning terang', use: 'Lampu jalan kuning (lampu natrium)' },
  { id: 'K', salt: 'KCl', name: 'Kalium', color: '#c77dff', label: 'ungu muda (lila)', use: 'Biasanya dilihat lewat kaca kobalt biru agar kuning Na tidak menutupinya' },
  { id: 'Ca', salt: 'CaCl2', name: 'Kalsium', color: '#ff6a1a', label: 'jingga kemerahan (merah bata)', use: 'Kembang api jingga' },
  { id: 'Sr', salt: 'SrCl2', name: 'Stronsium', color: '#ff1a1a', label: 'merah tua', use: 'Suar darurat merah & kembang api' },
  { id: 'Ba', salt: 'BaCl2', name: 'Barium', color: '#9dff4a', label: 'hijau apel', use: 'Kembang api hijau' },
  { id: 'Cu', salt: 'CuCl2', name: 'Tembaga', color: '#14e3b0', label: 'hijau kebiruan', use: 'Kembang api biru-hijau' },
  { id: 'Mg', salt: 'pita Mg', name: 'Magnesium (dibakar)', color: '#ffffff', label: 'putih menyilaukan', use: 'Flare, kilat foto zaman dulu, kembang api putih' },
]
type Sample = (typeof SAMPLES)[number]

function Burner({ sample, testing }: { sample: Sample | null; testing: boolean }) {
  const outer = useRef<THREE.Mesh>(null!)
  const inner = useRef<THREE.Mesh>(null!)
  const light = useRef<THREE.PointLight>(null!)
  const wire = useRef<THREE.Group>(null!)
  const outerMat = useRef<THREE.MeshBasicMaterial>(null!)
  const target = useMemo(() => new THREE.Color(), [])

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const big = testing && sample ? (sample.id === 'Mg' ? 1.9 : 1.35) : 1
    target.set(testing && sample ? sample.color : '#6fa8ff')
    outerMat.current.color.lerp(target, Math.min(1, dt * 6))
    light.current.color.lerp(target, Math.min(1, dt * 6))
    light.current.intensity = (testing && sample?.id === 'Mg' ? 40 : testing ? 14 : 4) * (1 + Math.sin(t * 25) * 0.08)
    outer.current.scale.set(big, big * (1 + Math.sin(t * 17) * 0.07), big)
    inner.current.scale.set(1, 1 + Math.sin(t * 23) * 0.05, 1)
    // wire loop swings into the flame while testing
    const goal = testing ? 0 : -1.2
    wire.current.position.x += (goal - wire.current.position.x) * Math.min(1, dt * 5)
  })

  return (
    <group>
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.45, 0.5, 0.12, 32]} />
        <meshStandardMaterial color="#495057" />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 1.2, 20]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0.3, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 12]} />
        <meshStandardMaterial color="#e03131" />
      </mesh>
      <mesh ref={outer} position={[0, 1.75, 0]}>
        <coneGeometry args={[0.24, 1.0, 24, 1, true]} />
        <meshBasicMaterial ref={outerMat} transparent opacity={0.75} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={inner} position={[0, 1.55, 0]}>
        <coneGeometry args={[0.1, 0.45, 20, 1, true]} />
        <meshBasicMaterial color="#3d6bff" transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight ref={light} position={[0, 1.9, 0.3]} distance={7} />
      {/* nichrome wire loop on a glass rod */}
      <group ref={wire} position={[-1.2, 1.7, 0]}>
        <mesh position={[-0.8, 0.3, 0]} rotation={[0, 0, Math.PI / 2.6]}>
          <cylinderGeometry args={[0.035, 0.035, 1.6, 10]} />
          <meshPhysicalMaterial transmission={0.8} roughness={0.1} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.08, 0.015, 8, 20]} />
          <meshStandardMaterial color={testing ? '#ffb38a' : '#ced4da'} emissive={testing ? '#ff6b3d' : '#000'} emissiveIntensity={testing ? 1.5 : 0} />
        </mesh>
      </group>
    </group>
  )
}

function SaltDishes({ pick }: { pick: (s: Sample) => void }) {
  return (
    <group position={[0, 0, 1.4]}>
      {SAMPLES.map((s, i) => (
        <group key={s.id} position={[-2.8 + i * 0.8, 0, 0]} onClick={(e) => (e.stopPropagation(), pick(s))}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.3, 0.25, 0.12, 24]} />
            <meshStandardMaterial color="#f8f9fa" />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <sphereGeometry args={[0.18, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={s.id === 'Cu' ? '#5fb9a5' : s.id === 'Mg' ? '#c9ced6' : '#ffffff'} roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function FlameTest() {
  const [sample, setSample] = useState<Sample | null>(null)
  const [testing, setTesting] = useState(false)
  const addTo = useProgress((s) => s.addTo)
  const tested = useProgress((s) => s.flames)

  const timer = useRef(0)
  useHum('hiss')

  const test = (s: Sample) => {
    setSample(s)
    setTesting(true)
    sfx.whoosh()
    if (s.id === 'Mg') sfx.sizzle()
    addTo('flames', s.id, 15)
    window.clearTimeout(timer.current) // a new test restarts the 3.5 s burn
    timer.current = window.setTimeout(() => setTesting(false), 3500)
  }

  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>Garam logam</h2>
        <p className="hint">Celupkan kawat ke garam, lalu masukkan ke nyala api. Kamu juga bisa klik cawan di meja.</p>
        {SAMPLES.map((s) => (
          <button key={s.id} className="reagent" onClick={() => test(s)}>
            <span className="reagent-dot" style={{ background: s.color }} />
            <span>
              <b>{s.salt}</b>
              <small>{s.name} {tested.includes(s.id) && '✅'}</small>
            </span>
          </button>
        ))}
      </aside>

      <section className="scene" aria-label="Pembakar Bunsen 3D">
        <StationCanvas camera={[0, 2.4, 5.2]} target={[0, 1.2, 0]} bg="#2b2766">
          <Burner sample={sample} testing={testing} />
          <SaltDishes pick={test} />
        </StationCanvas>
        <div className="toolbar">
          <span>🌈 Diuji: {tested.length}/{SAMPLES.length}</span>
        </div>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot
          size={80}
          speak
          say={sample ? `Nyala ${sample.name}: ${sample.label}!` : 'Setiap logam punya warna nyala khas, seperti sidik jari. Coba semuanya!'}
        />
        {sample && (
          <div className="reaction">
            <h3>{sample.name}</h3>
            <p>Warna nyala: <b>{sample.label}</b> <span className="swatch" style={{ background: sample.color }} /></p>
            <p>Dipakai untuk: {sample.use}</p>
            {sample.id === 'Mg' && <Equation ce="2Mg(s) + O2(g) -> 2MgO(s)" />}
          </div>
        )}
        <h2>Kenapa berwarna?</h2>
        <p>
          Panas api membuat elektron <b>tereksitasi</b> ke kulit berenergi lebih tinggi. Saat kembali ke kulit asalnya, elektron
          melepas energi sebagai <b>cahaya</b> dengan panjang gelombang tertentu.
        </p>
        <p>
          Jarak antarkulit tiap unsur berbeda, sehingga warnanya pun khas. Ini sesuai model atom Bohr, dan karena itulah
          kembang api bisa berwarna-warni.
        </p>
      </aside>
    </div>
  )
}
