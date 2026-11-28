import { useState } from 'react'
import { trivia, TRIVIA_CATEGORIES, type Trivia, type TriviaCategory } from '../data/trivia'
import { useT } from '../lib/i18n'
import { sfx } from '../lib/sound'
import { canSpeak, speak } from '../lib/voice'
import Equation from './Equation'
import Mascot from './Mascot'

function Card({ item, featured }: { item: Trivia; featured?: boolean }) {
  return (
    <article className={`trivia-card cat-${item.category} ${featured ? 'featured' : ''}`}>
      <header>
        <span className="trivia-emoji" aria-hidden>{item.emoji}</span>
        <h3>{item.title}</h3>
        {canSpeak && (
          <button className="replay" onClick={() => speak(`${item.title}. ${item.text} ${item.safety ?? ''}`)} aria-label={`Dengarkan: ${item.title}`}>🔊</button>
        )}
      </header>
      <p>{item.text}</p>
      {item.ce && <p className="trivia-ce" tabIndex={0}><Equation ce={item.ce} /></p>}
      {item.safety && <p className="trivia-safety">⚠️ {item.safety}</p>}
    </article>
  )
}

export default function TriviaPage() {
  const t = useT()
  const [cat, setCat] = useState<TriviaCategory | null>(null)
  const [pick, setPick] = useState<Trivia | null>(null)
  const shown = trivia.filter((x) => !cat || x.category === cat)

  const random = () => {
    const pool = shown.filter((x) => x !== pick)
    const next = pool[Math.floor(Math.random() * pool.length)]
    if (!next) return
    setPick(next)
    sfx.sparkle()
    speak(`${next.title}. ${next.text}`)
  }

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>{t('Serba-serbi Kimia')}</h1>
          <p>{t('Sejarah, fakta unik, campuran seru, trik sehari-hari, sampai ide usaha dari bahan kimia sederhana.')}</p>
        </div>
        <Mascot say={pick ? pick.title : 'Tahukah kamu? Tekan tombol fakta acak dan aku ceritakan satu!'} size={90} />
      </div>

      <div className="trivia-bar">
        <div className="seg" role="group" aria-label={t('Kategori')}>
          <button aria-pressed={!cat} onClick={() => setCat(null)}>{t('Semua')}</button>
          {TRIVIA_CATEGORIES.map((c) => (
            <button key={c.id} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.icon} {t(c.label)}</button>
          ))}
        </div>
        <button onClick={random}>🎲 {t('Fakta acak')}</button>
      </div>

      {cat === 'bisnis' && (
        <p className="hint">💰 {t('Sebelum menjual, uji produk dalam jumlah kecil, beri label bahan, dan urus izin (PIRT, BPOM, atau PKRT) sesuai jenis produknya.')}</p>
      )}
      {pick && <Card key={pick.id} item={pick} featured />}

      <div className="trivia-grid">
        {shown.map((x) => <Card key={x.id} item={x} />)}
      </div>
    </div>
  )
}
