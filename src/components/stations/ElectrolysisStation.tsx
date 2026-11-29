import { useEffect, useState } from 'react'
import { useProgress } from '../../stores/progressStore'
import { sfx, useHum } from '../../lib/sound'
import HofmannRig from '../../three/HofmannRig'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const MAX_ML = 20 // H2 tube capacity

export default function ElectrolysisStation() {
  const [on, setOn] = useState(false)
  const [h2, setH2] = useState(0)
  const [tested, setTested] = useState<{ h2?: boolean; o2?: boolean }>({})
  const [testH2At, setTestH2At] = useState(-1e9)
  const [testO2At, setTestO2At] = useState(-1e9)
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
        <button disabled={!enough} onClick={() => (setTestH2At(performance.now()), window.setTimeout(sfx.pop, 1000), setTested({ ...tested, h2: true }))}>🕯️ Uji gas katode dengan nyala lilin</button>
        <button disabled={!enough} onClick={() => (setTestO2At(performance.now()), window.setTimeout(sfx.whoosh, 1000), setTested({ ...tested, o2: true }))}>🔥 Uji gas anode dengan bara api</button>
        <button onClick={() => (setOn(false), setH2(0), setTested({}))}>♻️ Ulangi</button>
        <dl>
          <dt>Gas H₂ (katode −)</dt>
          <dd>{h2.toFixed(1)} mL</dd>
          <dt>Gas O₂ (anode +)</dt>
          <dd>{(h2 / 2).toFixed(1)} mL</dd>
        </dl>
      </aside>
      <section className="scene" aria-label="Elektrolisis air 3D">
        <StationCanvas camera={[0.6, 2.9, 7.2]} target={[0.5, 1.9, 0]} bg="#d0ebff">
          <HofmannRig on={on} h2={h2} maxMl={MAX_ML} testH2At={testH2At} testO2At={testO2At} />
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
