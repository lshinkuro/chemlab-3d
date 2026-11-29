import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { colorName } from '../engine/colorName'
import { chemicals, liquidColor, pH, reactions, solids, type Reaction } from '../engine/reactionEngine'
import { useProgress } from '../stores/progressStore'
import { sfx } from '../lib/sound'
import { speak } from '../lib/voice'
import { flowAt, MAX_TILT, useLab } from '../stores/labStore'
import Equation from './Equation'
import Mascot from './Mascot'
import { useNames, useT } from '../lib/i18n'

const LabScene = lazy(() => import('../three/LabScene'))

const HAZARD_LABEL: Record<string, string> = {
  corrosive: '⚠️ korosif',
  toxic: '☠️ beracun',
  flammable: '🔥 mudah terbakar',
  oxidizer: '⭕ oksidator',
  harmful: '❗ berbahaya',
}

// Open-ended goals for the free lab, checked against reactions already discovered (no extra saved state).
const has = (t: string) => (r: Reaction) => r.effects.some((e) => e.type === t)
const MISSIONS: { label: string; done: (r: Reaction) => boolean }[] = [
  { label: '🫧 Hasilkan gelembung gas', done: has('bubbles') },
  { label: '🧱 Buat endapan', done: has('precipitate') },
  { label: '⚖️ Netralkan asam dengan basa', done: (r) => r.type === 'netralisasi' },
  { label: '🔄 Temukan reaksi redoks', done: (r) => r.type === 'redoks' },
  { label: '🌡️ Temukan reaksi eksoterm', done: (r) => r.deltaH !== null && r.deltaH < 0 },
  { label: '🌫️ Keluarkan asap atau uap', done: has('smoke') },
  { label: '🧽 Bikin busa menyembur', done: has('foam') },
  { label: '💥 Picu ledakan kecil', done: has('explosion') },
]

function Missions() {
  const t = useT()
  const discovered = useProgress((s) => s.discovered)
  const found = reactions.filter((r) => discovered.includes(r.id))
  const done = MISSIONS.map((m) => found.some(m.done))
  return (
    <details className="missions" open>
      <summary>🎯 {t('Misi lab')} <b>{done.filter(Boolean).length}/{MISSIONS.length}</b></summary>
      <ul>
        {MISSIONS.map((m, i) => (
          <li key={m.label} className={done[i] ? 'done' : ''}>{t(m.label)}{done[i] && ' ✅'}</li>
        ))}
      </ul>
    </details>
  )
}

const REACTION_TYPE: Record<string, string> = { netralisasi: 'Netralisasi', pengendapan: 'Pengendapan', redoks: 'Redoks', gas: 'Pembentukan gas' }

