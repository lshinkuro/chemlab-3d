import { useEffect, useState } from 'react'
import { useProgress } from '../../stores/progressStore'
import { sfx, useHum } from '../../lib/sound'
import SteelPlant from '../../three/SteelPlant'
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

export default function SteelStation() {
  const [loaded, setLoaded] = useState<string[]>([])
  const [blastStep, setBlastStep] = useState(0)
  const [carbon, setCarbon] = useState(4.3)
  const [alloy, setAlloy] = useState<Alloy>({ cr: false, ni: false, mn: false })
  const [product, setProduct] = useState<ReturnType<typeof classify> | null>(null)
  // moments that start one-off animations in the 3D plant
  const [loadAt, setLoadAt] = useState(0)
  const [blowAt, setBlowAt] = useState(0)
  const [castAt, setCastAt] = useState(0)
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
    setCastAt(performance.now())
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
          <button key={c.id} className="reagent" disabled={loaded.includes(c.id) || blastStep > 0} onClick={() => (sfx.pour(), setLoadAt(performance.now()), setLoaded([...loaded, c.id]))}>
            <span className="reagent-dot" style={{ background: c.color }} />
            <span><b>{c.name}</b><small><Equation ce={c.ce} /> {loaded.includes(c.id) && '✅'}</small></span>
          </button>
        ))}
        <button className="btn-orange" disabled={loaded.length < 3 || blastStep > 0} onClick={() => setBlastStep(1)}>💨 Tiup udara panas</button>

        <h2>2. Konverter oksigen</h2>
        <p className="hint">Kadar karbon: <b>{carbon.toFixed(2)}%</b></p>
        <button disabled={!molten || !!product || carbon <= 0.05} onClick={() => (sfx.whoosh(), setBlowAt(performance.now()), setCarbon((c) => Math.max(0.05, +(c * 0.55).toFixed(2))))}>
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
        <StationCanvas camera={[0.6, 3.8, 10.5]} target={[-0.3, 1.9, 0]} bg="#ffd8a8">
          <SteelPlant
            charge={CHARGE.filter((c) => loaded.includes(c.id))}
            blastStep={blastStep}
            molten={molten}
            loadAt={loadAt}
            blowAt={blowAt}
            castAt={castAt}
            product={product}
          />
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
