import type { Question } from '../data/lessons'

// Questions asked per attempt; the server (submit_quiz) uses the same number.
export const QUIZ_SIZE = 5
export const quizSize = (bank: Question[]) => Math.min(QUIZ_SIZE, bank.length)

export function shuffle<T>(items: T[], rand = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Random questions from the bank, each with its options in a new order and `answer` re-pointed.
export function drawQuiz(bank: Question[], n = quizSize(bank), rand = Math.random): Question[] {
  return shuffle(bank, rand)
    .slice(0, n)
    .map((q) => {
      const order = shuffle(q.options.map((_, i) => i), rand)
      return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }
    })
}
