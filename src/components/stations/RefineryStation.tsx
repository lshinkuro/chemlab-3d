import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useProgress } from '../../stores/progressStore'
import { sfx, useHum } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

// Top of the column to the bottom. `boil` is where the fraction starts to come off; `share` is its rough yield.
const FRACTIONS = [
  { id: 'gas', name: 'Gas (LPG)', carbon: 'C1–C4', boil: 30, share: 4, color: '#d0ebff', use: 'Elpiji untuk kompor dan bahan baku plastik.' },
  { id: 'bensin', name: 'Bensin', carbon: 'C5–C10', boil: 70, share: 18, color: '#ffe066', use: 'Bahan bakar sepeda motor dan mobil.' },
  { id: 'nafta', name: 'Nafta', carbon: 'C8–C12', boil: 120, share: 12, color: '#ffd43b', use: 'Bahan baku industri petrokimia: plastik, serat, pelarut.' },
  { id: 'kerosin', name: 'Kerosin', carbon: 'C11–C16', boil: 180, share: 14, color: '#fab005', use: 'Minyak tanah dan avtur (bahan bakar pesawat jet).' },
  { id: 'solar', name: 'Solar', carbon: 'C15–C20', boil: 250, share: 22, color: '#f08c00', use: 'Bahan bakar mesin diesel: truk, bus, kapal, generator.' },
  { id: 'oli', name: 'Oli & lilin', carbon: 'C20–C35', boil: 340, share: 12, color: '#a0522d', use: 'Pelumas mesin, lilin parafin, semir.' },
  { id: 'aspal', name: 'Residu (aspal)', carbon: '> C35', boil: 390, share: 18, color: '#343a40', use: 'Tidak menguap, keluar dari dasar menara. Dipakai untuk aspal jalan dan atap.' },
] as const
type Fraction = (typeof FRACTIONS)[number]

const ROOM_T = 25 // heating always starts from room temperature (restart resets it)
const MAX_T = 400
const COL_H = 5
const trayY = (i: number) => COL_H - 0.5 - i * ((COL_H - 0.9) / (FRACTIONS.length - 1))

