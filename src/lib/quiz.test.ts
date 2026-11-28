import { describe, expect, it } from 'vitest'
import { lessons } from '../data/lessons'
import { drawQuiz, QUIZ_SIZE } from './quiz'

describe('quiz draw', () => {
  it('keeps every answer pointing at the same correct text after shuffling', () => {
    for (const l of lessons) {
      const correct = new Map(l.quiz.map((q) => [q.q, q.options[q.answer]]))
      for (let i = 0; i < 20; i++) {
        const drawn = drawQuiz(l.quiz)
        expect(drawn).toHaveLength(QUIZ_SIZE)
        expect(new Set(drawn.map((q) => q.q)).size).toBe(QUIZ_SIZE)
        for (const q of drawn) expect(q.options[q.answer]).toBe(correct.get(q.q))
      }
    }
  })

  it('actually varies between attempts', () => {
    const bank = lessons[0].quiz
    const sets = new Set(Array.from({ length: 30 }, () => drawQuiz(bank).map((q) => q.q).sort().join('|')))
    expect(sets.size).toBeGreaterThan(5)
  })
})
