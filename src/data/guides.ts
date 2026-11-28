import { chemicals, liquidColor, pH, reactions, type Container, type Reaction } from '../engine/reactionEngine'
import type { LabEvent } from '../stores/labStore'
import type { Question } from './lessons'
import practicumData from './practicums.json'
import { EN } from './en'
import { useSettings } from '../stores/settingsStore'

// Guides are stored as plain data (so they can live in a database) and turned into runnable steps here.

// A condition on the lab. All given keys must hold.
export type Check = {
  poured?: string
  totalMl?: [string, number]
  reacted?: string
  empty?: boolean
  color?: string
  has?: string
  pH?: [number, number]
  tempAtLeast?: number
}

export type StepSpec =
  | { safety: true }
  | { reset: true }
  | { pour: string; note?: string; hint?: string; check?: Check } // check defaults to { poured }
  | { text: string; target?: string; hint?: string; check: Check }

// A runnable step. `check` sees only the events since the previous step finished, plus the current beaker.
export type Step = {
  text: string
  hint?: string
  target?: string // shelf id to highlight, or 'heat' / 'reset'
  manual?: boolean // completed by a button (e.g. safety gear)
  check: (events: LabEvent[], c: Container) => boolean
}

const totalMl = (ev: LabEvent[], id: string) => ev.filter((e) => e.id === id).reduce((s, e) => s + (e.ml ?? 0), 0)

export function evaluate(k: Check, ev: LabEvent[], c: Container): boolean {
  const p = pH(c)
  return (
    (!k.poured || ev.some((e) => e.kind === 'pour' && e.id === k.poured)) &&
    (!k.totalMl || totalMl(ev, k.totalMl[0]) >= k.totalMl[1]) &&
    (!k.reacted || ev.some((e) => e.reactions.includes(k.reacted!))) &&
    (!k.empty || Object.keys(c.contents).length === 0) &&
    (!k.color || liquidColor(c) === k.color) &&
    (!k.has || (c.contents[k.has] ?? 0) > 0) &&
    (!k.pH || (p !== null && p >= k.pH[0] && p <= k.pH[1])) &&
    (k.tempAtLeast === undefined || c.tempC >= k.tempAtLeast || ev.some((e) => e.container.tempC >= k.tempAtLeast!))
  )
}

const en = () => useSettings.getState().lang === 'en'

// Generated step texts follow the current language (getters are read at render time).
// shortcut: hand-written step texts and notes in practicums.json stay Indonesian until roadmap F4.
export function toStep(spec: StepSpec): Step {
  if ('safety' in spec) return { get text() { return en() ? 'Put on safety goggles & lab coat 🥽' : 'Pakai kacamata pelindung & jas lab 🥽' }, manual: true, check: () => false }
  if ('reset' in spec) return { get text() { return en() ? 'Empty the beaker with ♻️ Reset' : 'Kosongkan gelas dengan tombol ♻️ Reset' }, target: 'reset', check: (ev, c) => evaluate({ empty: true }, ev, c) }
  if ('pour' in spec) {
    const k = spec.check ?? { poured: spec.pour }
    const id = spec.pour
    return {
      get text() { return en() ? `Pour ${EN.chemicals[id] ?? chemicals[id].name}${(spec.note ?? '').replace('boleh 2×', 'up to 2×').replace('katalis', 'catalyst')}` : `Tuang ${chemicals[id].name}${spec.note ?? ''}` },
      target: id, hint: spec.hint, check: (ev, c) => evaluate(k, ev, c),
    }
  }
  return { text: spec.text, target: spec.target, hint: spec.hint, check: (ev, c) => evaluate(spec.check, ev, c) }
}

// Pure step progression shared by the React hook and the tests: returns the log index where each step finished.
export function advance(steps: Step[], log: LabEvent[], c: Container, marks: number[], start: number): number[] {
  const next = [...marks]
  while (next.length < steps.length) {
    const step = steps[next.length]
    if (step.manual || !step.check(log.slice(next.at(-1) ?? start), c)) break
    next.push(log.length)
  }
  return next
}

// ---------- recipes: one per reaction, generated from the reaction data ----------

