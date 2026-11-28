import { lazy, Suspense, useEffect, useState } from 'react'
import { useProgress } from '../stores/progressStore'
import { chargeLabel, describeAtom, MAX_Z } from '../engine/atom'
import Mascot from './Mascot'
import { useT } from '../lib/i18n'

const AtomScene = lazy(() => import('../three/AtomScene'))

const CHALLENGES = [
  { text: 'Buat atom Oksigen netral', done: (p: number, _n: number, e: number) => p === 8 && e === 8 },
  { text: 'Buat ion Mg²⁺', done: (p: number, _n: number, e: number) => p === 12 && e === 10 },
  { text: 'Buat isotop Karbon-14', done: (p: number, n: number) => p === 6 && n === 8 },
  { text: 'Buat atom netral dengan 3 kulit dan 1 elektron valensi', done: (p: number, _n: number, e: number) => p === 11 && e === 11 },
]

const LIMITS = { p: MAX_Z, n: 30, e: 20 } // shell model in atom.ts holds 20 electrons max

export default function AtomBuilder() {
  const t = useT()
  const [count, setCount] = useState({ p: 6, n: 6, e: 6 })
  const { p, n, e } = count
  const atom = describeAtom(p, n, e)
  const atomChallenge = useProgress((s) => s.atomChallenge)
  useEffect(() => {
    CHALLENGES.forEach((c, i) => c.done(p, n, e) && atomChallenge(i))
  }, [p, n, e, atomChallenge])
  const change = (k: keyof typeof count, d: number) =>
    setCount((c) => ({ ...c, [k]: Math.min(LIMITS[k], Math.max(0, c[k] + d)) }))

  const rows = [
    { k: 'p' as const, label: 'Proton (+)', color: '#e8505b' },
    { k: 'n' as const, label: 'Neutron (0)', color: '#9aa3ad' },
    { k: 'e' as const, label: 'Elektron (−)', color: '#2bb3a3' },
  ]

  return (
    <div className="lab">
      <aside className="panel shelf">
        <h2>{t('Partikel')}</h2>
        {rows.map(({ k, label, color }) => (
          <div key={k} className="counter">
            <span className="dot" style={{ background: color }} />
            <span>{label}</span>
            <button aria-label={`Kurangi ${label}`} onClick={() => change(k, -1)}>
              −
            </button>
            <b>{count[k]}</b>
            <button aria-label={`Tambah ${label}`} onClick={() => change(k, 1)}>
              +
            </button>
          </div>
        ))}
        <h2>{t('Tantangan')}</h2>
        <ul className="challenges">
          {CHALLENGES.map((c) => (
            <li key={c.text}>
              {c.done(p, n, e) ? '✅' : '⬜'} {c.text}
            </li>
          ))}
        </ul>
      </aside>

      <section className="scene" aria-label="Model atom 3D">
        <Suspense fallback={<p className="loading">Menyiapkan atom…</p>}>
          <AtomScene p={p} n={n} e={e} unstable={!!atom.element && !atom.stable} />
        </Suspense>
      </section>

      <aside className="panel info" aria-live="polite">
        <Mascot
          size={80}
          say={
            !atom.element
              ? 'Tambahkan proton dulu. Jumlah proton menentukan unsurnya!'
              : !atom.stable
                ? 'Inti ini tidak stabil (radioaktif). Coba ubah jumlah neutronnya.'
                : atom.charge !== 0
                  ? `Ini ion ${atom.charge > 0 ? 'positif (kation)' : 'negatif (anion)'} karena elektron ${atom.charge > 0 ? 'lebih sedikit' : 'lebih banyak'} dari proton.`
                  : `Atom ${atom.element.name} netral dan stabil. Coba selesaikan tantangannya!`
          }
        />
        <h2>{atom.element ? `${atom.element.name} (${atom.element.symbol})` : t('Belum ada unsur')}</h2>
        {atom.element && (
          <p className="notation">
            <span className="nuclide">
              <sup>{atom.massNumber}</sup>
              <sub>{p}</sub>
            </span>
            {atom.element.symbol}
            <sup>{chargeLabel(atom.charge)}</sup>
          </p>
        )}
        <dl>
          <dt>Proton</dt>
          <dd>{p}</dd>
          <dt>Neutron</dt>
          <dd>{n}</dd>
          <dt>Elektron</dt>
          <dd>{e}</dd>
          <dt>{t('Muatan')}</dt>
          <dd>
            {atom.charge === 0 ? '0 (netral)' : `${chargeLabel(atom.charge)} (${atom.charge > 0 ? 'kation' : 'anion'})`}
          </dd>
          <dt>{t('Stabil')}</dt>
          <dd>{atom.element ? (atom.stable ? '✅ Ya' : '☢️ Radioaktif') : '–'}</dd>
          <dt>{t('Konfigurasi')}</dt>
          <dd>{atom.shells.join(', ') || '–'}</dd>
        </dl>
      </aside>
    </div>
  )
}