// Reused by guided practicums: `allowed` limits the shelf, `guide` replaces the mascot panel top.
export function LabBench({ allowed, guide, highlight }: { allowed?: string[]; guide?: ReactNode; highlight?: string }) {
  const { container, lastReactions, effects, effectTick, pour, heat, reset, held, hold, tilt, setTilt } = useLab()
  const heardTick = useRef(effectTick) // don't replay the last sound when the bench mounts
  useEffect(() => {
    if (effectTick === heardTick.current) return
    heardTick.current = effectTick
    const has = (t: string) => effects.some((e) => e.type === t)
    const { log, lastReactions: found } = useLab.getState()
    const manual = log.at(-1)?.manual
    if (manual && !effects.length) return // hand pouring plays its own sound; only reactions make noise here
    if (has('explosion')) sfx.boom()
    else if (has('foam') || has('smoke')) sfx.fizz()
    else if (has('bubbles')) sfx.bubbles()
    else sfx.pour()
    // after the tip or guide step (child effects run first), explain what just happened, once per reaction while pouring by hand
    const before = new Set(manual ? log.at(-2)?.reactions : [])
    if (log.at(-1)?.reactions.length) for (const r of found) if (!before.has(r.id)) speak(`${r.name}. ${r.explanation}`, { queue: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one sound per lab action
  }, [effectTick])
  const [mode, setMode] = useState<'10' | 'tetes' | 'tangan'>('10')
  useEffect(() => () => useLab.getState().hold(null), []) // put the bottle down when leaving the bench
  const choose = (m: typeof mode) => {
    setMode(m)
    if (m !== 'tangan') hold(null)
  }
  const flow = flowAt(tilt)
  const t = useT()
  const names = useNames()
  const p = pH(container)
  const solid = solids(container)
  const full = container.volumeMl >= 100
  const ids = Object.keys(container.contents)
  const shelf = Object.values(chemicals).filter((c) => c.shelf && (!allowed || allowed.includes(c.id)))
  const sections = [...new Set(shelf.map((c) => c.shelf!))]

  // Text alternative for every visual effect (aksesibilitas 9.4).
  const observations = [
    effects.some((e) => e.type === 'bubbles') && t('Muncul gelembung gas.'),
    effects.some((e) => e.type === 'precipitate') && t('Terbentuk endapan atau padatan.'),
    effects.some((e) => e.type === 'foam') && t('Busa menyembur keluar!'),
    effects.some((e) => e.type === 'smoke') && t('Keluar uap/asap.'),
    effects.some((e) => e.type === 'explosion') && t('Desis keras dan percikan api kecil!'),
  ].filter(Boolean)

  const tip = effects.some((e) => e.type === 'explosion')
    ? 'Wah! Natrium melepas elektron ke air dengan sangat cepat. Lihat penjelasannya di bawah!'
    : lastReactions.length && effects.length
      ? `Hebat, kamu menemukan reaksi "${lastReactions[0].name}"! Baca penjelasannya di bawah.`
      : ids.length === 0
        ? 'Klik bahan di rak untuk menuangkannya. Coba: pualam + HCl, H₂O₂ + KI, atau gula + asam sulfat!'
        : ids.length > 1 && lastReactions.length === 0
          ? 'Belum ada reaksi. Beberapa reaksi butuh dipanaskan 🔥 atau butuh katalis.'
          : 'Tambahkan bahan lain atau panaskan, lalu lihat apa yang terjadi.'

  return (
    <div className="lab">
      <aside className="panel shelf" aria-label="Rak bahan">
        <div className="shelf-head">
          <h2>{t('Rak bahan')}</h2>
          <div className="seg" role="group" aria-label="Takaran tuang">
            <button aria-pressed={mode === '10'} onClick={() => choose('10')}>10 mL</button>
            <button aria-pressed={mode === 'tetes'} onClick={() => choose('tetes')}>{t('Tetes')}</button>
            <button aria-pressed={mode === 'tangan'} onClick={() => choose('tangan')}>✋ {t('Tangan')}</button>
          </div>
        </div>
        {sections.map((sec) => (
          <div key={sec} className="shelf-section">
            <h3>{t(sec)}</h3>
            {shelf
              .filter((c) => c.shelf === sec)
              .map((c) => (
                <button key={c.id} className={`reagent ${highlight === c.id ? 'glow' : ''}`} onClick={() => (mode === 'tangan' ? hold(held === c.id ? null : c.id) : pour(c.id, mode === 'tetes' ? 0.1 : 1))} disabled={full} aria-pressed={mode === 'tangan' ? held === c.id : undefined} title={names.chemical(c.id, c.name)}>
                  <span className="reagent-dot" style={{ background: c.color ?? '#d6ecff' }} />
                  <span>
                    <b>{names.chemical(c.id, c.name)}</b>
                    {c.hazards?.map((h) => (
                      <small key={h} className="hazard">{HAZARD_LABEL[h]}</small>
                    ))}
                  </span>
                </button>
              ))}
          </div>
        ))}
      </aside>

      <section className="scene" aria-label="Meja lab 3D">
        <Suspense fallback={<p className="loading">Menyiapkan lab…</p>}>
          <LabScene />
        </Suspense>
        {mode === 'tangan' && (
          <div className="hand-panel" aria-live="polite">
            {held ? (
              <>
                <b>✋ {names.chemical(held, chemicals[held].name)}</b>
                <small>{t('Seret botol ke atas untuk memiringkan, lepas untuk berhenti.')}</small>
                <label>
                  {t('Kemiringan')} {Math.round((tilt * 180) / Math.PI)}°
                  <input type="range" min={0} max={MAX_TILT} step={0.05} value={tilt} onChange={(e) => setTilt(Number(e.target.value))} />
                </label>
                <small>{full ? t('Gelas penuh!') : flow === 0 ? t('Belum mengalir') : flow < 0.35 ? `💧 ${t('Menetes')}` : `🌊 ${t('Mengalir deras')}`}</small>
                <button onClick={() => hold(null)}>{t('Taruh botol')}</button>
              </>
            ) : (
              <small>{t('Pilih bahan di rak untuk mengambil botolnya.')}</small>
            )}
          </div>
        )}
        <div className="toolbar">
          <button className={highlight === 'heat' ? 'glow' : ''} onClick={heat}>{t('🔥 Panaskan')}</button>
          <button className={highlight === 'reset' ? 'glow' : ''} onClick={reset}>{t('♻️ Reset')}</button>
          <span className="temp">🌡️ {container.tempC.toFixed(1)} °C</span>
        </div>
      </section>

      <aside className="panel info">
        {guide ?? <Mascot say={tip} size={80} speak />}
        {!guide && <Missions />}
        <h2>{t('Gelas kimia')}</h2>
        <dl>
          <dt>{t('Volume')}</dt>
          <dd>{container.volumeMl.toFixed(1)} mL {full && '(penuh)'}</dd>
          <dt>pH</dt>
          <dd>{p === null ? '–' : p.toFixed(2)}</dd>
          <dt>{t('Suhu')}</dt>
          <dd>{container.tempC.toFixed(1)} °C</dd>
          {container.volumeMl > 0 && (
            <>
              <dt>{t('Warna')}</dt>
              <dd><span className="swatch" style={{ background: liquidColor(container) }} /> {colorName(liquidColor(container), names.lang)}</dd>
            </>
          )}
          <dt>{t('Isi')}</dt>
          <dd>
            {ids.length === 0
              ? t('kosong')
              : ids.map((id) => (
                  <div key={id}>
                    <Equation ce={chemicals[id].formula} /> {(container.contents[id] * 1000).toFixed(2)} mmol
                  </div>
                ))}
          </dd>
          {solid.mol > 0 && (
            <>
              <dt>{t('Padatan')}</dt>
              <dd><span className="swatch" style={{ background: solid.color }} /> {colorName(solid.color, names.lang)}</dd>
            </>
          )}
        </dl>

        {observations.length > 0 && <p className="observe">{observations.join(' ')}</p>}

        {lastReactions.map((r) => (
          <div key={r.id} className="reaction">
            <h3>{names.reaction(r.id, r.name)} <span className={`rarity rarity-${r.rarity}`}>{r.rarity}</span></h3>
            <Equation ce={r.equation} />
            <p>{r.explanation}</p>
            <small>
              {REACTION_TYPE[r.type] ?? r.type[0].toUpperCase() + r.type.slice(1)}
              {r.deltaH !== null && `, ΔH = ${r.deltaH} kJ`}
              {r.simplified && ' (disederhanakan)'}
            </small>
            {r.source && <small className="source">📚 {t('Sumber:')} {r.source}</small>}
          </div>
        ))}
        {ids.length > 1 && lastReactions.length === 0 && <p className="hint">{t('Tidak terjadi reaksi yang terlihat.')}</p>}
      </aside>
    </div>
  )
}