export type Recipe = {
  id: string
  title: string
  icon: string
  category: string
  goal: string
  steps: Step[]
  done: (events: LabEvent[], c: Container) => boolean
  reaction?: Reaction
}

function stepsFor(r: Reaction, depth = 0): StepSpec[] {
  const steps: StepSpec[] = []
  for (const [id, coef] of Object.entries(r.reactants)) {
    if (chemicals[id].shelf) steps.push({ pour: id, note: coef > 1 && id !== 'H2O' && id !== 'Na' ? ' (boleh 2×)' : '' })
    else {
      // Not on the shelf: make it first from the reaction that produces it.
      const source = reactions.find((x) => x.products[id] && x.id !== r.id)
      if (source && depth < 2) steps.push(...stepsFor(source, depth + 1))
    }
  }
  if (r.conditions?.needsWater && !steps.some((s) => 'pour' in s && s.pour === 'H2O')) steps.push({ pour: 'H2O' })
  if (r.conditions?.catalyst) steps.push({ pour: r.conditions.catalyst, note: ' (katalis)' })
  const minTemp = r.conditions?.minTemp
  if (minTemp)
    steps.push({
      text: `Panaskan 🔥 sampai ≥ ${minTemp} °C`, // StepSpec text: stays Indonesian (shortcut above)
      hint: minTemp > 100 ? 'Jangan tambahkan air: larutan berair tidak bisa lebih panas dari 100 °C.' : undefined,
      target: 'heat',
      check: { tempAtLeast: minTemp },
    })
  return steps
}

const CATEGORY_ICON: Record<string, string> = {
  'Endapan warna-warni': '🌧️', 'Gas & busa': '🫧', 'Logam & redoks': '🔩', 'Asam & basa': '🍋', 'Panas & dingin': '🌡️',
  'Warna ajaib': '🎨', 'Organik & uji makanan': '🧬',
}

const BY_TYPE: Record<string, string> = {
  pengendapan: 'Endapan warna-warni', amfoter: 'Endapan warna-warni', 'laju reaksi': 'Endapan warna-warni',
  redoks: 'Logam & redoks', netralisasi: 'Asam & basa', pelarutan: 'Panas & dingin', dekomposisi: 'Panas & dingin',
  kesetimbangan: 'Warna ajaib', kompleks: 'Warna ajaib',
  esterifikasi: 'Organik & uji makanan', saponifikasi: 'Organik & uji makanan', 'uji makanan': 'Organik & uji makanan', dehidrasi: 'Organik & uji makanan',
}

function categoryOf(r: Reaction) {
  const byType = BY_TYPE[r.type]
  if (byType === 'Organik & uji makanan') return byType
  // Fizzing metal + acid reactions read as "gas" to students, other redox as "metals".
  if (r.effects.some((e) => e.type === 'foam' || e.type === 'bubbles')) return r.type === 'redoks' && !/^gas-/.test(r.id) && r.reactants.H2O === undefined ? 'Logam & redoks' : 'Gas & busa'
  return byType ?? 'Gas & busa'
}

function goalOf(r: Reaction) {
  const e = r.effects
  const parts = [
    e.some((x) => x.type === 'precipitate') && 'endapan/padatan muncul',
    e.some((x) => x.type === 'bubbles') && 'gelembung gas',
    e.some((x) => x.type === 'foam') && 'busa menyembur',
    e.some((x) => x.type === 'smoke') && 'uap/asap',
    e.some((x) => x.type === 'explosion') && 'ledakan kecil',
    r.deltaH !== null && Math.abs(r.deltaH) > 10 && (r.deltaH < 0 ? 'jadi panas' : 'jadi dingin'),
  ].filter(Boolean)
  return parts.length ? `Kamu akan melihat: ${parts.join(', ')}.` : 'Perhatikan perubahan warnanya.'
}

const fromReaction = (r: Reaction): Recipe => {
  const category = categoryOf(r)
  return { id: r.id, title: r.name, icon: CATEGORY_ICON[category], category, goal: goalOf(r), steps: stepsFor(r).map(toStep), done: (ev, c) => evaluate({ reacted: r.id }, ev, c), reaction: r }
}

