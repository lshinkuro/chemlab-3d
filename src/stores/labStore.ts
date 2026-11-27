import { create } from 'zustand'
import { emptyContainer, heat, pour, type Container, type Effect, type MixResult, type Reaction } from '../engine/reactionEngine'
import { useProgress } from './progressStore'

// One entry per user action, so guided practicums can check "did the student do X".
export type LabEvent = { kind: 'pour' | 'heat'; id?: string; ml?: number; reactions: string[]; container: Container }

type LabState = {
  container: Container
  lastPoured: string | null
  lastReactions: Reaction[]
  effects: Effect[]
  effectTick: number // bumps on every action so the 3D layer can replay effects
  log: LabEvent[]
  pour: (id: string, scale?: number) => void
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
    pour: (id, scale = 1) => {
      if (get().container.volumeMl >= 100) return // beaker full
      const result = pour(get().container, id, scale)
      apply(result, { kind: 'pour', id, ml: result.container.volumeMl - get().container.volumeMl }, id)
    },
    heat: () => apply(heat(get().container), { kind: 'heat' }, null),
    reset: () => set({ container: emptyContainer(), lastPoured: null, lastReactions: [], effects: [] }),
  }
})
