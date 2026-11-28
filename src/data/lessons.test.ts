import katex from 'katex'
import 'katex/contrib/mhchem'
import { describe, expect, it } from 'vitest'
import { lessons } from './lessons'
import reactions from './reactions.json'
import { scientists } from './scientists'

describe('lesson content', () => {
  it('has 26 chapters with a question bank of at least 10, valid answers and known scientists', () => {
    expect(lessons.map((l) => l.no)).toEqual(Array.from({ length: 26 }, (_, i) => i + 1))
    for (const l of lessons) {
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(10)
      expect(new Set(l.quiz.map((q) => q.q)).size, `${l.slug} duplicate question`).toBe(l.quiz.length)
      for (const q of l.quiz) expect(new Set(q.options).size, q.q).toBe(q.options.length)
      for (const q of l.quiz) expect(q.options[q.answer]).toBeDefined()
      for (const id of l.scientists ?? []) expect(scientists[id]).toBeDefined()
    }
  })

  it('renders every equation with mhchem', () => {
    const all = [...lessons.flatMap((l) => l.sections.flatMap((s) => s.ce ?? [])), ...reactions.map((r) => r.equation)]
    const bad = all.filter((c) => katex.renderToString(`\\ce{${c}}`, { throwOnError: false, strict: 'ignore' }).includes('katex-error'))
    expect(bad).toEqual([])
  })
})
