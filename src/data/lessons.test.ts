import katex from 'katex'
import 'katex/contrib/mhchem'
import { describe, expect, it } from 'vitest'
import { chapterNo, KULIAH, lessons } from './lessons'
import reactions from './reactions.json'
import { scientists } from './scientists'

describe('lesson content', () => {
  it('has 26 chapters with a question bank of at least 10, valid answers and known scientists', () => {
    expect(lessons.map((l) => l.no)).toEqual(Array.from({ length: lessons.length }, (_, i) => i + 1))
    expect(lessons.length).toBeGreaterThanOrEqual(29)
    for (const l of lessons) {
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(10)
      expect(new Set(l.quiz.map((q) => q.q)).size, `${l.slug} duplicate question`).toBe(l.quiz.length)
      for (const q of l.quiz) expect(new Set(q.options).size, q.q).toBe(q.options.length)
      for (const q of l.quiz) expect(q.options[q.answer]).toBeDefined()
      for (const id of l.scientists ?? []) expect(scientists[id]).toBeDefined()
    }
  })

  it('every chapter is complete: 20+ questions, worked examples, summary, glossary', () => {
    for (const l of lessons) {
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(20)
      expect(l.sections.filter((s) => s.kind === 'contoh').length, `${l.slug} worked examples`).toBeGreaterThanOrEqual(2)
      expect(l.sections.some((s) => s.kind === 'rangkuman'), `${l.slug} summary`).toBe(true)
      expect(l.sections.some((s) => s.kind === 'glosarium'), `${l.slug} glossary`).toBe(true)
      for (const s of l.sections.filter((x) => x.kind === 'glosarium')) for (const line of s.text) expect(line, l.slug).toMatch(/^[^:]+: .+/)
      for (const s of l.sections.filter((x) => x.kind === 'contoh')) expect(s.text.length, s.title).toBeGreaterThanOrEqual(2)
    }
  })

  it('numbers the university chapters KD 1, KD 2, … after the school chapters', () => {
    const kd = lessons.filter((l) => l.kelas === KULIAH)
    expect(kd.length).toBeGreaterThanOrEqual(12)
    expect(kd.map(chapterNo)).toEqual(kd.map((_, i) => `KD ${i + 1}`))
    expect(Math.min(...kd.map((l) => l.no))).toBeGreaterThan(Math.max(...lessons.filter((l) => l.kelas !== KULIAH).map((l) => l.no)))
  })

  it('renders every equation with mhchem', () => {
    const all = [...lessons.flatMap((l) => l.sections.flatMap((s) => s.ce ?? [])), ...reactions.map((r) => r.equation)]
    const bad = all.filter((c) => katex.renderToString(`\\ce{${c}}`, { throwOnError: false, strict: 'ignore' }).includes('katex-error'))
    expect(bad).toEqual([])
  })
})
