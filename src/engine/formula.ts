import { chemicals, type Reaction } from './reactionEngine'

// Handles groups like (NO3)2 and [Fe(SCN)]Cl2, and hydrates like CuSO4*5H2O.
export function parseFormula(f: string): Record<string, number> {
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

// Atom counts per element on one side of a reaction (coefficients applied).
export function countAtoms(side: Record<string, number>): Record<string, number> {
  const atoms: Record<string, number> = {}
  for (const [id, coef] of Object.entries(side)) {
    const chem = chemicals[id]
    if (!chem) throw new Error(`Bahan tidak dikenal: ${id}`)
    for (const [el, n] of Object.entries(parseFormula(chem.formula))) atoms[el] = (atoms[el] ?? 0) + n * coef
  }
  return atoms
}

export function isBalanced(r: Pick<Reaction, 'reactants' | 'products'>): boolean {
  const a = countAtoms(r.reactants)
  const b = countAtoms(r.products)
  return Object.keys({ ...a, ...b }).every((el) => Math.abs((a[el] ?? 0) - (b[el] ?? 0)) < 1e-9)
}
