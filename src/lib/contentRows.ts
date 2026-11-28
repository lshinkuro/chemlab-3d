// Bundled content as database rows: used by scripts/db.ts to seed Supabase, and by tests to check the round trip.
import chemicals from '../data/chemicals.json'
import atomElements from '../data/elements.json'
import { CURRICULUM } from '../data/curriculum'
import { lessons } from '../data/lessons'
import { periodic } from '../data/periodic'
import practicums from '../data/practicums.json'
import reactions from '../data/reactions.json'
import { scientists } from '../data/scientists'
import { trivia } from '../data/trivia'

export type Row = Record<string, unknown>
export type Table = { table: string; key: string[]; rows: Row[] }
export const JSON_COLS = new Set(['curriculum', 'reactants', 'products', 'conditions', 'effects', 'indicator', 'look', 'steps', 'report', 'questions'])

export function contentRows(): Table[] {
  const stable = new Map(atomElements.map((e) => [e.number, e]))
  return [
  { table: 'lessons', rows: lessons.map((l) => ({
    slug: l.slug, no: l.no, kelas: l.kelas, title: l.title, emoji: l.emoji, hook: l.hook,
    scientists: l.scientists ?? [], try_in: l.tryIn ?? null, curriculum: CURRICULUM[l.slug] ?? null,
  })), key: ['slug'] },
  { table: 'lesson_sections', rows: lessons.flatMap((l) => l.sections.map((s, i) => ({
    lesson_slug: l.slug, position: i, title: s.title, text: s.text, ce: s.ce ?? [], kind: s.kind ?? 'konsep',
  }))), key: ['lesson_slug', 'position'] },
  { table: 'quiz_questions', rows: lessons.flatMap((l) => l.quiz.map((q, i) => ({
    lesson_slug: l.slug, position: i, q: q.q, options: q.options, answer: q.answer, why: q.why,
  }))), key: ['lesson_slug', 'position'] },
  { table: 'chemicals', rows: chemicals.map((c: Row, i) => ({
    id: c.id, name: c.name, formula: c.formula, state: c.state, shelf: c.shelf ?? null, color: c.color ?? null,
    acid: c.acid ?? null, base: c.base ?? null, ka: c.ka ?? null, kb: c.kb ?? null, indicator: c.indicator ?? null,
    pour_ml: c.pourMl ?? null, pour_mol: c.pourMol ?? null, hazards: c.hazards ?? [], sort: i,
  })), key: ['id'] },
  { table: 'reactions', rows: reactions.map((r: Row, i) => ({
    id: r.id, name: r.name, reactants: r.reactants, products: r.products, conditions: r.conditions ?? null,
    equation: r.equation, type: r.type, delta_h: r.deltaH ?? null, effects: r.effects, explanation: r.explanation,
    simplified: !!r.simplified, no_balance: !!r.noBalance, rarity: r.rarity, priority: i, source: r.source ?? null,
  })), key: ['id'] },
  { table: 'elements', rows: periodic.map((e) => ({
    z: e.z, symbol: e.symbol, name: e.name, latin_name: stable.get(e.z)?.latinName ?? null, mass: e.mass,
    en: e.en, mp: e.mp, bp: e.bp, density: e.density, radius: e.radius, ie: e.ie, state: e.state, ox: e.ox,
    year: e.year === null ? null : String(e.year), cpk: e.cpk, fact: e.fact ?? null,
    stable_neutrons: stable.get(e.z)?.stableNeutrons ?? null,
  })), key: ['z'] },
  { table: 'scientists', rows: Object.values(scientists).map((s) => ({ id: s.id, name: s.name, years: s.years, fact: s.fact, look: s.look })), key: ['id'] },
  { table: 'practicums', rows: practicums.map((p, i) => ({
    id: p.id, title: p.title, icon: p.icon, kelas: p.kelas, tujuan: p.tujuan, teori: p.teori, kesimpulan: p.kesimpulan,
    alat: p.alat, bahan: p.bahan, allowed: p.allowed, steps: p.steps, report: p.report, questions: p.questions, sort: i,
  })), key: ['id'] },
  { table: 'trivia', rows: trivia.map((x, i) => ({
    id: x.id, category: x.category, emoji: x.emoji, title: x.title, text: x.text, ce: x.ce ?? null, safety: x.safety ?? null, sort: i,
  })), key: ['id'] },
  ]
}
