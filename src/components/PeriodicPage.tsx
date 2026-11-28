import { useState } from 'react'
import { CATEGORY_LABEL, electronConfig, periodic, shellsOf, type Category, type PeriodicElement } from '../data/periodic'
import { useNames, useT } from '../lib/i18n'
import Photo, { elementPhoto } from './Photo'

const COLORS: Record<Category, string> = {
  alkali: '#ff6b6b', 'alkali-tanah': '#ffa94d', transisi: '#ffe066', 'pasca-transisi': '#a9e34b', metaloid: '#38d9a9',
  nonlogam: '#4dabf7', halogen: '#9775fa', 'gas-mulia': '#f06595', lantanida: '#ffc9c9', aktinida: '#eebefa',
}

function BohrMini({ z }: { z: number }) {
  const shells = shellsOf(z)
  const size = 40 + shells.length * 22
  const c = size / 2
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={170} height={170} aria-hidden className="bohr">
      <circle cx={c} cy={c} r={12} fill="#ff5fa2" stroke="#1d1b4b" strokeWidth={2.5} />
      {shells.map((count, i) => {
        const r = 20 + i * 11
        return (
          <g key={i}>
            <circle cx={c} cy={c} r={r} fill="none" stroke="#7b5cff" strokeOpacity={0.35} />
            {Array.from({ length: count }, (_, j) => {
              const a = (j / count) * Math.PI * 2 + i
              return <circle key={j} cx={c + Math.cos(a) * r} cy={c + Math.sin(a) * r} r={2.2} fill="#19d3a2" />
            })}
          </g>
        )
      })}
    </svg>
  )
}

const fmt = (v: number | null, unit = '', scale = 1) =>
  v === null ? '–' : `${(v * scale).toLocaleString('id-ID', { maximumFractionDigits: 2 })}${unit}`

function ElementCard({ el }: { el: PeriodicElement }) {
  const t = useT()
  const names = useNames()
  const shells = shellsOf(el.z)
  return (
    <aside className="element-card" style={{ ['--cat' as string]: COLORS[el.category] }} aria-live="polite">
      <div className="ec-top">
        <span>{el.z}</span>
        <span>{el.mass}</span>
      </div>
      <div className="ec-symbol">{el.symbol}</div>
      <h2>{names.element(el.z, el.name)}</h2>
      <span className="ec-cat">{CATEGORY_LABEL[el.category]}</span>
      {elementPhoto(el.z) ? (
        <Photo photo={elementPhoto(el.z)!} alt={`${t('Foto sampel')} ${names.element(el.z, el.name)}`} className="ec-photo" />
      ) : (
        <p className="hint">{t(el.z >= 95 ? 'Unsur sintetis: hanya beberapa atom yang pernah dibuat, jadi tidak ada fotonya.' : 'Belum ada foto berlisensi bebas untuk unsur ini.')}</p>
      )}
      <BohrMini z={el.z} />
      <dl>
        <dt>{t('Golongan')}</dt>
        <dd>{el.group ?? (el.category === 'lantanida' || el.category === 'aktinida' ? '3 (blok f)' : '–')}</dd>
        <dt>{t('Periode')}</dt>
        <dd>{el.period}</dd>
        <dt>{t('Blok')}</dt>
        <dd>{el.block}</dd>
        <dt>{t('Konfigurasi')}</dt>
        <dd>{electronConfig(el.z).short}</dd>
        <dt>{t('Kulit (K, L, M…)')}</dt>
        <dd>{shells.join(', ')}</dd>
        <dt>{t('Wujud (25 °C)')}</dt>
        <dd>{el.state ? { padat: '🧱 padat', cair: '💧 cair', gas: '💨 gas' }[el.state] : '–'}</dd>
        <dt>{t('Keelektronegatifan')}</dt>
        <dd>{fmt(el.en)}</dd>
        <dt>{t('Titik leleh')}</dt>
        <dd>{fmt(el.mp, ' °C')}</dd>
        <dt>{t('Titik didih')}</dt>
        <dd>{fmt(el.bp, ' °C')}</dd>
        <dt>{t('Massa jenis')}</dt>
        <dd>{fmt(el.density, el.state === 'gas' ? ' g/L' : ' g/cm³', el.state === 'gas' ? 1000 : 1)}</dd>
        <dt>{t('Jari-jari atom')}</dt>
        <dd>{fmt(el.radius, ' pm')}</dd>
        <dt>{t('Energi ionisasi')}</dt>
        <dd>{el.ie ? `${Math.round(el.ie * 96.485)} kJ/mol` : '–'}</dd>
        <dt>{t('Biloks umum')}</dt>
        <dd>{el.ox ?? '–'}</dd>
        <dt>{t('Ditemukan')}</dt>
        <dd>{el.year ?? '–'}</dd>
      </dl>
      <small className="source">Data numerik: PubChem Periodic Table</small>
      {el.fact && <p className="ec-fact">💡 {el.fact}</p>}
      {el.z <= 20 && (
        <a className="btn btn-small" href="/atom">⚛️ Rakit di Atom Builder</a>
      )}
    </aside>
  )
}

export default function PeriodicPage() {
  const t = useT()
  const names = useNames()
  const [selected, setSelected] = useState(26)
  const [filter, setFilter] = useState<Category | null>(null)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const matches = (e: PeriodicElement) =>
    (!filter || e.category === filter) &&
    (!q || e.name.toLowerCase().includes(q) || names.element(e.z, e.name).toLowerCase().includes(q) || e.symbol.toLowerCase() === q || String(e.z) === q)

  return (
    <div className="page periodic">
      <div className="page-head">
        <div>
          <h1>{t('Tabel Periodik')}</h1>
          <p>{t('Klik unsur untuk melihat kartunya. Warna menunjukkan kelompok unsur.')}</p>
        </div>
        <input
          className="search"
          type="search"
          placeholder={t('Cari nama, simbol, atau nomor…')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Cari unsur"
        />
      </div>

      <div className="legend" role="group" aria-label="Filter kategori">
        {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
          <button key={c} aria-pressed={filter === c} onClick={() => setFilter(filter === c ? null : c)} style={{ ['--cat' as string]: COLORS[c] }}>
            <span className="chip-dot" /> {CATEGORY_LABEL[c]}
          </button>
        ))}
      </div>

      <div className="periodic-layout">
        <div className="table-scroll">
          <div className="ptable">
            {Array.from({ length: 18 }, (_, i) => (
              <span key={i} className="pgroup" style={{ gridRow: 1, gridColumn: i + 2 }}>{i + 1}</span>
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} className="pgroup" style={{ gridRow: i + 2, gridColumn: 1 }}>{i + 1}</span>
            ))}
            <span className="pplace" style={{ gridRow: 7, gridColumn: 4 }}>57–71</span>
            <span className="pplace" style={{ gridRow: 8, gridColumn: 4 }}>89–103</span>
            {periodic.map((e) => (
              <button
                key={e.z}
                className={`pcell ${selected === e.z ? 'selected' : ''} ${matches(e) ? '' : 'dim'}`}
                style={{ gridRow: e.row + 1, gridColumn: e.col + 1, ['--cat' as string]: COLORS[e.category] }}
                onClick={() => setSelected(e.z)}
              >
                <small>{e.z}</small>
                <b>{e.symbol}</b>
                <span className="sr-only">{names.element(e.z, e.name)}</span>
              </button>
            ))}
          </div>
        </div>
        <ElementCard el={periodic[selected - 1]} />
      </div>
    </div>
  )
}
