import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useProgress } from '../../stores/progressStore'
import { sfx, useHum } from '../../lib/sound'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const CHARGE = [
  { id: 'ore', name: 'Bijih besi (hematit)', ce: 'Fe2O3', color: '#8b3a2b' },
  { id: 'coke', name: 'Kokas (karbon)', ce: 'C', color: '#212529' },
  { id: 'lime', name: 'Batu kapur', ce: 'CaCO3', color: '#e9ecef' },
] as const

const BLAST = [
  { ce: 'C(s) + O2(g) -> CO2(g)', text: 'Kokas terbakar oleh udara panas dan melepas kalor sampai ±2000 °C.' },
  { ce: 'CO2(g) + C(s) -> 2CO(g)', text: 'CO₂ bereaksi lagi dengan kokas membentuk gas CO, sang reduktor.' },
  { ce: 'Fe2O3(s) + 3CO(g) -> 2Fe(l) + 3CO2(g)', text: 'CO mereduksi bijih besi menjadi besi cair: biloks Fe turun dari +3 menjadi 0.' },
  { ce: 'CaCO3(s) -> CaO(s) + CO2(g)', text: 'Batu kapur terurai menjadi kapur tohor (CaO).' },
  { ce: 'CaO(s) + SiO2(s) -> CaSiO3(l)', text: 'CaO mengikat pasir pengotor (SiO₂) menjadi terak yang mengapung di atas besi cair.' },
]

type Alloy = { cr: boolean; ni: boolean; mn: boolean }

function classify(carbon: number, a: Alloy) {
  if (a.cr && a.ni && carbon < 0.15) return { name: 'Baja tahan karat (stainless steel 18/8)', use: 'Sendok, panci, alat bedah, wastafel', color: '#e9ecef', metal: 1, rough: 0.12 }
  if (carbon > 2.1) return { name: 'Besi tuang (kadar C terlalu tinggi)', use: 'Keras tapi rapuh: tutup gorong-gorong, wajan besi', color: '#495057', metal: 0.6, rough: 0.6 }
  if (carbon > 0.6) return { name: 'Baja karbon tinggi', use: 'Sangat keras: pisau, pegas, mata bor', color: '#868e96', metal: 0.85, rough: 0.35 }
  if (carbon > 0.3) return { name: `Baja karbon sedang${a.mn ? ' + mangan' : ''}`, use: 'Kuat & ulet: rel kereta, roda gigi, poros', color: '#909296', metal: 0.85, rough: 0.3 }
  return { name: 'Baja lunak (karbon rendah)', use: 'Mudah dibentuk: badan mobil, paku, jembatan, kerangka gedung', color: '#a5a9ad', metal: 0.9, rough: 0.28 }
}

function Furnace({ loaded, blastStep, product }: { loaded: string[]; blastStep: number; product: ReturnType<typeof classify> | null }) {
  const glow = useRef<THREE.MeshStandardMaterial>(null!)
  const flame = useRef<THREE.PointLight>(null!)
  const shape = useMemo(
    () => [[0.01, 0], [1.0, 0], [1.15, 0.6], [1.0, 2.4], [0.6, 3.6], [0.6, 3.9]].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  )
  const hot = blastStep > 0
  useFrame(({ clock }) => {
    const f = hot ? 1.5 + Math.sin(clock.elapsedTime * 8) * 0.3 : 0
    if (glow.current) glow.current.emissiveIntensity = f
    flame.current.intensity = hot ? 12 + Math.sin(clock.elapsedTime * 10) * 3 : 0
  })
  const layers = CHARGE.filter((c) => loaded.includes(c.id))
  return (
    <group position={[-1.6, 0, 0]}>
      <mesh castShadow>
        <latheGeometry args={[shape, 40, 0, Math.PI * 1.5]} />
        <meshStandardMaterial color="#b5523b" side={THREE.DoubleSide} roughness={0.9} />
      </mesh>
      {/* charge layers seen through the cut-away */}
      {layers.map((c, i) => (
        <mesh key={c.id} position={[0, 2.0 + i * 0.35, 0]}>
          <cylinderGeometry args={[0.88 - i * 0.1, 0.95 - i * 0.1, 0.33, 32]} />
          <meshStandardMaterial color={blastStep >= 3 && c.id === 'ore' ? '#e8590c' : c.color} roughness={1} />
        </mesh>
      ))}
      {blastStep >= 3 && (
        <>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.98, 0.98, 0.45, 32]} />
            <meshStandardMaterial ref={glow} color="#ff6b00" emissive="#ff4500" />
          </mesh>
          {blastStep >= 5 && (
            <mesh position={[0, 0.58, 0]}>
              <cylinderGeometry args={[1.05, 1.05, 0.2, 32]} />
              <meshStandardMaterial color="#6c757d" roughness={1} />
            </mesh>
          )}
        </>
      )}
      {/* hot-air pipes (tuyeres) */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[Math.cos(i * 2.1 + 0.5) * 1.25, 0.9, Math.sin(i * 2.1 + 0.5) * 1.25]} rotation={[Math.PI / 2, 0, i * 2.1]}>
          <cylinderGeometry args={[0.09, 0.09, 0.5, 12]} />
          <meshStandardMaterial color="#495057" metalness={0.6} />
        </mesh>
      ))}
      <pointLight ref={flame} position={[0, 1.2, 0.8]} color="#ff7b22" distance={6} />
      {product && (
        <mesh position={[3.2, 0.25, 0.6]} castShadow>
          <boxGeometry args={[2.2, 0.35, 0.6]} />
          <meshStandardMaterial color={product.color} metalness={product.metal} roughness={product.rough} />
        </mesh>
      )}
    </group>
  )
}

