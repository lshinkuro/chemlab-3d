import elementsData from '../data/elements.json'

export type Element = { number: number; symbol: string; name: string; latinName?: string; stableNeutrons: number[] }
export const elements = elementsData as Element[]
export const MAX_Z = elements.length

// Bohr shells as taught in SMA (valence shell holds at most 8). Valid for the first 20 elements.
export function shells(electrons: number): number[] {
  const caps = [2, 8, 8, 2]
  const out: number[] = []
  let left = electrons
  for (const cap of caps) {
    if (left <= 0) break
    out.push(Math.min(cap, left))
    left -= cap
  }
  return out
}

export function describeAtom(p: number, n: number, e: number) {
  const el = p > 0 ? elements[p - 1] : undefined
  return {
    element: el,
    massNumber: p + n,
    charge: p - e,
    stable: el ? el.stableNeutrons.includes(n) : false,
    shells: shells(e),
  }
}

export function chargeLabel(charge: number): string {
  if (charge === 0) return ''
  const sign = charge > 0 ? '+' : '−'
  return Math.abs(charge) === 1 ? sign : `${Math.abs(charge)}${sign}`
}
