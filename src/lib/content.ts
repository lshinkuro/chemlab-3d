import { create } from 'zustand'
import { rebuildRecipes, toPracticum, practicums, type PracticumSpec } from '../data/guides'
import { lessons, type Lesson, type SectionKind } from '../data/lessons'
import { periodic } from '../data/periodic'
import { scientists, type Scientist } from '../data/scientists'
import { trivia, type Trivia } from '../data/trivia'
import { chemicals, reactions, type Chemical, type Reaction } from '../engine/reactionEngine'
import { supabaseReady } from './supabase'

// Content ships bundled (works offline) and is replaced by the Supabase copy when it loads.
// shortcut: content arrays are swapped in place so existing imports keep working; move to a context/store if content becomes per-user.

type Rows = Record<string, Record<string, unknown>[]>
const TABLES = ['chemicals', 'reactions', 'lessons', 'lesson_sections', 'quiz_questions', 'elements', 'scientists', 'practicums', 'trivia'] as const
// Tables added after launch: a database that has not run their migration yet just keeps the bundled copy.
const OPTIONAL = new Set<string>(['trivia'])
const CACHE_KEY = 'chemlab-content'
// Supabase returns at most 1000 rows per request, so bigger tables are read page by page, ordered by their key.
const PAGE = 1000
const ORDER: Record<string, string> = { lessons: 'slug', elements: 'z' } // others have an `id` column

// Chapters shipped with this build: ones the database does not know yet are kept instead of vanishing.
const BUNDLED_LESSONS = [...lessons]

export const useContent = create<{ version: number; source: 'bawaan' | 'supabase' | 'cache' }>(() => ({ version: 0, source: 'bawaan' }))

const clean = <T,>(o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null)) as T

export function applyRows(rows: Rows) {
  if (rows.chemicals?.length) {
    const next = rows.chemicals.map((c) =>
      clean<Chemical>({ ...c, pourMl: c.pour_ml, pourMol: c.pour_mol, pour_ml: null, pour_mol: null, sort: null, hazards: (c.hazards as string[])?.length ? c.hazards : null }),
    )
    for (const k of Object.keys(chemicals)) delete chemicals[k]
    for (const c of next) chemicals[c.id] = c
  }
  if (rows.reactions?.length) {
    // Editors may add rows that reference chemicals that do not exist yet; skip those instead of crashing the lab.
    const known = (side: unknown) => Object.keys(side as object).every((id) => chemicals[id])
    const next = rows.reactions
      .filter((r) => r.published !== false && known(r.reactants) && known(r.products))
      .map((r) => clean<Reaction>({ ...r, deltaH: r.delta_h ?? null, noBalance: r.no_balance || null, simplified: r.simplified || null, delta_h: null, no_balance: null, priority: null, published: null, lesson_slug: null }))
    for (const r of next) if (r.deltaH === undefined) r.deltaH = null
    reactions.splice(0, reactions.length, ...next)
    rebuildRecipes()
  }
  if (rows.lessons?.length) {
    const bySlug = (t: string) => (rows[t] ?? []).reduce<Record<string, Record<string, unknown>[]>>((m, r) => ((m[r.lesson_slug as string] ??= []).push(r), m), {})
    const sections = bySlug('lesson_sections')
    const quiz = bySlug('quiz_questions')
    const pos = (a: Record<string, unknown>, b: Record<string, unknown>) => (a.position as number) - (b.position as number)
    const next: Lesson[] = rows.lessons
      .filter((l) => l.published !== false)
      .map((l) => ({
        slug: l.slug as string, no: l.no as number, kelas: l.kelas as Lesson['kelas'], title: l.title as string,
        emoji: (l.emoji as string) ?? '📘', hook: (l.hook as string) ?? '',
        scientists: (l.scientists as string[])?.length ? (l.scientists as string[]) : undefined, tryIn: (l.try_in as Lesson['tryIn']) ?? undefined,
        reviewedBy: (l.reviewed_by as string) ?? undefined, reviewedAt: (l.reviewed_at as string) ?? undefined,
        sections: (sections[l.slug as string] ?? []).sort(pos).map((s) => ({ title: s.title as string, text: s.text as string[], ce: (s.ce as string[])?.length ? (s.ce as string[]) : undefined, kind: s.kind && s.kind !== 'konsep' ? (s.kind as SectionKind) : undefined })),
        quiz: (quiz[l.slug as string] ?? []).sort(pos).map((q) => ({ q: q.q as string, options: q.options as string[], answer: q.answer as number, why: (q.why as string) ?? '' })),
      }))
    const known = new Set(rows.lessons.map((l) => l.slug as string))
    const added = BUNDLED_LESSONS.filter((l) => !known.has(l.slug)) // new in this build, not yet seeded (an unpublished row still hides it)
    lessons.splice(0, lessons.length, ...[...next, ...added].sort((a, b) => a.no - b.no))
  }
  for (const e of rows.elements ?? []) {
    const el = periodic[(e.z as number) - 1]
    if (el) Object.assign(el, clean({ name: e.name, mass: e.mass, en: e.en, mp: e.mp, bp: e.bp, density: e.density, radius: e.radius, ie: e.ie, state: e.state, ox: e.ox, year: e.year, cpk: e.cpk, fact: e.fact }))
  }
  for (const s of rows.scientists ?? []) scientists[s.id as string] = s as unknown as Scientist
  if (rows.practicums?.length) {
    const next = rows.practicums.filter((p) => p.published !== false).map(({ sort: _s, published: _p, ...p }) => toPracticum(p as unknown as PracticumSpec))
    practicums.splice(0, practicums.length, ...next)
  }
  if (rows.trivia?.length) {
    const next = rows.trivia
      .filter((x) => x.published !== false)
      .sort((a, b) => (a.sort as number) - (b.sort as number))
      .map(({ sort: _s, published: _p, ...x }) => clean<Trivia>(x))
    trivia.splice(0, trivia.length, ...next)
  }
}

type Page = PromiseLike<{ data: Record<string, unknown>[] | null; error: unknown }>
type Db = { from: (t: string) => { select: (c: string) => { order: (col: string) => { range: (a: number, b: number) => Page } } } }

export async function fetchAll(db: Db, table: string) {
  const all: Record<string, unknown>[] = []
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db.from(table).select('*').order(ORDER[table] ?? 'id').range(from, from + PAGE - 1)
    if (error) throw error
    all.push(...(data ?? []))
    if (!data || data.length < PAGE) return all
  }
}

export async function loadContent() {
  const db = await supabaseReady
  if (!db) return
  try {
    const results = await Promise.all(
      TABLES.map(async (t) => {
        try {
          return [t, await fetchAll(db, t)] as const
        } catch (e) {
          if (OPTIONAL.has(t)) return [t, []] as const
          throw e
        }
      }),
    )
    const rows: Rows = Object.fromEntries(results)
    applyRows(rows)
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(rows))
    } catch {
      /* storage full or blocked: still fine, just no offline copy */
    }
    useContent.setState((s) => ({ version: s.version + 1, source: 'supabase' }))
  } catch (e) {
    console.warn('Supabase tidak terjangkau, memakai salinan lokal.', e)
    try {
      const cached = localStorage.getItem(CACHE_KEY)
      if (cached) {
        applyRows(JSON.parse(cached))
        useContent.setState((s) => ({ version: s.version + 1, source: 'cache' }))
      }
    } catch {
      /* corrupt cache: keep bundled content */
    }
  }
}
