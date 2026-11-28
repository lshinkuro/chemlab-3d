import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type Graphics = 'rendah' | 'sedang' | 'tinggi'

type Settings = {
  graphics: Graphics
  reduceMotion: boolean
  textScale: 1 | 1.15 | 1.3
  sound: boolean
  tutorialSeen: boolean
  set: (patch: Partial<Omit<Settings, 'set'>>) => void
}

// Weak devices (school laptops, budget phones) start on low graphics.
const nav = navigator as Navigator & { deviceMemory?: number }
const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches

export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      graphics: weak ? 'rendah' : 'tinggi',
      reduceMotion: prefersReduced,
      textScale: 1,
      sound: true,
      tutorialSeen: false,
      set: (patch) => set(patch),
    }),
    { name: 'chemlab-settings', storage: createJSONStorage(() => localStorage), partialize: ({ set: _s, ...rest }) => rest },
  ),
)

// Canvas props per quality level.
export const GRAPHICS: Record<Graphics, { dpr: [number, number]; shadows: boolean }> = {
  rendah: { dpr: [0.75, 1], shadows: false },
  sedang: { dpr: [1, 1.5], shadows: false },
  tinggi: { dpr: [1, 2], shadows: true },
}
