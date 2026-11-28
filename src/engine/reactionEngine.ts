// Pure TS reaction engine: no React, no three.js. Input = container + action, output = new container + effects.
import chemicalsData from '../data/chemicals.json'
import reactionsData from '../data/reactions.json'

export type Chemical = {
  id: string
  name: string
  formula: string
  state: 'aq' | 'l' | 's' | 'g'
  shelf?: string // shelf section; absent = product only
  color?: string
  acid?: number // H⁺ per formula unit (strong acid)
  base?: number // OH⁻ per formula unit (strong base)
  ka?: number
  kb?: number
  indicator?: [number, string][] // [from pH, colour], ascending
  pourMl?: number
  pourMol?: number
  hazards?: string[]
}

export type Effect =
  | { type: 'bubbles'; gas: string }
  | { type: 'precipitate'; color: string }
  | { type: 'explosion' }
  | { type: 'foam'; color: string }
  | { type: 'smoke'; color: string }
  | { type: 'temperature'; delta: number }

export type Reaction = {
  id: string
  name: string
  reactants: Record<string, number>
  products: Record<string, number>
  conditions?: { minTemp?: number; catalyst?: string; needsWater?: boolean }
  equation: string
  type: string
  deltaH: number | null // kJ per mol of reaction as written
  effects: Effect[]
  explanation: string
  simplified?: boolean
  noBalance?: boolean
  rarity: string
  source?: string // where the equation / ΔH comes from
}

export type Container = { contents: Record<string, number>; volumeMl: number; tempC: number }

export type MixResult = { container: Container; reactions: Reaction[]; effects: Effect[] }

export const ROOM_TEMP = 25
const EPS = 1e-9
const WATER_HEAT_CAPACITY = 4.18 // J/(g·°C), solution treated as water

export const chemicals: Record<string, Chemical> = Object.fromEntries(
  (chemicalsData as Chemical[]).map((c) => [c.id, c]),
)
// Array order = priority when several reactions are possible.
export const reactions = reactionsData as unknown as Reaction[]

export const emptyContainer = (): Container => ({ contents: {}, volumeMl: 0, tempC: ROOM_TEMP })

const canRun = (r: Reaction, c: Container) =>
  Object.keys(r.reactants).every((k) => (c.contents[k] ?? 0) > EPS) &&
  (!r.conditions?.catalyst || (c.contents[r.conditions.catalyst] ?? 0) > EPS) &&
  (!r.conditions?.minTemp || c.tempC >= r.conditions.minTemp) &&
  (!r.conditions?.needsWater || c.volumeMl > 0)

// Run every possible reaction until nothing changes. A product can trigger another reaction
// (Na + H2O -> NaOH, then NaOH + HCl), so loop. Cap guards bad data.
function react(c: Container): Omit<MixResult, 'container'> {
  const happened: Reaction[] = []
  const effects: Effect[] = []
  for (let i = 0; i < 12; i++) {
    const r = reactions.find((r) => canRun(r, c))
    if (!r) break
    const extent = Math.min(...Object.entries(r.reactants).map(([k, coef]) => c.contents[k] / coef)) // limiting reagent
    for (const [k, coef] of Object.entries(r.reactants)) {
      c.contents[k] -= coef * extent
      if (c.contents[k] < EPS) delete c.contents[k]
    }
    for (const [k, coef] of Object.entries(r.products)) {
      if (chemicals[k]?.state === 'g') continue // gas escapes the beaker
      c.contents[k] = (c.contents[k] ?? 0) + coef * extent
    }
    if (r.deltaH !== null && c.volumeMl > 0) {
      // q = m·c·ΔT, with q = -ΔH·n
      const delta = (-r.deltaH * 1000 * extent) / (c.volumeMl * WATER_HEAT_CAPACITY)
      c.tempC = Math.min(100, c.tempC + delta) // water boils off at 100 °C
      effects.push({ type: 'temperature', delta })
    }
    if (!happened.includes(r)) happened.push(r)
    effects.push(...r.effects)
  }
  return { reactions: happened, effects }
}

