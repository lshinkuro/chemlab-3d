import { useEffect, useRef } from 'react'
import { useSettings, type Graphics } from '../stores/settingsStore'

export default function SettingsPanel() {
  const ref = useRef<HTMLDialogElement>(null)
  const s = useSettings()

  // Apply settings page-wide.
  useEffect(() => {
    document.documentElement.style.fontSize = `${s.textScale * 100}%`
    document.documentElement.classList.toggle('reduce-motion', s.reduceMotion)
  }, [s.textScale, s.reduceMotion])

  return (
    <>
      <button className="settings-toggle" aria-label="Pengaturan" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>⚙️</button>
      <dialog ref={ref} className="settings" aria-labelledby="settings-title" onClick={(e) => e.target === ref.current && ref.current.close()}>
        <h2 id="settings-title">Pengaturan</h2>
        <fieldset>
          <legend>Kualitas grafis 3D</legend>
          <div className="seg">
            {(['rendah', 'sedang', 'tinggi'] as Graphics[]).map((g) => (
              <button key={g} aria-pressed={s.graphics === g} onClick={() => s.set({ graphics: g })}>{g[0].toUpperCase() + g.slice(1)}</button>
            ))}
          </div>
          <small className="hint">Pilih "Rendah" jika lab terasa patah-patah di HP atau laptop sekolah.</small>
        </fieldset>
        <fieldset>
          <legend>Ukuran teks</legend>
          <div className="seg">
            {([1, 1.15, 1.3] as const).map((t) => (
              <button key={t} aria-pressed={s.textScale === t} onClick={() => s.set({ textScale: t })}>{t === 1 ? 'Normal' : t === 1.15 ? 'Besar' : 'Sangat besar'}</button>
            ))}
          </div>
        </fieldset>
        <label className="check">
          <input type="checkbox" checked={s.reduceMotion} onChange={(e) => s.set({ reduceMotion: e.target.checked })} /> Kurangi gerakan (matikan animasi & guncangan kamera)
        </label>
        <label className="check">
          <input type="checkbox" checked={s.sound} onChange={(e) => s.set({ sound: e.target.checked })} /> Efek suara
        </label>
        <label className="check">
          <input type="checkbox" checked={!s.tutorialSeen} onChange={(e) => s.set({ tutorialSeen: !e.target.checked })} /> Tampilkan tutorial lagi
        </label>
        <form method="dialog">
          <button className="btn-orange">Selesai</button>
        </form>
      </dialog>
    </>
  )
}
