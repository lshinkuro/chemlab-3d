import { useEffect } from 'react'
import { scientists } from '../data/scientists'
import Scientist from './Scientist'
import { canSpeak, speak, stopSpeaking, useVoice } from '../lib/voice'

// Prof. Atom with a speech bubble. Bubble text changes = a new tip, announced to screen readers.
// With `speak`, every new tip is also read aloud and a 🔊 button replays it.
export default function Mascot({ say, size = 110, speak: talk = false }: { say: string; size?: number; speak?: boolean }) {
  const speaking = useVoice((s) => s.speaking)
  useEffect(() => {
    if (talk) speak(say)
  }, [talk, say])
  useEffect(() => (talk ? stopSpeaking : undefined), [talk])
  return (
    <div className={`mascot ${talk && speaking ? 'talking' : ''}`}>
      <Scientist look={scientists.prof.look} size={size} title="Prof. Atom" />
      <p className="bubble" aria-live="polite" key={say}>
        {say}
        {talk && canSpeak && (
          <button className="replay" aria-label="Dengarkan lagi" title="Dengarkan lagi" onClick={() => speak(say)}>🔊</button>
        )}
      </p>
    </div>
  )
}
