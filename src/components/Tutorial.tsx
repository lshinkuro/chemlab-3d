import { useEffect, useRef, useState } from 'react'
import { useSettings } from '../stores/settingsStore'
import Mascot from './Mascot'

const STEPS = [
  { title: 'Selamat datang di ChemLab!', text: 'Aku Prof. Atom. Di sini kamu bisa bereksperimen kimia dengan aman, tanpa takut salah campur.' },
  { title: 'Lab 3D', text: 'Pilih percobaan di menu "Mau bikin apa?", lalu ikuti langkah yang menyala kuning. Mau bebas? Pilih Mode bebas.' },
  { title: 'Materi & kuis', text: '26 bab kimia SMA. Mulai dengan pre-test singkat, baca materinya, lalu kerjakan kuis. Soalnya diacak setiap kali.' },
  { title: 'Kumpulkan XP & badge', text: 'Setiap reaksi baru, kuis, dan praktikum memberi XP. Masuk lewat Profil supaya progresmu tersimpan di semua perangkat.' },
  { title: 'Atur sesukamu', text: 'Tombol ⚙️ di kanan atas: grafis rendah untuk HP, teks lebih besar, kurangi gerakan, atau matikan suara.' },
]

export default function Tutorial() {
  const { tutorialSeen, set } = useSettings()
  const [step, setStep] = useState(0)
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!tutorialSeen) ref.current?.showModal()
  }, [tutorialSeen])
  const close = () => {
    set({ tutorialSeen: true })
    ref.current?.close()
    setStep(0)
  }
  const s = STEPS[step]
  return (
    <dialog ref={ref} className="settings tutorial" aria-labelledby="tutorial-title" onCancel={close}>
      <p className="chapter-no">{step + 1} / {STEPS.length}</p>
      <h2 id="tutorial-title">{s.title}</h2>
      <Mascot say={s.text} size={100} />
      <div className="account-row">
        <button onClick={close}>Lewati</button>
        {step < STEPS.length - 1 ? (
          <button className="btn-orange" onClick={() => setStep(step + 1)}>Lanjut</button>
        ) : (
          <a className="btn btn-orange" href="/lab" onClick={close}>Mulai eksperimen</a>
        )}
      </div>
    </dialog>
  )
}
