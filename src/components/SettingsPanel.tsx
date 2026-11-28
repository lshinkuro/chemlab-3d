import { useEffect, useRef } from 'react'
import { useSettings, type Graphics } from '../stores/settingsStore'
import { useT } from '../lib/i18n'
import { canSpeak, stopSpeaking } from '../lib/voice'

export default function SettingsPanel() {
  const ref = useRef<HTMLDialogElement>(null)
  const s = useSettings()
  const t = useT()

  // Apply settings page-wide.
  useEffect(() => {
    document.documentElement.style.fontSize = `${s.textScale * 100}%`
    document.documentElement.classList.toggle('reduce-motion', s.reduceMotion)
  }, [s.textScale, s.reduceMotion])

  return (
    <>
      <button className="settings-toggle" aria-label={t('Pengaturan')} aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>⚙️</button>
      <dialog ref={ref} className="settings" aria-labelledby="settings-title" onClick={(e) => e.target === ref.current && ref.current.close()}>
        <h2 id="settings-title">{t('Pengaturan')}</h2>
        <fieldset>
          <legend>{t('Bahasa')} / Language</legend>
          <div className="seg">
            <button aria-pressed={s.lang === 'id'} onClick={() => s.set({ lang: 'id' })} lang="id">Bahasa Indonesia</button>
            <button aria-pressed={s.lang === 'en'} onClick={() => s.set({ lang: 'en' })} lang="en">English</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>{t('Kualitas grafis 3D')}</legend>
          <div className="seg">
            {(['rendah', 'sedang', 'tinggi'] as Graphics[]).map((g) => (
              <button key={g} aria-pressed={s.graphics === g} onClick={() => s.set({ graphics: g })}>{t(g[0].toUpperCase() + g.slice(1))}</button>
            ))}
          </div>
          <small className="hint">{t('Pilih "Rendah" jika lab terasa patah-patah di HP atau laptop sekolah.')}</small>
        </fieldset>
        <fieldset>
          <legend>{t('Ukuran teks')}</legend>
          <div className="seg">
            {([1, 1.15, 1.3] as const).map((x) => (
              <button key={x} aria-pressed={s.textScale === x} onClick={() => s.set({ textScale: x })}>{t(x === 1 ? 'Normal' : x === 1.15 ? 'Besar' : 'Sangat besar')}</button>
            ))}
          </div>
        </fieldset>
        <label className="check">
          <input type="checkbox" checked={s.reduceMotion} onChange={(e) => s.set({ reduceMotion: e.target.checked })} /> {t('Kurangi gerakan (matikan animasi & guncangan kamera)')}
        </label>
        <label className="check">
          <input type="checkbox" checked={s.sound} onChange={(e) => s.set({ sound: e.target.checked })} /> {t('Efek suara')}
        </label>
        {canSpeak && (
          <label className="check">
            <input type="checkbox" checked={s.voice} onChange={(e) => (s.set({ voice: e.target.checked }), e.target.checked || stopSpeaking())} /> {t('Suara Prof. Atom (narasi)')}
          </label>
        )}
        <label className="check">
          <input type="checkbox" checked={!s.tutorialSeen} onChange={(e) => s.set({ tutorialSeen: !e.target.checked })} /> {t('Tampilkan tutorial lagi')}
        </label>
        <form method="dialog">
          <button className="btn-orange">{t('Selesai')}</button>
        </form>
      </dialog>
    </>
  )
}
