import { create } from 'zustand'
import { emptyContainer, heat, pour, type Container, type Effect, type MixResult, type Reaction } from '../engine/reactionEngine'
import { useProgress } from './progressStore'

// Hand pouring: past ~75° the liquid reaches the bottle mouth; the flow (standard 10 mL pours per second) grows with the tilt.
export const POUR_FROM = 1.3
export const MAX_TILT = 2.2
export const flowAt = (tilt: number) => (tilt <= POUR_FROM ? 0 : 2 * ((tilt - POUR_FROM) / (MAX_TILT - POUR_FROM)) ** 1.5)

// One entry per user action, so guided practicums can check "did the student do X".
// `manual` marks pours made by tilting the bottle by hand (many small pours instead of one animated 10 mL pour).
export type LabEvent = { kind: 'pour' | 'heat'; id?: string; ml?: number; manual?: boolean; reactions: string[]; container: Container }

type LabState = {
  container: Container
  lastPoured: string | null
  lastReactions: Reaction[]
  effects: Effect[]
  effectTick: number // bumps on every action so the 3D layer can replay effects
  log: LabEvent[]
  held: string | null // bottle in hand (manual pouring mode)
  tilt: number // 0 upright … 2.2 upside down, radians
  hold: (id: string | null) => void
  setTilt: (tilt: number) => void
  pour: (id: string, scale?: number, manual?: boolean) => void
  heat: () => void
  reset: () => void
}

export const useLab = create<LabState>((set, get) => {
  const apply = (result: MixResult, event: Omit<LabEvent, 'reactions' | 'container'>, poured: string | null) => {
    const s = get()
    const ids = result.reactions.map((r) => r.id)
    set({
      container: result.container,
      lastPoured: poured,
      lastReactions: result.reactions.length ? result.reactions : s.lastReactions,
      effects: result.effects,
      effectTick: s.effectTick + 1,
      log: [...s.log, { ...event, reactions: ids, container: result.container }],
    })
    if (ids.length) useProgress.getState().discover(ids)
  }
  return {
    container: emptyContainer(),
    lastPoured: null,
    lastReactions: [],
    effects: [],
    effectTick: 0,
    log: [],
    held: null,
    tilt: 0,
    hold: (id) => set({ held: id, tilt: 0 }),
    setTilt: (tilt) => set({ tilt }),
    pour: (id, scale = 1, manual = false) => {
      if (get().container.volumeMl >= 100) return // beaker full
      const result = pour(get().container, id, scale)
      apply(result, { kind: 'pour', id, ml: result.container.volumeMl - get().container.volumeMl, manual }, id)
    },
    heat: () => apply(heat(get().container), { kind: 'heat' }, null),
    reset: () => set({ container: emptyContainer(), lastPoured: null, lastReactions: [], effects: [], held: null, tilt: 0 }),
  }
})
