import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { lessons } from '../data/lessons'
import { quizSize } from '../lib/quiz'
import { CASES } from '../data/cases'
import { challengeFor, DAILY_XP } from '../data/daily'

export type ProgressData = {
  xp: number
  discovered: string[]
  quizBest: Record<string, number>
  pretest: Record<string, { score: number; total: number }> // first attempt only
  flames: string[]
  practicums: string[]
  stations: string[]
  atomChallenges: number[]
  molecules: string[]
  badges: string[]
  balanced: string[] // equation puzzles solved
  days: string[] // local dates (YYYY-MM-DD) with any activity, for the streak
  dailyDone: string[] // dates whose daily challenge was completed
}

// Today's actions (kinds, repeated), only kept for the current day: drives the daily challenge.
export type Activity = 'reaction' | 'quiz' | 'balance' | 'flames' | 'stations' | 'molecules' | 'practicums' | 'atom' | 'case'
export const today = () => new Date().toLocaleDateString('sv') // local YYYY-MM-DD

export function streakOf(days: string[], now = today()) {
  const set = new Set(days)
  const d = new Date(now + 'T12:00:00')
  if (!set.has(now)) d.setDate(d.getDate() - 1) // today not done yet: yesterday still counts
  let n = 0
  while (set.has(d.toLocaleDateString('sv'))) n++, d.setDate(d.getDate() - 1)
  return n
}

export const BADGES: { id: string; icon: string; name: string; how: string; earned: (p: ProgressData) => boolean }[] = [
  { id: 'ledakan-pertama', icon: '💥', name: 'Ledakan Pertama', how: 'Masukkan natrium ke dalam air', earned: (p) => p.discovered.includes('alkali-na-h2o') },
  { id: 'kolektor-reaksi', icon: '📖', name: 'Kolektor Reaksi', how: 'Temukan 15 reaksi berbeda', earned: (p) => p.discovered.length >= 15 },
  { id: 'reaksi-epik', icon: '✨', name: 'Pemburu Epik', how: 'Temukan semua reaksi berlabel epik', earned: (p) => ['alkali-na-h2o', 'redox-cu-agno3', 'elephant-toothpaste', 'sugar-snake'].every((id) => p.discovered.includes(id)) },
  { id: 'master-titrasi', icon: '🎯', name: 'Master Titrasi', how: 'Selesaikan praktikum titrasi', earned: (p) => p.practicums.includes('titrasi') },
  { id: 'ilmuwan-aman', icon: '🥽', name: 'Ilmuwan Aman', how: 'Selesaikan 3 praktikum terpandu', earned: (p) => p.practicums.length >= 3 },
  { id: 'pelangi-nyala', icon: '🌈', name: 'Pelangi Nyala', how: 'Uji nyala 6 logam berbeda', earned: (p) => p.flames.length >= 6 },
  { id: 'pandai-besi', icon: '⚒️', name: 'Pandai Besi', how: 'Buat baja di tanur', earned: (p) => p.stations.includes('baja') },
  { id: 'alkemis', icon: '🪙', name: 'Sang Alkemis', how: 'Ubah koin tembaga jadi "emas"', earned: (p) => p.stations.includes('koin') },
  { id: 'raja-karbon', icon: '💎', name: 'Raja Karbon', how: 'Rakit 8 molekul karbon berbeda', earned: (p) => p.molecules.length >= 8 },
  { id: 'elektro', icon: '⚡', name: 'Pemecah Air', how: 'Lakukan elektrolisis air dan uji gasnya', earned: (p) => p.stations.includes('elektrolisis') },
  { id: 'arsitek-atom', icon: '⚛️', name: 'Arsitek Atom', how: 'Selesaikan semua tantangan Atom Builder', earned: (p) => p.atomChallenges.length >= 4 },
  { id: 'penyeimbang', icon: '⚖️', name: 'Ahli Setara', how: 'Setarakan 10 persamaan reaksi', earned: (p) => p.balanced.length >= 10 },
  { id: 'rajin', icon: '🔥', name: 'Rajin Banget', how: 'Belajar 7 hari berturut-turut', earned: (p) => streakOf(p.days) >= 7 },
  { id: 'detektif', icon: '🕵️', name: 'Detektif Ulung', how: 'Pecahkan semua kasus Detektif Kimia', earned: (p) => CASES.every((c) => p.stations.includes(`kasus-${c.id}`)) },
  { id: 'kutu-buku', icon: '🧠', name: 'Kutu Buku', how: 'Dapat nilai sempurna di 5 kuis bab', earned: (p) => lessons.filter((l) => p.quizBest[l.slug] === quizSize(l.quiz)).length >= 5 },
]

