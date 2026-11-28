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

export const sfx = {
  pour: () => noise(0.35, 0.12, 1800),
  bubbles: () => [0, 90, 170, 260, 330].forEach((ms, i) => setTimeout(() => tone(500 + i * 120, 0.08, 'sine', 0.08, 900 + i * 150), ms)),
  fizz: () => noise(1.2, 0.08, 6000),
  boom: () => (noise(0.9, 0.5, 400), tone(90, 0.6, 'sawtooth', 0.2, 40)),
  ding: () => (tone(880, 0.35, 'triangle', 0.12), setTimeout(() => tone(1320, 0.4, 'triangle', 0.1), 110)),
  click: () => tone(660, 0.05, 'square', 0.04),
}
