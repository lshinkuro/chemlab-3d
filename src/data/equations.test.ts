import { describe, expect, it } from 'vitest'
import { check, PUZZLES } from './equations'

describe('equation puzzles', () => {
  it('every stored answer balances and is in lowest terms', () => {
    for (const p of PUZZLES) expect(check(p, p.answer), p.id).toBe('benar')
  })
  it('spots unbalanced and reducible answers', () => {
    const air = PUZZLES[0]
    expect(check(air, [1, 1, 1])).toBe('salah')
    expect(check(air, [4, 2, 4])).toBe('sederhanakan')
    expect(check(air, [0, 1, 2])).toBe('salah')
  })
})