export default function SteelStation() {
  const [loaded, setLoaded] = useState<string[]>([])
  const [blastStep, setBlastStep] = useState(0)
  const [carbon, setCarbon] = useState(4.3)
  const [alloy, setAlloy] = useState<Alloy>({ cr: false, ni: false, mn: false })
  const [product, setProduct] = useState<ReturnType<typeof classify> | null>(null)
  const addTo = useProgress((s) => s.addTo)
  useHum('hiss', blastStep > 0 && !product)

  useEffect(() => {
    if (blastStep === 0 || blastStep >= BLAST.length) return
    sfx.fizz()
    const t = window.setTimeout(() => setBlastStep((s) => s + 1), 1600)
    return () => window.clearTimeout(t)
  }, [blastStep])

  const restart = () => {
    setLoaded([])
    setBlastStep(0)
    setCarbon(4.3)
    setAlloy({ cr: false, ni: false, mn: false })
    setProduct(null)
  }
  const cast = () => {
    const p = classify(carbon, alloy)
    setProduct(p)
    sfx.clang()
    sfx.sizzle()
    if (!p.name.startsWith('Besi tuang')) addTo('stations', 'baja', 50)
  }
  const molten = blastStep >= BLAST.length

  const say = product
    ? `Jadilah ${product.name}! Kadar karbon ${carbon.toFixed(2)}%.`
    : molten
      ? 'Besi kasar masih mengandung ±4% karbon, sehingga rapuh. Tiup oksigen untuk membakar karbonnya!'
      : blastStep
        ? 'Tanur sedang bekerja. Perhatikan reaksi satu per satu di bawah.'
        : 'Ayo buat baja seperti di pabrik! Masukkan ketiga bahan ke tanur tinggi.'

  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>1. Isi tanur</h2>
        {CHARGE.map((c) => (
          <button key={c.id} className="reagent" disabled={loaded.includes(c.id) || blastStep > 0} onClick={() => (sfx.pour(), setLoaded([...loaded, c.id]))}>
            <span className="reagent-dot" style={{ background: c.color }} />
            <span><b>{c.name}</b><small><Equation ce={c.ce} /> {loaded.includes(c.id) && '✅'}</small></span>
          </button>
        ))}
        <button className="btn-orange" disabled={loaded.length < 3 || blastStep > 0} onClick={() => setBlastStep(1)}>💨 Tiup udara panas</button>

        <h2>2. Konverter oksigen</h2>
        <p className="hint">Kadar karbon: <b>{carbon.toFixed(2)}%</b></p>
        <button disabled={!molten || !!product || carbon <= 0.05} onClick={() => (sfx.whoosh(), setCarbon((c) => Math.max(0.05, +(c * 0.55).toFixed(2))))}>
          🫧 Tiup O₂ (bakar karbon)
        </button>
        <h3>Tambah logam paduan</h3>
        {([['cr', 'Kromium 18% (anti karat)'], ['ni', 'Nikel 8% (ulet & mengilap)'], ['mn', 'Mangan 1% (lebih kuat)']] as const).map(([k, label]) => (
          <label key={k} className="check">
            <input type="checkbox" disabled={!molten || !!product} checked={alloy[k]} onChange={(e) => setAlloy({ ...alloy, [k]: e.target.checked })} /> {label}
          </label>
        ))}
        <button className="btn-orange" disabled={!molten || !!product} onClick={cast}>⚒️ Cetak baja</button>
        <button onClick={restart}>♻️ Ulangi</button>
      </aside>

      <section className="scene" aria-label="Tanur tinggi 3D">
        <StationCanvas camera={[1.5, 3.2, 8]} target={[0, 1.6, 0]} bg="#ffd8a8">
          <Furnace loaded={loaded} blastStep={blastStep} product={product} />
        </StationCanvas>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot size={80} speak say={say} />
        <h2>Reaksi di tanur tinggi</h2>
        {BLAST.slice(0, blastStep).map((b) => (
          <div key={b.ce} className="reaction">
            <Equation ce={b.ce} />
            <p>{b.text}</p>
          </div>
        ))}
        {molten && (
          <div className="reaction">
            <h3>Di konverter</h3>
            <Equation ce="C(s) + O2(g) -> CO2(g) ^" />
            <p>Oksigen murni membakar kelebihan karbon. Makin sedikit karbon, baja makin lunak dan ulet.</p>
          </div>
        )}
        {product && (
          <div className="reaction">
            <h3>{product.name}</h3>
            <p>Kegunaan: {product.use}</p>
          </div>
        )}
        {!blastStep && <p className="hint">Besi tuang mengandung lebih dari 2,1% C. Baja mengandung 0,05–2,1% C.</p>}
      </aside>
    </div>
  )
}
