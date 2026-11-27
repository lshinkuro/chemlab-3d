import { describe, expect, it } from 'vitest'
import { electronConfig, periodic, shellsOf } from './periodic'

const el = (s: string) => periodic.find((e) => e.symbol === s)!

describe('periodic table data', () => {
  it('has 118 unique grid cells', () => {
    expect(periodic).toHaveLength(118)
    expect(new Set(periodic.map((e) => `${e.row},${e.col}`)).size).toBe(118)
  })

  it('places elements in the right group and period', () => {
    expect(el('Na')).toMatchObject({ period: 3, group: 1 })
    expect(el('Fe')).toMatchObject({ period: 4, group: 8, block: 'd' })
    expect(el('Hf')).toMatchObject({ period: 6, group: 4 })
    expect(el('Rn')).toMatchObject({ period: 6, group: 18 })
    expect(el('Og')).toMatchObject({ period: 7, group: 18 })
    expect(el('Ce')).toMatchObject({ group: null, row: 9, block: 'f' })
  })

  it('writes electron configurations, including exceptions', () => {
    expect(electronConfig(26).short).toBe('[Ar] 3d⁶ 4s²')
    expect(electronConfig(29).short).toBe('[Ar] 3d¹⁰ 4s¹')
    expect(electronConfig(17).short).toBe('[Ne] 3s² 3p⁵')
    expect(shellsOf(26)).toEqual([2, 8, 14, 2])
    expect(shellsOf(118).reduce((a, b) => a + b)).toBe(118)
  })
})
