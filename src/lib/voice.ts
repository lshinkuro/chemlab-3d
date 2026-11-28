import { create } from 'zustand'
import { useSettings } from '../stores/settingsStore'

// Prof. Atom's spoken narration via the browser's own speech synthesis: no audio files, works offline on most devices.
export const useVoice = create<{ speaking: boolean }>(() => ({ speaking: false }))
const synth = typeof speechSynthesis === 'undefined' ? null : speechSynthesis

const SUB = '₀₁₂₃₄₅₆₇₈₉'
export const clean = (text: string) =>
  text
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
    .replace(/[₀-₉]/g, (d) => String(SUB.indexOf(d)))
    .replace(/[→⇌]/g, ' menjadi ')
    .replace(/\s+/g, ' ')
    .trim()

// shortcut: always an Indonesian voice, since lab and practicum texts are Indonesian-only; switch on lang once they're translated.
function voiceFor() {
  return synth?.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('id')) ?? null
}

// Speaks `text`, cutting off whatever was playing unless `queue` is set.
// Split into sentences because Chrome silently stops utterances longer than ~15 s.
export function speak(text: string, { queue = false } = {}) {
  if (!synth || !useSettings.getState().voice) return
  if (!queue) synth.cancel()
  for (const part of clean(text).match(/[^.!?]+[.!?]*/g) ?? []) {
    const u = new SpeechSynthesisUtterance(part)
    u.lang = 'id-ID'
    u.voice = voiceFor()
    u.rate = 1.05
    u.pitch = 1.1
    u.onstart = () => useVoice.setState({ speaking: true })
    u.onend = u.onerror = () => useVoice.setState({ speaking: synth.pending })
    synth.speak(u)
  }
}

export function stopSpeaking() {
  synth?.cancel()
  useVoice.setState({ speaking: false })
}

export const canSpeak = !!synth
