import { scientists } from '../data/scientists'
import Scientist from './Scientist'

// Prof. Atom with a speech bubble. Bubble text changes = a new tip, announced to screen readers.
export default function Mascot({ say, size = 110 }: { say: string; size?: number }) {
  return (
    <div className="mascot">
      <Scientist look={scientists.prof.look} size={size} title="Prof. Atom" />
      <p className="bubble" aria-live="polite" key={say}>
        {say}
      </p>
    </div>
  )
}
