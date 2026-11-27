import { describe, expect, it } from 'vitest'
import { buildChain, diamond, fullerene, PRESETS } from './molecules'

const count = (m: { atoms: { el: string }[] }, el: string) => m.atoms.filter((a) => a.el === el).length

describe('molecules', () => {
  it('builds and names straight-chain hydrocarbons', () => {
    const butena = buildChain(4, 2, 3)
    expect(butena.name).toBe('1-butena') // lowest locant
    expect(butena.formula).toBe('C4H8')
    expect(count(butena.molecule, 'H')).toBe(8)
    expect(buildChain(2, 3, 1).formula).toBe('C2H2')
    expect(buildChain(8, 1, 1).name).toBe('oktana')
  })

  it('adds the right number of hydrogens to presets', () => {
    const h = Object.fromEntries(PRESETS.map((p) => [p.id, count(p.molecule, 'H')]))
    expect(h).toMatchObject({ metana: 4, etanol: 6, 'asam-asetat': 4, benzena: 6, co2: 0, metilamina: 5 })
  })

  it('makes C60 with 60 atoms and 90 bonds, diamond with 4 bonds per inner atom', () => {
    const c60 = fullerene()
    expect(c60.atoms).toHaveLength(60)
    expect(c60.bonds).toHaveLength(90)
    const d = diamond()
    const degree = d.atoms.map((_, i) => d.bonds.filter((b) => b.a === i || b.b === i).length)
    expect(Math.max(...degree)).toBe(4)
  })
})
