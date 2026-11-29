// Particles bouncing in a box, for the collision-theory and equilibrium simulations.
// Not physically exact: speeds scale with √T, a collision reacts if the particles approach fast enough
// (activation energy) and happen to face the right way, and products split again at a temperature-dependent rate.

export type Mode = 'laju' | 'setimbang'
export const A = 0 // reactant A (or NO₂)
export const B = 1 // reactant B
export const AB = 2 // product (or N₂O₄)
export const DEAD = -1 // free slot

export type Sim = {
  mode: Mode
  n: number
  kind: Int8Array
  pos: Float32Array
  vel: Float32Array
  size: number // half the box edge
  tempK: number
  catalyst: boolean
  hits: number // all collisions between reacting particles since the last read
  reacted: number // effective collisions since the last read
  rand: () => number
}

export const RADIUS = 0.13
const ORIENTATION = 0.6 // share of collisions that face the right way
const BASE_SPEED = 1.1 // typical speed per axis at 300 K
const EA = 2.3 // approach speed needed without a catalyst
const EA_CATALYST = 1.4
const EA_DIMER = 0.5 // NO₂ is a radical: two of them pair up almost on contact

// Small seeded generator so tests are repeatable.
export function seeded(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r())

export function createSim(mode: Mode, count: number, tempK = 300, rand: () => number = Math.random): Sim {
  const n = mode === 'laju' ? count * 2 : count
  const s: Sim = {
    mode, n, kind: new Int8Array(n), pos: new Float32Array(n * 3), vel: new Float32Array(n * 3),
    size: 2, tempK, catalyst: false, hits: 0, reacted: 0, rand,
  }
  for (let i = 0; i < n; i++) {
    s.kind[i] = mode === 'laju' ? (i < count ? A : B) : A
    for (let k = 0; k < 3; k++) {
      s.pos[i * 3 + k] = (rand() * 2 - 1) * (s.size - RADIUS)
      s.vel[i * 3 + k] = gauss(rand) * BASE_SPEED * Math.sqrt(tempK / 300)
    }
  }
  return s
}

export function setTemp(s: Sim, tempK: number) {
  const k = Math.sqrt(tempK / s.tempK)
  for (let i = 0; i < s.vel.length; i++) s.vel[i] *= k
  s.tempK = tempK
}

export const applyCatalyst = (s: Sim, on: boolean) => void (s.catalyst = on)

// Shrinking the box squeezes everything inside it (higher pressure).
export function setSize(s: Sim, size: number) {
  const k = size / s.size
  for (let i = 0; i < s.pos.length; i++) s.pos[i] *= k
  s.size = size
}

export function count(s: Sim) {
  const c = [0, 0, 0]
  for (let i = 0; i < s.n; i++) if (s.kind[i] >= 0) c[s.kind[i]]++
  return { a: c[A], b: c[B], ab: c[AB] }
}

const reacts = (s: Sim, a: number, b: number) =>
  s.mode === 'laju' ? (a === A && b === B) || (a === B && b === A) : a === A && b === A

// Products fall apart at a rate that climbs steeply with temperature (the reverse reaction is endothermic).
const splitRate = (s: Sim) => (s.mode === 'setimbang' ? 0.3 * Math.exp(12 * (1 - 340 / s.tempK)) : 0)

export function step(s: Sim, dt: number) {
  const { pos, vel, kind, size } = s
  for (let i = 0; i < s.n; i++) {
    if (kind[i] < 0) continue
    for (let k = 0; k < 3; k++) {
      const j = i * 3 + k
      pos[j] += vel[j] * dt
      const lim = size - RADIUS
      // bounce off the walls
      if (Math.abs(pos[j]) > lim) {
        vel[j] = -Math.sign(pos[j]) * Math.abs(vel[j])
        pos[j] = Math.sign(pos[j]) * lim
      }
    }
  }
  // pairwise collisions (n is small, so a plain double loop is fine)
  for (let i = 0; i < s.n; i++) {
    if (kind[i] < 0) continue
    for (let j = i + 1; j < s.n; j++) {
      if (kind[j] < 0 || kind[i] < 0) continue
      const dx = pos[j * 3] - pos[i * 3], dy = pos[j * 3 + 1] - pos[i * 3 + 1], dz = pos[j * 3 + 2] - pos[i * 3 + 2]
      const d2 = dx * dx + dy * dy + dz * dz
      const r = (kind[i] === AB ? 1.4 : 1) * RADIUS + (kind[j] === AB ? 1.4 : 1) * RADIUS
      if (d2 > r * r || d2 === 0) continue
      const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, nz = dz / d
      const approach = (vel[i * 3] - vel[j * 3]) * nx + (vel[i * 3 + 1] - vel[j * 3 + 1]) * ny + (vel[i * 3 + 2] - vel[j * 3 + 2]) * nz
      if (approach <= 0) continue // already moving apart
      if (reacts(s, kind[i], kind[j])) {
        s.hits++
        if (approach > (s.mode === 'setimbang' ? EA_DIMER : s.catalyst ? EA_CATALYST : EA) && s.rand() < ORIENTATION) {
          // merge: i becomes the product with the pair's average velocity, j's slot is freed
          kind[i] = AB
          kind[j] = DEAD
          for (let k = 0; k < 3; k++) vel[i * 3 + k] = (vel[i * 3 + k] + vel[j * 3 + k]) / 2
          s.reacted++
          continue
        }
      }
      // elastic bounce between equal masses: swap the velocity components along the line of centres
      for (const [k, nk] of [[0, nx], [1, ny], [2, nz]] as const) {
        vel[i * 3 + k] -= approach * nk
        vel[j * 3 + k] += approach * nk
      }
    }
  }
  const split = splitRate(s) * dt
  if (split > 0)
    for (let i = 0; i < s.n; i++) {
      if (kind[i] !== AB || s.rand() > split) continue
      const free = kind.indexOf(DEAD)
      if (free < 0) break
      kind[i] = A
      kind[free] = A
      for (let k = 0; k < 3; k++) {
        pos[free * 3 + k] = pos[i * 3 + k] + (k === 0 ? 2.2 * RADIUS : 0)
        vel[free * 3 + k] = -vel[i * 3 + k] + gauss(s.rand) * 0.3
      }
    }
}
