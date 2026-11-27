import { describe, expect, it } from 'vitest'
import { chargeLabel, describeAtom, shells } from './atom'

describe('atom', () => {
  it('fills Bohr shells', () => {
    expect(shells(6)).toEqual([2, 4])
    expect(shells(11)).toEqual([2, 8, 1])
    expect(shells(20)).toEqual([2, 8, 8, 2])
  })

  it('describes C-12, C-14 and Mg2+', () => {
    expect(describeAtom(6, 6, 6)).toMatchObject({ massNumber: 12, charge: 0, stable: true })
    expect(describeAtom(6, 8, 6).stable).toBe(false)
    expect(chargeLabel(describeAtom(12, 12, 10).charge)).toBe('2+')
  })
})
