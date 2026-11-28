import { useEffect, useState, type CSSProperties } from 'react'
import { useSettings } from '../stores/settingsStore'

const COLORS = ['var(--grape)', 'var(--mint)', 'var(--orange)', 'var(--bubble)', 'var(--lemon)', 'var(--sky)']

// CSS-only burst; re-fires whenever `fire` changes to a new truthy value.
export default function Confetti({ fire }: { fire: unknown }) {
  const reduce = useSettings((s) => s.reduceMotion)
  const [pieces, setPieces] = useState<CSSProperties[] | null>(null)
  useEffect(() => {
    if (!fire || reduce) return
    setPieces(
      Array.from({ length: 40 }, (_, i) => ({
        left: `${Math.random() * 100}%`,
        background: COLORS[i % COLORS.length],
        animationDelay: `${Math.random() * 0.4}s`,
        animationDuration: `${1.6 + Math.random()}s`,
        ['--drift' as string]: `${(Math.random() - 0.5) * 200}px`,
      })),
    )
    const t = window.setTimeout(() => setPieces(null), 2600)
    return () => window.clearTimeout(t)
  }, [fire, reduce])
  if (!pieces) return null
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((style, i) => <span key={i} style={style} />)}
    </div>
  )
}
