import { describe, expect, it } from 'vitest'
import { useLab } from '../stores/labStore'
import { advance, practicums, recipes, type Step } from './guides'

// A diligent student: always does exactly what the highlighted step asks.
function play(steps: Step[], drop = false) {
  const lab = useLab.getState()
  lab.reset()
  const start = useLab.getState().log.length
  let marks: number[] = []
  for (let guard = 0; guard < 200 && marks.length < steps.length; guard++) {
    const s = useLab.getState()
    marks = advance(steps, s.log, s.container, marks, start)
    const step = steps[marks.length]
    if (!step) break
    if (step.manual) marks = [...marks, s.log.length]
    else if (step.target === 'heat') s.heat()
    else if (step.target === 'reset') s.reset()
    else if (step.target) s.pour(step.target, drop && step.target === 'NaOH' ? 0.1 : 1)
  }
  const s = useLab.getState()
  return { marks: advance(steps, s.log, s.container, marks, start), events: s.log.slice(start), container: s.container }
}

describe('guided recipes', () => {
  it.each(recipes.map((r) => [r.id, r] as const))('%s can be completed by following the steps', (_, r) => {
    const { marks, events, container } = play(r.steps)
    expect(marks.length === r.steps.length || r.done(events, container)).toBe(true)
    if (r.reaction) expect(r.done(events, container)).toBe(true)
  })
})

describe('guided practicums', () => {
  it.each(practicums.map((p) => [p.id, p] as const))('%s can be completed', (_, p) => {
    const { marks, events } = play(p.steps, p.id === 'titrasi')
    expect(marks).toHaveLength(p.steps.length)
    expect(p.report(events).length).toBeGreaterThan(0)
  })

  it('calorimetry recovers the −57.3 kJ/mol used by the engine', () => {
    const p = practicums.find((x) => x.id === 'kalorimeter')!
    const { events } = play(p.steps)
    expect(p.report(events).at(-1)![1]).toBe('-57.3 kJ/mol')
  })

  it('titration reaches the end point just past 20 mL NaOH', () => {
    const p = practicums.find((x) => x.id === 'titrasi')!
    const { events } = play(p.steps, true)
    expect(p.report(events)[1][1]).toBe('21.0 mL')
  })
})