export function levelOf(xp: number) {
  const level = Math.floor(xp / 100) + 1
  const title = level <= 5 ? 'Asisten Lab' : level <= 15 ? 'Analis' : level <= 30 ? 'Kimiawan' : 'Profesor'
  return { level, title, progress: xp % 100 }
}

type ProgressState = ProgressData & {
  toast: { id: number; text: string } | null
  log: { date: string; done: Activity[] }
  act: (kind: Activity) => void
  solve: (id: string) => void
  discover: (ids: string[]) => void
  quizDone: (slug: string, correct: number, total: number) => void
  pretestDone: (slug: string, score: number, total: number) => void
  addTo: (key: 'flames' | 'practicums' | 'stations' | 'molecules', id: string, xp: number) => void
  atomChallenge: (i: number) => void
  reset: () => void
}

const empty: ProgressData = { xp: 0, discovered: [], quizBest: {}, pretest: {}, flames: [], practicums: [], stations: [], atomChallenges: [], molecules: [], badges: [], balanced: [], days: [], dailyDone: [] }

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => {
      // Apply a change, award XP, then hand out any newly earned badges with a toast.
      const update = (patch: Partial<ProgressData>, xp: number, text?: string) => {
        const next = { ...get(), ...patch, xp: get().xp + xp }
        const fresh = BADGES.filter((b) => !next.badges.includes(b.id) && b.earned(next))
        const msg = fresh.length ? `${fresh[0].icon} Badge baru: ${fresh[0].name}!` : text
        set({
          ...patch,
          xp: next.xp,
          badges: [...next.badges, ...fresh.map((b) => b.id)],
          toast: msg ? { id: Date.now(), text: msg } : get().toast,
        })
      }
      // Records today's action, marks the day active and pays out the daily challenge once.
      const act = (kind: Activity) => {
        const date = today()
        const done = [...(get().log.date === date ? get().log.done : []), kind]
        set({ log: { date, done } })
        if (!get().days.includes(date)) set({ days: [...get().days, date] })
        if (!get().dailyDone.includes(date) && challengeFor(date).done(done))
          update({ dailyDone: [...get().dailyDone, date] }, DAILY_XP, `🎯 Tantangan harian selesai! +${DAILY_XP} XP`)
      }
      return {
        ...empty,
        toast: null,
        log: { date: '', done: [] },
        act,
        solve: (id) => {
          act('balance')
          if (!get().balanced.includes(id)) update({ balanced: [...get().balanced, id] }, 10, '⚖️ Setara! +10 XP')
        },
        discover: (ids) => {
          if (ids.length) act('reaction')
          const fresh = ids.filter((id) => !get().discovered.includes(id))
          if (fresh.length) update({ discovered: [...get().discovered, ...fresh] }, 20 * fresh.length, `📖 Reaksi baru! +${20 * fresh.length} XP`)
        },
        quizDone: (slug, correct, total) => {
          act('quiz')
          const best = get().quizBest[slug] ?? 0
          if (correct <= best) return
          const xp = (correct - best) * 10 + (correct === total ? 50 : 0)
          update({ quizBest: { ...get().quizBest, [slug]: correct } }, xp, `🧠 Kuis selesai! +${xp} XP`)
        },
        pretestDone: (slug, score, total) => {
          if (get().pretest[slug]) return
          update({ pretest: { ...get().pretest, [slug]: { score, total } } }, 10, '📝 Pre-test selesai! +10 XP')
        },
        addTo: (key, id, xp) => {
          act(key)
          if (get()[key].includes(id)) return
          update({ [key]: [...get()[key], id] }, xp, xp ? `⭐ +${xp} XP` : undefined)
        },
        atomChallenge: (i) => {
          act('atom')
          if (get().atomChallenges.includes(i)) return
          update({ atomChallenges: [...get().atomChallenges, i] }, 30, '⚛️ Tantangan selesai! +30 XP')
        },
        reset: () => set({ ...empty, toast: null, log: { date: '', done: [] } }),
      }
    },
    {
      name: 'chemlab-progress',
      // Falls back to memory-only when storage is blocked (private mode).
      storage: createJSONStorage(() => localStorage),
      partialize: ({ toast: _t, act: _ac, solve: _so, discover: _d, quizDone: _q, pretestDone: _p, addTo: _a, atomChallenge: _c, reset: _r, ...data }) => data,
    },
  ),
)
