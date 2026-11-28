import type { Question, Section } from '../lessons'

// New questions list the correct option first; the quiz shuffles options at runtime.
export const q = (text: string, options: string[], why: string): Question => ({ q: text, options, answer: 0, why })

// Worked example: the problem, then the solution steps (shown after the student opens it).
export const contoh = (title: string, soal: string, steps: string[], ce?: string[]): Section => ({ title, text: [soal, ...steps], ce, kind: 'contoh' })
export const rangkuman = (points: string[]): Section => ({ title: 'Rangkuman', text: points, kind: 'rangkuman' })
export const glosarium = (terms: [string, string][]): Section => ({ title: 'Glosarium', text: terms.map(([a, b]) => `${a}: ${b}`), kind: 'glosarium' })
