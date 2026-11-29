import katex from 'katex'
import 'katex/contrib/mhchem'
import { describe, expect, it } from 'vitest'
import { CASES, starsFor } from './cases'
import { lessons } from './lessons'

describe('detective cases', () => {
  it('every sample has a result for every test, and answers, lessons and equations are valid', () => {
    for (const c of CASES) {
      for (const s of c.samples) for (const t of c.tests) expect(c.results[s.id]?.[t.id], `${c.id} ${s.id} ${t.id}`).toBeDefined()
      expect(c.options[c.answer], c.id).toBeDefined()
      expect(c.par, c.id).toBeLessThanOrEqual(c.budget)
      expect(c.budget, c.id).toBeLessThan(c.samples.length * c.tests.length) // the budget must force choices
      expect(lessons.some((l) => l.slug === c.lesson), c.id).toBe(true)
      if (c.ce) expect(katex.renderToString(`\\ce{${c.ce}}`, { throwOnError: false })).not.toContain('katex-error')
    }
  })
  it('scores stars by tests used and wrong accusations', () => {
    const c = CASES[0]
    expect(starsFor(c, c.par, 0)).toBe(3)
    expect(starsFor(c, c.par + 1, 0)).toBe(2)
    expect(starsFor(c, 1, 1)).toBe(1)
  })
})
