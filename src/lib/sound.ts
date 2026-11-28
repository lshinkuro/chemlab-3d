import { useEffect } from 'react'
import { useSettings } from '../stores/settingsStore'

// Synthesised lab sounds (Web Audio), so there are no audio files to download.
let ctx: AudioContext | null = null
const audio = () => {
  if (!useSettings.getState().sound) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null // no Web Audio (old browser): stay silent
  }
}

function tone(freq: number, duration: number, type: OscillatorType = 'sine', gain = 0.15, slideTo?: number) {
  const a = audio()
  if (!a) return
  const t = a.currentTime
  const osc = a.createOscillator()
  const g = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration)
  g.gain.setValueAtTime(gain, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + duration)
  osc.connect(g).connect(a.destination)
  osc.start(t)
  osc.stop(t + duration)
}

function noise(duration: number, gain: number, lowpass: number) {
  const a = audio()
  if (!a) return
  const buffer = a.createBuffer(1, a.sampleRate * duration, a.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
  const src = a.createBufferSource()
  const filter = a.createBiquadFilter()
  const g = a.createGain()
  src.buffer = buffer
  filter.type = 'lowpass'
  filter.frequency.value = lowpass
  g.gain.value = gain
  src.connect(filter).connect(g).connect(a.destination)
  src.start()
}

// Continuous sound (burner hiss, electric hum) until the returned stop() is called.
function hum(kind: 'hiss' | 'buzz') {
  const a = audio()
  if (!a) return () => {}
  const g = a.createGain()
  g.gain.setValueAtTime(0.001, a.currentTime)
  g.gain.exponentialRampToValueAtTime(kind === 'hiss' ? 0.05 : 0.03, a.currentTime + 0.3)
  g.connect(a.destination)
  let src: AudioScheduledSourceNode
  if (kind === 'hiss') {
    const buffer = a.createBuffer(1, a.sampleRate * 2, a.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    const b = a.createBufferSource()
    b.buffer = buffer
    b.loop = true
    const filter = a.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 900
    b.connect(filter).connect(g)
    src = b
  } else {
    const o = a.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = 100
    const filter = a.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 400
    o.connect(filter).connect(g)
    src = o
  }
  src.start()
  return () => {
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.25)
    src.stop(a.currentTime + 0.3)
  }
}

// Keeps a hum playing while mounted and `active`; follows the sound setting live.
export function useHum(kind: 'hiss' | 'buzz', active = true) {
  const sound = useSettings((s) => s.sound)
  useEffect(() => (active && sound ? hum(kind) : undefined), [kind, active, sound])
}

export const sfx = {
  pour: () => noise(0.35, 0.12, 1800),
  bubbles: () => [0, 90, 170, 260, 330].forEach((ms, i) => setTimeout(() => tone(500 + i * 120, 0.08, 'sine', 0.08, 900 + i * 150), ms)),
  fizz: () => noise(1.2, 0.08, 6000),
  boom: () => (noise(0.9, 0.5, 400), tone(90, 0.6, 'sawtooth', 0.2, 40)),
  ding: () => (tone(880, 0.35, 'triangle', 0.12), setTimeout(() => tone(1320, 0.4, 'triangle', 0.1), 110)),
  click: () => tone(660, 0.05, 'square', 0.04),
  right: () => [0, 80, 160].forEach((ms, i) => setTimeout(() => tone([660, 880, 1320][i], 0.18, 'triangle', 0.1), ms)),
  wrong: () => tone(220, 0.3, 'square', 0.06, 150),
  flip: () => noise(0.12, 0.08, 3500),
  whoosh: () => (noise(0.6, 0.15, 1200), tone(180, 0.5, 'sine', 0.08, 420)),
  pop: () => (noise(0.15, 0.4, 2500), tone(320, 0.12, 'sine', 0.15, 80)),
  clang: () => (tone(523, 0.9, 'triangle', 0.1), tone(1247, 0.6, 'sine', 0.05), noise(0.08, 0.15, 5000)),
  sizzle: () => noise(1.6, 0.1, 8000),
  sparkle: () => [0, 60, 120, 180, 240].forEach((ms, i) => setTimeout(() => tone(1200 + i * 260, 0.15, 'sine', 0.05), ms)),
}