const PINK = '#ff4fa3'
const custom: Recipe[] = [
  {
    id: 'pp-pink', title: 'Larutan Ajaib Merah Muda', icon: '🎨', category: 'Warna ajaib',
    goal: 'Larutan bening tiba-tiba berubah merah muda.',
    steps: [{ pour: 'NaOH' }, { pour: 'PP' }].map(toStep),
    done: (ev, c) => evaluate({ color: PINK }, ev, c),
  },
  {
    id: 'kubis-pelangi', title: 'Pelangi Kubis Ungu', icon: '🎨', category: 'Warna ajaib',
    goal: 'Satu indikator alami, warnanya berbeda-beda di asam dan basa.',
    steps: ([
      { pour: 'HCl' }, { pour: 'Kubis', note: ' → amati warna merahnya' }, { reset: true },
      { pour: 'NaOH' }, { pour: 'Kubis', note: ' → amati warna hijau-kuningnya' },
    ] as StepSpec[]).map(toStep),
    done: () => false, // finishes when every step is done
  },
]

export const recipes: Recipe[] = [...reactions.map(fromReaction), ...custom]

// Content can be replaced at runtime (Supabase); keep the same array object so importers see the update.
export function rebuildRecipes() {
  recipes.splice(0, recipes.length, ...reactions.map(fromReaction), ...custom)
}
export const RECIPE_CATEGORIES = Object.keys(CATEGORY_ICON)

// ---------- guided practicums ----------

export type PracticumSpec = {
  id: string
  title: string
  icon: string
  kelas: number
  tujuan: string
  alat: string[]
  bahan: string[]
  teori: string
  allowed: string[]
  steps: StepSpec[]
  report: [string, string][] // [label, template]; see fillTemplate
  questions: Question[]
  kesimpulan: string
}

export type Practicum = Omit<PracticumSpec, 'steps' | 'report'> & { steps: Step[]; report: (events: LabEvent[]) => [string, string][] }

// Report placeholders: {totalMl:ID}, {ratio:ID:ID}, {tempAfter:REACTION}, {highestTemp}, {lowestTemp},
// and for calorimetry {finalTemp}, {finalVolume}, {deltaT}, {qJ}, {dHkJ:ID}.
export function fillTemplate(template: string, ev: LabEvent[]): string {
  const temps = ev.map((e) => e.container.tempC)
  const deg = (t: number) => `${t.toFixed(1)} °C`
  return template.replace(/\{(\w+)(?::([\w-]+))?(?::([\w-]+))?\}/g, (all, key: string, a?: string, b?: string) => {
    if (key === 'totalMl' && a) return totalMl(ev, a).toFixed(1)
    if (key === 'ratio' && a && b) return (totalMl(ev, a) / Math.max(1, totalMl(ev, b))).toFixed(2)
    if (key === 'tempAfter' && a) {
      const e = ev.find((x) => x.reactions.includes(a))
      return e ? deg(e.container.tempC) : '–'
    }
    // Calorimetry: the beaker starts at 25 °C; q = m·c·ΔT with m ≈ volume of the (dilute) solution.
    const last = ev.at(-1)?.container
    const deltaT = (last?.tempC ?? 25) - 25
    const q = (last?.volumeMl ?? 0) * 4.18 * deltaT
    if (key === 'finalTemp') return deg(last?.tempC ?? 25)
    if (key === 'finalVolume') return (last?.volumeMl ?? 0).toFixed(1)
    if (key === 'deltaT') return deltaT.toFixed(1)
    if (key === 'qJ') return q.toFixed(0)
    if (key === 'dHkJ' && a) return (-q / 1000 / Math.max(1e-9, totalMl(ev, a) / 1000)).toFixed(1) // 1 M solutions: mol = L
    if (key === 'highestTemp') return deg(Math.max(25, ...temps))
    if (key === 'lowestTemp') return deg(Math.min(25, ...temps))
    return all
  })
}

export const toPracticum = (p: PracticumSpec): Practicum => ({
  ...p,
  steps: p.steps.map(toStep),
  report: (ev) => p.report.map(([label, t]) => [label, fillTemplate(t, ev)]),
})

export const practicums: Practicum[] = (practicumData as PracticumSpec[]).map(toPracticum)