function Vapour({ on, temp }: { on: boolean; temp: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const seeds = useMemo(() => Array.from({ length: 60 }, () => [Math.random(), Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    mesh.current.visible = on
    if (!on) return
    // Each puff rises to the tray of one fraction that is already boiling at this temperature.
    const boiling = FRACTIONS.flatMap((f, i) => (f.id !== 'aspal' && temp >= f.boil ? [i] : []))
    seeds.forEach(([a, s, r], i) => {
      const top = boiling.length ? trayY(boiling[Math.floor(s * boiling.length)]) : 0.6
      const t = (clock.elapsedTime * (0.25 + s * 0.3) + a) % 1
      dummy.position.set(Math.cos(a * 40) * 0.35 * r, 0.4 + t * (top - 0.4), Math.sin(a * 40) * 0.35 * r)
      dummy.scale.setScalar((0.05 + s * 0.05) * (1 - t * 0.6))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 60]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#ffe8cc" transparent opacity={0.7} />
    </instancedMesh>
  )
}

function Refinery({ temp, heating, levels, picked }: { temp: number; heating: boolean; levels: Record<string, number>; picked: string | null }) {
  const fire = useRef<THREE.PointLight>(null!)
  const flame = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => {
    const f = heating ? 1 + Math.sin(clock.elapsedTime * 14) * 0.15 : 0
    fire.current.intensity = f * 10
    flame.current.scale.set(1, Math.max(0.01, f), 1)
  })
  const hot = temp / MAX_T
  return (
    <group position={[-0.6, 0, 0]}>
      {/* furnace that heats the crude oil */}
      <group position={[-2.3, 0, 0]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <boxGeometry args={[1.1, 1.2, 1]} />
          <meshStandardMaterial color="#868e96" metalness={0.5} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.6, 0.51]}>
          <planeGeometry args={[0.6, 0.5]} />
          <meshStandardMaterial color="#212529" emissive="#ff6b00" emissiveIntensity={hot * 2} />
        </mesh>
        <mesh ref={flame} position={[0, 0.45, 0.4]}>
          <coneGeometry args={[0.15, 0.4, 16]} />
          <meshBasicMaterial color="#ff922b" transparent opacity={0.85} />
        </mesh>
        <pointLight ref={fire} position={[0, 0.6, 1]} color="#ff7b22" distance={5} />
        {/* crude oil feed pipe into the column */}
        <mesh position={[1.15, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 1.2, 12]} />
          <meshStandardMaterial color="#495057" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      {/* fractionating column, cut open at the front so the trays show */}
      <mesh position={[0, COL_H / 2, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, COL_H, 40, 1, true, Math.PI * 0.25, Math.PI * 1.5]} />
        <meshStandardMaterial color="#ced4da" metalness={0.6} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, COL_H, 0]}>
        <sphereGeometry args={[0.6, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#ced4da" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* temperature gradient: hot at the bottom, cool at the top */}
      <mesh position={[0, COL_H / 2, -0.05]}>
        <cylinderGeometry args={[0.56, 0.56, COL_H - 0.1, 24]} />
        <meshStandardMaterial color="#fff4e6" emissive="#ff6b00" emissiveIntensity={hot * 0.25} transparent opacity={0.35} />
      </mesh>
      {FRACTIONS.map((f, i) => {
        const y = f.id === 'aspal' ? 0.15 : trayY(i)
        const level = levels[f.id] ?? 0
        return (
          <group key={f.id}>
            <mesh position={[0, y, 0]}>
              <cylinderGeometry args={[0.58, 0.58, 0.04, 32]} />
              <meshStandardMaterial color={picked === f.id ? '#ff6b6b' : '#868e96'} metalness={0.7} />
            </mesh>
            {/* draw-off pipe and storage tank */}
            <mesh position={[1.1, y, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.05, 0.05, 1, 10]} />
              <meshStandardMaterial color="#495057" metalness={0.7} />
            </mesh>
            <group position={[1.85, y - 0.2, 0]}>
              <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.25, 0.25, 0.42, 24, 1, true]} />
                <meshPhysicalMaterial transmission={0.9} roughness={0.1} transparent opacity={0.35} side={THREE.DoubleSide} />
              </mesh>
              {level > 0.01 && (
                <mesh position={[0, (0.4 * level) / 2, 0]}>
                  <cylinderGeometry args={[0.23, 0.23, 0.4 * level, 24]} />
                  <meshStandardMaterial color={f.color} transparent={f.id === 'gas'} opacity={f.id === 'gas' ? 0.5 : 1} roughness={0.3} />
                </mesh>
              )}
            </group>
          </group>
        )
      })}
      <Vapour on={heating || temp > 30} temp={temp} />
    </group>
  )
}