const clone = (c: Container): Container => ({ ...c, contents: { ...c.contents } })

// scale < 1 pours a fraction, e.g. 0.1 = a 1 mL drop from a 10 mL pour.
export function pour(container: Container, id: string, scale = 1): MixResult {
  const chem = chemicals[id]
  if (!chem?.pourMol) throw new Error(`Bahan tidak bisa dituang: ${id}`)
  const addMl = (chem.pourMl ?? 0) * scale
  const c = clone(container)
  c.volumeMl = container.volumeMl + addMl
  if (c.volumeMl > 0) c.tempC = (container.tempC * container.volumeMl + ROOM_TEMP * addMl) / c.volumeMl
  c.contents[id] = (c.contents[id] ?? 0) + chem.pourMol * scale
  return { container: c, ...react(c) }
}

// Hot plate: liquids stop at the boiling point, dry solids keep heating.
export function heat(container: Container, deltaC = 20): MixResult {
  const c = clone(container)
  c.tempC = c.volumeMl > 0 ? Math.min(100, c.tempC + deltaC) : Math.min(400, c.tempC + deltaC)
  return { container: c, ...react(c) }
}

// shortcut: weak acids/bases use √(Ka·C) and only when strong acid/base is ~0 (no buffer maths); add Henderson–Hasselbalch for buffers.
export function pH(c: Container): number | null {
  if (c.volumeMl <= 0) return null
  const L = c.volumeMl / 1000
  let netH = 0
  let weakA = 0
  let weakB = 0
  for (const [id, mol] of Object.entries(c.contents)) {
    const ch = chemicals[id]
    if (!ch) continue
    netH += mol * ((ch.acid ?? 0) - (ch.base ?? 0))
    if (ch.ka) weakA += ch.ka * (mol / L)
    if (ch.kb) weakB += ch.kb * (mol / L)
  }
  let conc = netH / L
  if (Math.abs(conc) < 1e-6) conc = Math.sqrt(weakA) - Math.sqrt(weakB)
  if (Math.abs(conc) < 1e-7) return 7
  const value = conc > 0 ? -Math.log10(conc) : 14 + Math.log10(-conc)
  return Math.min(14, Math.max(0, value))
}

const WATER_COLOR = '#d6ecff'

function blend(parts: [string, number][], fallback: string): string {
  const total = parts.reduce((s, [, w]) => s + w, 0)
  if (total <= 0) return fallback
  const rgb = [0, 0, 0]
  for (const [hex, w] of parts) {
    const n = parseInt(hex.slice(1), 16)
    rgb[0] += ((n >> 16) & 255) * w
    rgb[1] += ((n >> 8) & 255) * w
    rgb[2] += (n & 255) * w
  }
  return '#' + rgb.map((v) => Math.round(v / total).toString(16).padStart(2, '0')).join('')
}

export function liquidColor(c: Container): string {
  const p = pH(c)
  if (p !== null) {
    for (const id of Object.keys(c.contents)) {
      const stops = chemicals[id]?.indicator
      const stop = stops?.filter(([from]) => p >= from).at(-1)
      if (stop) return stop[1]
    }
  }
  const colored = Object.entries(c.contents)
    .filter(([id]) => chemicals[id]?.state === 'aq' && chemicals[id]?.color)
    .map(([id, mol]) => [chemicals[id].color!, mol] as [string, number])
  return colored.length ? blend(colored, WATER_COLOR) : WATER_COLOR
}

export function solids(c: Container): { color: string; mol: number } {
  const parts = Object.entries(c.contents)
    .filter(([id]) => chemicals[id]?.state === 's')
    .map(([id, mol]) => [chemicals[id].color ?? '#ffffff', mol] as [string, number])
  return { color: blend(parts, '#ffffff'), mol: parts.reduce((s, [, m]) => s + m, 0) }
}
