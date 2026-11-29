import { describe, expect, it } from 'vitest'
import { practicums, recipes } from '../data/guides'
import { lessons } from '../data/lessons'
import { trivia } from '../data/trivia'
import { chemicals, reactions } from '../engine/reactionEngine'
import { applyRows, fetchAll } from './content'
import { contentRows } from './contentRows'

// Functions cannot be compared, so practicums/recipes are compared by their visible text.
const snapshot = () =>
  JSON.parse(
    JSON.stringify({
      chemicals,
      reactions,
      lessons,
      trivia,
      practicums: practicums.map((p) => ({ ...p, steps: p.steps.map((s) => s.text), report: p.report([]) })),
      recipes: recipes.map((r) => [r.id, r.steps.map((s) => s.text)]),
    }),
  )

describe('Supabase round trip', () => {
  it('reads back exactly the bundled content', () => {
    const before = snapshot()
    applyRows(Object.fromEntries(contentRows().map((t) => [t.table, t.rows])))
    expect(snapshot()).toEqual(before)
  })
})

describe('Supabase rows that lag behind the build', () => {
  it('keeps bundled chapters the database does not have yet, but hides unpublished ones', () => {
    const all = Object.fromEntries(contentRows().map((t) => [t.table, t.rows]))
    const before = lessons.map((l) => l.slug)
    const [missing, hidden] = before.slice(-2)
    applyRows({
      ...all,
      lessons: all.lessons.filter((l) => l.slug !== missing).map((l) => (l.slug === hidden ? { ...l, published: false } : l)),
    })
    expect(lessons.map((l) => l.slug)).toEqual(before.filter((s) => s !== hidden))
    applyRows(all) // restore for other tests
  })
})

describe('fetchAll', () => {
  it('reads past the 1000-row page limit', async () => {
    const rows = Array.from({ length: 2345 }, (_, id) => ({ id }))
    const db = { from: () => ({ select: () => ({ order: () => ({ range: async (a: number, b: number) => ({ data: rows.slice(a, b + 1), error: null }) }) }) }) }
    expect((await fetchAll(db, 'quiz_questions')).length).toBe(2345)
  })
})
