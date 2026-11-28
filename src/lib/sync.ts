import type { Session } from '@supabase/supabase-js'
import { create } from 'zustand'
import { useProgress, type ProgressData } from '../stores/progressStore'
import { supabase } from './supabase'

// Mirrors local progress to Supabase while signed in. XP itself is always computed server-side
// (award / submit_quiz RPCs), the client only reports what the student did.

export const useAuth = create<{ session: Session | null; syncing: boolean }>(() => ({ session: null, syncing: false }))

const KINDS = ['flames', 'stations', 'molecules', 'atomChallenges', 'practicums'] as const
const EMPTY: ProgressData = { xp: 0, discovered: [], quizBest: {}, flames: [], practicums: [], stations: [], atomChallenges: [], molecules: [], badges: [] }
let pulling = false

const fresh = <T,>(cur: T[], prev: T[]) => cur.filter((x) => !prev.includes(x))

async function push(cur: ProgressData, prev: ProgressData) {
  const db = supabase
  const user = useAuth.getState().session?.user
  if (!db || !user) return
  const calls: PromiseLike<unknown>[] = []
  for (const id of fresh(cur.discovered, prev.discovered)) calls.push(db.rpc('award', { kind: 'discovery', item: id }))
  for (const kind of KINDS)
    for (const item of fresh<string | number>(cur[kind], prev[kind])) calls.push(db.rpc('award', { kind, item: String(item) }))
  for (const [lesson, best] of Object.entries(cur.quizBest))
    if (best > (prev.quizBest[lesson] ?? 0)) calls.push(db.rpc('submit_quiz', { lesson, correct: best }))
  const badges = fresh(cur.badges, prev.badges)
  if (badges.length) calls.push(db.from('badges').upsert(badges.map((badge_id) => ({ user_id: user.id, badge_id })), { ignoreDuplicates: true }))
  const results = await Promise.all(calls)
  for (const r of results as { error?: { message: string } }[]) if (r?.error) console.warn('Sinkron gagal:', r.error.message)
}

// Server copy wins for XP; lists are the union (server already contains everything pushed above).
async function pull() {
  const db = supabase!
  const [profile, disc, quiz, ach, badges] = await Promise.all([
    db.from('profiles').select('xp').single(),
    db.from('discoveries').select('reaction_id'),
    db.from('quiz_results').select('lesson_slug, best'),
    db.from('achievements').select('kind, item'),
    db.from('badges').select('badge_id'),
  ])
  const err = [profile, disc, quiz, ach, badges].find((r) => r.error)?.error
  if (err) throw err
  const items = (kind: string) => (ach.data ?? []).filter((a) => a.kind === kind).map((a) => a.item as string)
  pulling = true
  useProgress.setState({
    xp: profile.data?.xp ?? 0,
    discovered: (disc.data ?? []).map((d) => d.reaction_id),
    quizBest: Object.fromEntries((quiz.data ?? []).map((q) => [q.lesson_slug, q.best])),
    flames: items('flames'),
    stations: items('stations'),
    molecules: items('molecules'),
    practicums: items('practicums'),
    atomChallenges: items('atomChallenges').map(Number),
    badges: (badges.data ?? []).map((b) => b.badge_id),
  })
  pulling = false
}

export function startSync() {
  const db = supabase
  if (!db) return
  db.auth.onAuthStateChange((event, session) => {
    useAuth.setState({ session })
    if (event === 'SIGNED_OUT') useProgress.getState().reset() // shared school laptops: don't leave progress behind
    if (session && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
      useAuth.setState({ syncing: true })
      // On sign-in, first push everything earned while signed out, then adopt the server's totals.
      // shortcut: a page reload (INITIAL_SESSION) only pulls, so progress made offline in an earlier tab is lost; queue offline writes if that matters.
      const before = event === 'SIGNED_IN' ? push(useProgress.getState(), EMPTY) : Promise.resolve()
      before
        .then(pull)
        .catch((e) => console.warn('Sinkron gagal:', e))
        .finally(() => useAuth.setState({ syncing: false }))
    }
  })
  useProgress.subscribe((cur, prev) => {
    if (!pulling) void push(cur, prev)
  })
}

export async function saveReport(practicumId: string, score: number, report: [string, string][]) {
  const user = useAuth.getState().session?.user
  if (!supabase || !user) return
  const { error } = await supabase.from('practicum_results').insert({ user_id: user.id, practicum_id: practicumId, score, report })
  if (error) console.warn('Laporan tidak tersimpan:', error.message)
}

export async function signIn(email: string) {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi')
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } })
  if (error) throw error
}

export const signOut = () => supabase?.auth.signOut()
