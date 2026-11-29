import { useState } from 'react'
import { useProgress } from '../../stores/progressStore'
import { sfx, useHum } from '../../lib/sound'
import FlameRig from '../../three/FlameRig'
import StationCanvas from '../../three/StationCanvas'
import Equation from '../Equation'
import Mascot from '../Mascot'

const SAMPLES = [
  { id: 'Li', salt: 'LiCl', name: 'Litium', color: '#ff2a55', label: 'merah krimson', use: 'Kembang api merah tua', crystal: '#f8f9fa', lines: [610.4, 670.8] },
  { id: 'Na', salt: 'NaCl', name: 'Natrium', color: '#ffb300', label: 'kuning terang', use: 'Lampu jalan kuning (lampu natrium)', crystal: '#ffffff', lines: [589.0, 589.6] },
  { id: 'K', salt: 'KCl', name: 'Kalium', color: '#c77dff', label: 'ungu muda (lila)', use: 'Biasanya dilihat lewat kaca kobalt biru agar kuning Na tidak menutupinya', crystal: '#f8f9fa', lines: [404.4, 766.5, 769.9] },
  { id: 'Ca', salt: 'CaCl2', name: 'Kalsium', color: '#ff6a1a', label: 'jingga kemerahan (merah bata)', use: 'Kembang api jingga', crystal: '#ffffff', lines: [422.7, 554, 622] },
  { id: 'Sr', salt: 'SrCl2', name: 'Stronsium', color: '#ff1a1a', label: 'merah tua', use: 'Suar darurat merah & kembang api', crystal: '#f8f9fa', lines: [460.7, 606, 650, 662, 682] },
  { id: 'Ba', salt: 'BaCl2', name: 'Barium', color: '#9dff4a', label: 'hijau apel', use: 'Kembang api hijau', crystal: '#ffffff', lines: [513, 524, 553.5] },
  { id: 'Cu', salt: 'CuCl2', name: 'Tembaga', color: '#14e3b0', label: 'hijau kebiruan', use: 'Kembang api biru-hijau', crystal: '#2b8a6e', lines: [427, 436, 444, 510.5, 515.3, 521.8] },
  { id: 'Mg', salt: 'pita Mg', name: 'Magnesium (dibakar)', color: '#ffffff', label: 'putih menyilaukan', use: 'Flare, kilat foto zaman dulu, kembang api putih', crystal: '#c9ced6', lines: [518.4], continuous: true },
]
type Sample = (typeof SAMPLES)[number] & { continuous?: boolean }

// Rough wavelength (nm) to RGB for drawing emission lines.
function wavelengthColor(nm: number) {
  const [r, g, b] =
    nm < 440 ? [(440 - nm) / 60, 0, 1] : nm < 490 ? [0, (nm - 440) / 50, 1] : nm < 510 ? [0, 1, (510 - nm) / 20]
      : nm < 580 ? [(nm - 510) / 70, 1, 0] : nm < 645 ? [1, (645 - nm) / 65, 0] : [1, 0, 0]
  const fade = nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (780 - nm)) / 80 : 1
  return `rgb(${[r, g, b].map((c) => Math.round(255 * c * fade)).join(',')})`
}

// The salt's emission spectrum: bright lines at the wavelengths its excited electrons give off.
function Spectrum({ sample }: { sample: Sample }) {
  const x = (nm: number) => ((nm - 380) / 400) * 280
  return (
    <figure className="spectrum">
      <svg viewBox="0 0 280 46" role="img" aria-label={`Spektrum emisi ${sample.name}: garis di ${sample.lines.join(', ')} nm`}>
        <defs>
          <linearGradient id="vis">
            {[380, 440, 490, 510, 580, 645, 780].map((nm) => <stop key={nm} offset={(nm - 380) / 400} stopColor={wavelengthColor(nm)} />)}
          </linearGradient>
        </defs>
        <rect width="280" height="34" fill="#0b0b14" />
        <rect width="280" height="34" fill="url(#vis)" opacity={sample.continuous ? 0.85 : 0.08} />
        {sample.lines.map((nm) => <rect key={nm} x={x(nm) - 1} width="2.5" height="34" fill={wavelengthColor(nm)} />)}
        {[400, 500, 600, 700].map((nm) => <text key={nm} x={x(nm)} y="44" fontSize="8" textAnchor="middle" fill="currentColor">{nm}</text>)}
      </svg>
      <figcaption>Spektrum emisi (nm){sample.continuous ? ': MgO berpijar memberi cahaya putih kontinu.' : ': tiap unsur punya garis khas, seperti sidik jari.'}</figcaption>
    </figure>
  )
}

export default function FlameTest() {
  const [sample, setSample] = useState<Sample | null>(null)
  const addTo = useProgress((s) => s.addTo)
  const tested = useProgress((s) => s.flames)

  const [testAt, setTestAt] = useState(-1e9)
  useHum('hiss')

  const test = (s: Sample) => {
    setSample(s)
    setTestAt(performance.now())
    sfx.whoosh()
    if (s.id === 'Mg') sfx.sizzle()
    addTo('flames', s.id, 15)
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
        <StationCanvas camera={[0.3, 3.3, 7.6]} target={[0, 1.2, 0.5]} bg="#2b2766">
          <FlameRig samples={SAMPLES} sample={sample} testAt={testAt} pick={(s) => test(s as Sample)} />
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
            <Spectrum sample={sample} />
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
