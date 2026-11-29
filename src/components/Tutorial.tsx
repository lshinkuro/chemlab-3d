import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../stores/settingsStore'
import Mascot from './Mascot'
import { useLang, useT } from '../lib/i18n'

const STEPS = [
  { title: 'Selamat datang di ChemLab!', text: 'Aku Prof. Atom. Di sini kamu bisa bereksperimen kimia dengan aman, tanpa takut salah campur.',
    en: ['Welcome to ChemLab!', "I'm Prof. Atom. Here you can experiment with chemistry safely, with no fear of a wrong mix."] },
  { title: 'Lab 3D', text: 'Pilih percobaan di menu "Mau bikin apa?", lalu ikuti langkah yang menyala kuning. Mau bebas? Pilih Mode bebas.',
    en: ['3D Lab', 'Pick an experiment from "What shall we make today?" and follow the steps glowing yellow. Prefer freedom? Choose Free mode.'] },
  { title: 'Materi & kuis', text: 'Bab kimia SMA sampai Kimia Dasar kuliah. Mulai dengan pre-test singkat, baca materinya, lalu kerjakan kuis. Soalnya diacak setiap kali.',
    en: ['Lessons & quizzes', '26 high-school chemistry chapters. Start with a quick pre-check, read, then take the quiz. Questions are shuffled every time.'] },
  { title: 'Kumpulkan XP & badge', text: 'Setiap reaksi baru, kuis, dan praktikum memberi XP. Masuk lewat Profil supaya progresmu tersimpan di semua perangkat.',
    en: ['Collect XP & badges', 'Every new reaction, quiz and practical earns XP. Sign in from Profile to keep your progress on every device.'] },
  { title: 'Atur sesukamu', text: 'Tombol ⚙️ di kanan atas: grafis rendah untuk HP, teks lebih besar, kurangi gerakan, atau matikan suara.',
    en: ['Make it yours', 'The ⚙️ button (top right): language, low graphics for phones, larger text, reduced motion, or mute sounds.'] },
]

export default function Tutorial() {
  const { tutorialSeen, set } = useSettings()
  const [step, setStep] = useState(0)
  const t = useT()
  const lang = useLang()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!tutorialSeen) ref.current?.showModal()
  }, [tutorialSeen])
  const close = () => {
    set({ tutorialSeen: true })
    ref.current?.close()
    setStep(0)
  }
  const current = STEPS[step]
  const s = lang === 'en' ? { title: current.en[0], text: current.en[1] } : current
  return (
    <dialog ref={ref} className="settings tutorial" aria-labelledby="tutorial-title" onCancel={close}>
      <p className="chapter-no">{step + 1} / {STEPS.length}</p>
      <h2 id="tutorial-title">{s.title}</h2>
      <Mascot say={s.text} size={100} />
      <div className="account-row">
        <button onClick={close}>{t('Lewati')}</button>
        {step < STEPS.length - 1 ? (
          <button className="btn-orange" onClick={() => setStep(step + 1)}>{t('Lanjut')}</button>
        ) : (
          <a className="btn btn-orange" href="/lab" onClick={close}>{t('Mulai eksperimen')}</a>
        )}
      </div>
    </dialog>
  )
}
