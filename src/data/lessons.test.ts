import katex from 'katex'
import 'katex/contrib/mhchem'
import { describe, expect, it } from 'vitest'
import { chapterNo, COURSES, lessons } from './lessons'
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

  it('numbers each university course from 1 (KD 1…, KO 1…) after the school chapters', () => {
    const school = Math.max(...lessons.filter((l) => !(l.kelas in COURSES)).map((l) => l.no))
    for (const [kelas, c] of Object.entries(COURSES)) {
      const ch = lessons.filter((l) => l.kelas === Number(kelas))
      expect(ch.length, c.code).toBeGreaterThanOrEqual(10)
      expect(ch.map(chapterNo)).toEqual(ch.map((_, i) => `${c.code} ${i + 1}`))
      expect(Math.min(...ch.map((l) => l.no))).toBeGreaterThan(school)
    }
  })

  it('renders every equation with mhchem', () => {
    const all = [...lessons.flatMap((l) => l.sections.flatMap((s) => s.ce ?? [])), ...reactions.map((r) => r.equation)]
    const bad = all.filter((c) => katex.renderToString(`\\ce{${c}}`, { throwOnError: false, strict: 'ignore' }).includes('katex-error'))
    expect(bad).toEqual([])
  })
})
