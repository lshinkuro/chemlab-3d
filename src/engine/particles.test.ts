import { describe, expect, it } from 'vitest'
import { count, createSim, seeded, setSize, setTemp, step, type Sim } from './particles'

const run = (s: Sim, seconds: number) => {
  for (let t = 0; t < seconds; t += 1 / 60) step(s, 1 / 60)
  return count(s)
}
// average over a few seeds so one lucky run cannot pass the test
const avg = (make: (seed: number) => Sim, seconds: number, pick: (c: ReturnType<typeof count>) => number) =>
  [1, 2, 3, 4].map((seed) => pick(run(make(seed), seconds))).reduce((a, b) => a + b) / 4

describe('particle simulation', () => {
  it('conserves atoms: every product uses one A and one B', () => {
    const s = createSim('laju', 40, 400, seeded(7))
    const c = run(s, 5)
    expect(c.a + c.ab).toBe(40)
    expect(c.b + c.ab).toBe(40)
  })

  it('reacts faster when hotter, and faster with a catalyst', () => {
    const at = (temp: number, catalyst = false) => avg((seed) => {
      const s = createSim('laju', 40, temp, seeded(seed))
      s.catalyst = catalyst
      return s
    }, 4, (c) => c.ab)
    const cold = at(300), hot = at(500), cat = at(300, true)
    expect(hot).toBeGreaterThan(cold * 1.5)
    expect(cat).toBeGreaterThan(cold * 1.5)
  })

  it('equilibrium follows Le Chatelier: heat favours NO₂, a smaller box favours N₂O₄', () => {
    const settle = (temp: number, size = 2) => avg((seed) => {
      const s = createSim('setimbang', 80, temp, seeded(seed))
      setSize(s, size)
      return s
    }, 12, (c) => c.a / 80)
    const cool = settle(300), warm = settle(380), squeezed = settle(300, 1.3)
    expect(warm).toBeGreaterThan(cool + 0.15)
    expect(squeezed).toBeLessThan(cool - 0.05)
  })

  it('rescales speeds when the temperature changes', () => {
    const s = createSim('laju', 10, 300, seeded(1))
    const before = Math.hypot(...s.vel)
    setTemp(s, 1200)
    expect(Math.hypot(...s.vel) / before).toBeCloseTo(2, 5)
  })
})
