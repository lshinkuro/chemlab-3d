import { useEffect, useState } from 'react'
import { advance, type Step } from '../data/guides'
import type { Container } from '../engine/reactionEngine'
import { useLab, type LabEvent } from '../stores/labStore'
import { speak, stopSpeaking } from '../lib/voice'

// Walks the steps in order: each step's check sees the events since the previous step was completed.
export function useGuide(steps: Step[], done?: (events: LabEvent[], c: Container) => boolean) {
  const log = useLab((s) => s.log)
  const container = useLab((s) => s.container)
  const [start] = useState(() => useLab.getState().log.length)
  const [marks, setMarks] = useState<number[]>([]) // log length when each step finished

  useEffect(() => useLab.getState().reset(), []) // every guide starts with a clean beaker

  useEffect(() => {
    const next = advance(steps, log, container, marks, start)
    if (next.length !== marks.length) setMarks(next)
  }, [log, container, marks, steps, start])

  const events = log.slice(start)
  const finished = marks.length === steps.length || !!done?.(events, container)
  return {
    current: finished ? steps.length : marks.length,
    finished,
    events,
    completeManual: () => setMarks((m) => [...m, useLab.getState().log.length]),
    target: finished ? undefined : steps[marks.length]?.target,
  }
}

export default function GuidePanel({
  title,
  steps,
  current,
  finished,
  completeManual,
  doneText,
}: {
  title: string
  steps: Step[]
  current: number
  finished: boolean
  completeManual: () => void
  doneText: string
}) {
  const step = steps[current]
  // Read the current step aloud (with the title on the first one) so the practicum explains itself.
  const line = finished ? doneText : `${current === 0 ? `${title}. ` : ''}Langkah ${current + 1}. ${step?.text ?? ''}. ${step?.hint ?? ''}`
  useEffect(() => speak(line), [line])
  useEffect(() => stopSpeaking, [])
  return (
    <div className="guide">
      <h2>{title}</h2>
      <div className="guide-bar" aria-hidden>
        <span style={{ width: `${(current / steps.length) * 100}%` }} />
      </div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={i} className={i < current ? 'done' : i === current ? 'now' : ''} aria-current={i === current ? 'step' : undefined}>
            {s.text}
          </li>
        ))}
      </ol>
      {!finished && step?.hint && <p className="hint">💡 {step.hint}</p>}
      {!finished && step?.manual && (
        <button className="btn-orange" onClick={completeManual}>✅ Sudah dipakai</button>
      )}
      {finished && <p className="observe">🎉 {doneText}</p>}
    </div>
  )
}
