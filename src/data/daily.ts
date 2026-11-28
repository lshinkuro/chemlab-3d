import type { Activity } from '../stores/progressStore'

export const DAILY_XP = 25
const count = (done: Activity[], kind: Activity) => done.filter((k) => k === kind).length

// One challenge per day, the same for everyone on that date.
export const CHALLENGES: { text: string; href: string; done: (today: Activity[]) => boolean }[] = [
  { text: 'Lakukan satu reaksi di Meja Campur', href: '/lab/campur', done: (d) => d.includes('reaction') },
  { text: 'Selesaikan satu kuis bab', href: '/materi', done: (d) => d.includes('quiz') },
  { text: 'Setarakan 3 persamaan reaksi', href: '/setarakan', done: (d) => count(d, 'balance') >= 3 },
  { text: 'Uji nyala satu garam logam', href: '/lab/nyala', done: (d) => d.includes('flames') },
  { text: 'Lakukan 3 reaksi di Meja Campur', href: '/lab/campur', done: (d) => count(d, 'reaction') >= 3 },
  { text: 'Rakit satu molekul karbon', href: '/lab/karbon', done: (d) => d.includes('molecules') },
  { text: 'Setarakan 5 persamaan reaksi', href: '/setarakan', done: (d) => count(d, 'balance') >= 5 },
  { text: 'Selesaikan satu tantangan Atom Builder', href: '/atom', done: (d) => d.includes('atom') },
  { text: 'Selesaikan dua kuis bab', href: '/materi', done: (d) => count(d, 'quiz') >= 2 },
  { text: 'Selesaikan satu praktikum terpandu', href: '/praktikum', done: (d) => d.includes('practicums') },
  { text: 'Pecahkan satu kasus Detektif Kimia', href: '/detektif', done: (d) => d.includes('case') },
]

export const dayNumber = (date: string) => Math.floor(Date.parse(date + 'T00:00:00Z') / 86_400_000)
export const challengeFor = (date: string) => CHALLENGES[dayNumber(date) % CHALLENGES.length]