export default function RefineryStation() {
  const [temp, setTemp] = useState(ROOM_T)
  const [lit, setLit] = useState(false)
  const [cracked, setCracked] = useState(false)
  const [picked, setPicked] = useState<Fraction | null>(null)
  const addTo = useProgress((s) => s.addTo)
  const done = temp >= MAX_T
  const heating = lit && !done // the burner goes out by itself at 400 °C
  useHum('hiss', heating)

  useEffect(() => {
    if (!heating) return
    // temperature follows the clock (±68 °C/s), so slow devices that skip timer ticks still heat at the same pace
    const start = performance.now()
    const t = window.setInterval(() => setTemp(Math.min(MAX_T, Math.round(ROOM_T + ((performance.now() - start) / 1000) * 68))), 100)
    return () => window.clearInterval(t)
  }, [heating])

  // A fraction fills up as the oil gets hotter than its boiling range.
  const levels = useMemo(() => {
    const max = Math.max(...FRACTIONS.map((f) => f.share))
    const out: Record<string, number> = {}
    FRACTIONS.forEach((f, i) => {
      const next = FRACTIONS[i + 1]?.boil ?? MAX_T
      const progress = f.id === 'aspal' ? (done ? 1 : 0) : Math.min(1, Math.max(0, (temp - f.boil) / Math.max(20, next - f.boil)))
      out[f.id] = (progress * f.share) / max
    })
    if (cracked) {
      out.solar *= 0.4
      out.bensin = Math.min(1, out.bensin + 0.5)
      out.gas = Math.min(1, out.gas + 0.2)
    }
    return out
  }, [temp, done, cracked])

  const collected = FRACTIONS.filter((f) => levels[f.id] > 0.01)

  const heat = () => {
    sfx.whoosh()
    setLit(true)
  }
  const crack = () => {
    setCracked(true)
    sfx.sizzle()
    sfx.sparkle()
    addTo('stations', 'minyak', 50)
  }
  const restart = () => {
    setTemp(ROOM_T)
    setLit(false)
    setCracked(false)
    setPicked(null)
  }

  const say = cracked
    ? 'Cracking berhasil! Rantai panjang solar dipotong menjadi bensin. Karena kebutuhan bensin jauh lebih besar, kilang modern selalu melakukan ini.'
    : done
      ? 'Distilasi selesai. Lihat tangki-tangkinya: fraksi ringan di atas, berat di bawah. Tapi bensinnya kurang banyak… coba cracking!'
      : heating
        ? 'Uap naik dan mendingin di dalam menara. Tiap fraksi mengembun di ketinggian yang suhunya sesuai titik didihnya.'
        : 'Minyak mentah adalah campuran ratusan hidrokarbon. Panaskan sampai ±400 °C dan pisahkan berdasarkan titik didihnya!'

  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>1. Distilasi bertingkat</h2>
        <p className="hint">Suhu tungku: <b>{temp} °C</b></p>
        <button className={`btn-orange ${temp === ROOM_T ? 'glow' : ''}`} disabled={heating || done} onClick={heat}>🔥 Panaskan minyak mentah</button>
        <h3>Fraksi (klik untuk info)</h3>
        {FRACTIONS.map((f) => (
          <button key={f.id} className="reagent" aria-pressed={picked?.id === f.id} onClick={() => (sfx.click(), setPicked(f))}>
            <span className="reagent-dot" style={{ background: f.color }} />
            <span><b>{f.name}</b><small>{f.carbon} · {f.id === 'aspal' ? 'tidak menguap' : `mulai ±${f.boil} °C`} {collected.includes(f) && '✅'}</small></span>
          </button>
        ))}
        <h2>2. Cracking</h2>
        <button className={done && !cracked ? 'btn-orange glow' : 'btn-orange'} disabled={!done || cracked} onClick={crack}>⚗️ Pecah solar jadi bensin</button>
        <button onClick={restart}>♻️ Ulangi</button>
      </aside>

      <section className="scene" aria-label="Kilang minyak 3D">
        <StationCanvas camera={[1.5, 3.4, 8.5]} target={[0, 2.4, 0]} bg="#c5f6fa">
          <Refinery temp={temp} heating={heating} levels={levels} picked={picked?.id ?? null} />
        </StationCanvas>
        <div className="toolbar">
          <span>🌡️ {temp} °C</span>
          <span>🛢️ {collected.length}/{FRACTIONS.length} fraksi</span>
        </div>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={say} />
        {picked && (
          <div className="reaction">
            <h3><span className="swatch" style={{ background: picked.color }} /> {picked.name}</h3>
            <p>Atom karbon: <b>{picked.carbon}</b>. {picked.id === 'aspal' ? 'Terlalu berat untuk menguap.' : `Titik didih mulai sekitar ${picked.boil} °C.`}</p>
            <p>Kegunaan: {picked.use}</p>
          </div>
        )}
        {cracked && (
          <div className="reaction">
            <h3>Cracking (perengkahan)</h3>
            <Equation ce="C16H34 -> C8H18 + C8H16" />
            <p>Dengan panas dan katalis, rantai panjang (solar) dipecah menjadi oktana untuk bensin dan oktena untuk plastik. Bensin berkualitas punya bilangan oktan tinggi, sehingga tidak "mengetuk" di mesin.</p>
          </div>
        )}
        <h2>Kenapa bisa terpisah?</h2>
        <p>
          Makin panjang rantai karbon, makin kuat gaya antarmolekulnya, sehingga titik didihnya makin tinggi. Menara makin dingin ke atas, jadi
          fraksi ringan (gas, bensin) naik sampai puncak, sedangkan fraksi berat mengembun di bawah.
        </p>
        <p className="hint">Minyak bumi terbentuk dari sisa plankton laut yang terkubur jutaan tahun. Indonesia punya kilang besar di Cilacap, Balikpapan, dan Dumai.</p>
      </aside>
    </div>
  )
}
