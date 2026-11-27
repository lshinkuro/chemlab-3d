import { describe, expect, it } from 'vitest'
import { chemicals, emptyContainer, heat, liquidColor, pH, pour, reactions, solids, type Container } from './reactionEngine'

const pourAll = (...ids: string[]) => {
  let c: Container = emptyContainer()
  const all = []
  for (const id of ids) {
    const r = pour(c, id)
    c = r.container
    all.push(...r.reactions)
  }
  return { c, reactions: all }
}

describe('reactionEngine', () => {
  it('neutralizes HCl + NaOH, warms by ~6.9 °C, pH 7', () => {
    const { c, reactions } = pourAll('HCl', 'NaOH')
    expect(reactions.map((r) => r.id)).toEqual(['neutralization-hcl-naoh'])
    expect(c.contents.HCl).toBeUndefined()
    expect(c.contents.NaCl).toBeCloseTo(0.01)
    expect(c.tempC).toBeCloseTo(25 + 573 / (20 * 4.18), 1)
    expect(pH(c)).toBe(7)
  })

  it('uses the limiting reagent and leaves the excess', () => {
    const { c } = pourAll('HCl', 'HCl', 'NaOH')
    expect(c.contents.HCl).toBeCloseTo(0.01)
    expect(pH(c)).toBeCloseTo(-Math.log10(0.01 / 0.03), 5)
  })

  it('forms a yellow PbI2 precipitate with 1:2 stoichiometry', () => {
    const { c } = pourAll('PbNO32', 'KI', 'KI')
    expect(c.contents.PbI2).toBeCloseTo(0.01)
    expect(c.contents.PbNO32).toBeUndefined()
    expect(solids(c).color).toBe('#f5c518')
  })

  it('lets gas escape', () => {
    const { c } = pourAll('Na2CO3', 'HCl', 'HCl')
    expect(c.contents.CO2).toBeUndefined()
    expect(c.contents.NaCl).toBeCloseTo(0.02)
  })

  it('chains reactions: Na + water makes NaOH, which then neutralizes HCl', () => {
    const { c, reactions } = pourAll('HCl', 'Na', 'H2O')
    expect(reactions.map((r) => r.id)).toEqual(['alkali-na-h2o', 'neutralization-hcl-naoh'])
    expect(c.contents.Na).toBeUndefined()
  })

  it('does nothing visible for non-reacting mixes', () => {
    const { reactions } = pourAll('NaCl', 'KI')
    expect(reactions).toEqual([])
  })

  it('turns phenolphthalein pink only in base', () => {
    expect(liquidColor(pourAll('HCl', 'PP').c)).not.toBe('#ff4fa3')
    expect(liquidColor(pourAll('NaOH', 'PP').c)).toBe('#ff4fa3')
  })

  it('heats dry blue vitriol into white anhydrous CuSO4, and water turns it blue again', () => {
    let c = pour(emptyContainer(), 'CuSO45H2O').container
    const seen: string[] = []
    for (let i = 0; i < 5; i++) {
      const r = heat(c)
      c = r.container
      seen.push(...r.reactions.map((x) => x.id))
    }
    expect(seen).toContain('dehydrate-terusi')
    expect(solids(c).color).toBe('#f1f1f1')
    const wet = pour(c, 'H2O')
    expect(wet.reactions.map((r) => r.id)).toEqual(['dissolve-cuso4-anhydrous'])
  })

  it('needs the KI catalyst for elephant toothpaste and keeps the catalyst', () => {
    expect(pourAll('H2O2').reactions).toEqual([])
    const { c, reactions } = pourAll('H2O2', 'KI')
    expect(reactions.map((r) => r.id)).toEqual(['elephant-toothpaste'])
    expect(c.contents.KI).toBeCloseTo(0.01)
  })

  it('warms water with NaOH pellets and cools it with NH4Cl', () => {
    expect(pourAll('H2O', 'H2O', 'NaOHs').c.tempC).toBeGreaterThan(45)
    expect(pourAll('H2O', 'H2O', 'NH4Cl').c.tempC).toBeLessThan(18)
  })

  it('computes weak-acid pH and purple cabbage colours', () => {
    expect(pH(pourAll('CH3COOH').c)).toBeCloseTo(2.37, 1)
    expect(liquidColor(pourAll('HCl', 'Kubis').c)).toBe('#e8174a')
    expect(liquidColor(pourAll('NaOH', 'Kubis').c)).toBe('#fcc419')
  })

  it('caps solution temperature at the boiling point', () => {
    let c = pour(emptyContainer(), 'H2O').container
    for (let i = 0; i < 10; i++) c = heat(c).container
    expect(c.tempC).toBe(100)
  })

  // Data validation: every reaction must balance atom-for-atom.
  it.each(reactions.filter((r) => !r.noBalance).map((r) => [r.id, r] as const))('%s is balanced', (_, r) => {
    const count = (side: Record<string, number>) => {
      const atoms: Record<string, number> = {}
      for (const [id, coef] of Object.entries(side)) {
        for (const [el, n] of Object.entries(parseFormula(chemicals[id].formula))) {
          atoms[el] = (atoms[el] ?? 0) + n * coef
        }
      }
      return atoms
    }
    expect(count(r.products)).toEqual(count(r.reactants))
  })
})

// Handles groups like (NO3)2 and [Fe(SCN)]Cl2, and hydrates like CuSO4*5H2O.
function parseFormula(f: string): Record<string, number> {
  const total: Record<string, number> = {}
  for (const part of f.split('*')) {
    const [, k, rest] = part.match(/^(\d*)(.*)$/)!
    for (const [el, n] of Object.entries(parseGroup(rest))) total[el] = (total[el] ?? 0) + n * (k ? Number(k) : 1)
  }
  return total
}

function parseGroup(f: string): Record<string, number> {
  const stack: Record<string, number>[] = [{}]
  const re = /([A-Z][a-z]?|[([]|[)\]])(\d*)/g
  for (const [, tok, num] of f.matchAll(re)) {
    const n = num ? Number(num) : 1
    if (tok === '(' || tok === '[') stack.push({})
    else if (tok === ')' || tok === ']') {
      const group = stack.pop()!
      for (const [el, k] of Object.entries(group)) stack.at(-1)![el] = (stack.at(-1)![el] ?? 0) + k * n
    } else stack.at(-1)![tok] = (stack.at(-1)![tok] ?? 0) + n
  }
  return stack[0]
}
