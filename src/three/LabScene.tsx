import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import { sfx } from '../lib/sound'
import * as THREE from 'three'
import { chemicals, liquidColor, solids } from '../engine/reactionEngine'
import { flowAt, MAX_TILT, useLab } from '../stores/labStore'
import LabProps from './LabProps'
import { GRAPHICS, useSettings } from '../stores/settingsStore'
import { SceneButtons, SceneMover } from './SceneControls'
import { Bench } from './StationCanvas'

const BEAKER_R = 0.9
const BEAKER_H = 2
const MAX_ML = 100

const GLASS = { transmission: 1, roughness: 0.05, ior: 1.5, thickness: 0.05, transparent: true, opacity: 0.35 }

// Glass beaker with a thick rim, a pouring lip and white 25/50/75 mL marks.
function Beaker() {
  return (
    <group>
      <mesh position={[0, BEAKER_H / 2, 0]}>
        <cylinderGeometry args={[BEAKER_R, BEAKER_R * 0.95, BEAKER_H, 48, 1, true]} />
        <meshPhysicalMaterial {...GLASS} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, BEAKER_H, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[BEAKER_R, 0.035, 10, 48]} />
        <meshPhysicalMaterial {...GLASS} opacity={0.6} />
      </mesh>
      <mesh position={[-BEAKER_R - 0.04, BEAKER_H - 0.02, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.06, 0.12, 0.16, 12, 1, true, 0, Math.PI]} />
        <meshPhysicalMaterial {...GLASS} side={THREE.DoubleSide} opacity={0.6} />
      </mesh>
      {[25, 50, 75].map((ml) => (
        <mesh key={ml} position={[0, (ml / MAX_ML) * (BEAKER_H - 0.1), 0]} rotation={[Math.PI / 2, 0, 0.9]}>
          <torusGeometry args={[BEAKER_R * 0.975 + 0.006, 0.01, 4, 16, ml === 50 ? 0.7 : 0.4]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  )
}

function Liquid() {
  const container = useLab((s) => s.container)
  const effectTick = useLab((s) => s.effectTick)
  const wobble = useRef(-1e9)
  useEffect(() => {
    if (effectTick) wobble.current = performance.now()
  }, [effectTick])
  const mesh = useRef<THREE.Mesh>(null!)
  const mat = useRef<THREE.MeshPhysicalMaterial>(null!)
  const target = useMemo(() => new THREE.Color(), [])
  const level = (Math.min(container.volumeMl, MAX_ML) / MAX_ML) * (BEAKER_H - 0.1)
  target.set(liquidColor(container))

  useFrame((_, dt) => {
    mat.current.color.lerp(target, Math.min(1, dt * 2))
    const y = mesh.current.scale.y + (Math.max(level, 0.001) - mesh.current.scale.y) * Math.min(1, dt * 4)
    mesh.current.scale.y = y
    mesh.current.position.y = 0.02 + y / 2
    mesh.current.visible = y > 0.005
    // the surface sloshes for a moment after every pour
    const t = (performance.now() - wobble.current) / 1000
    const amp = useSettings.getState().reduceMotion ? 0 : 0.06 * Math.exp(-t * 2.5)
    mesh.current.rotation.set(Math.sin(t * 11) * amp, 0, Math.cos(t * 9) * amp)
  })

  return (
    <mesh ref={mesh} scale={[1, 0.001, 1]}>
      <cylinderGeometry args={[BEAKER_R - 0.04, BEAKER_R * 0.95 - 0.04, 1, 48]} />
      <meshPhysicalMaterial ref={mat} transparent opacity={0.75} roughness={0.1} />
    </mesh>
  )
}

function Precipitate() {
  const container = useLab((s) => s.container)
  const { color, mol } = solids(container)
  if (mol <= 0) return null
  const h = Math.min(0.4, 0.05 + mol * 8)
  return (
    <mesh position={[0, 0.02 + h / 2, 0]}>
      <cylinderGeometry args={[BEAKER_R * 0.93 - 0.04, BEAKER_R * 0.95 - 0.04, h, 48]} />
      <meshStandardMaterial color={color} roughness={1} />
    </mesh>
  )
}

const BUBBLES = 40
function Bubbles() {
  const { effects, effectTick, container } = useLab()
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const until = useRef(0)
  const seeds = useMemo(() => Array.from({ length: BUBBLES }, () => [Math.random(), Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useEffect(() => {
    if (effects.some((e) => e.type === 'bubbles')) until.current = performance.now() + 3500
  }, [effectTick, effects])

  useFrame(({ clock }) => {
    const active = performance.now() < until.current || container.tempC >= 98 // boiling
    const level = (Math.min(container.volumeMl, MAX_ML) / MAX_ML) * (BEAKER_H - 0.1)
    mesh.current.visible = active && level > 0.05
    if (!mesh.current.visible) return
    seeds.forEach(([a, r, s], i) => {
      const t = (clock.elapsedTime * (0.5 + s) + a) % 1
      const rad = Math.sqrt(r) * (BEAKER_R - 0.15)
      dummy.position.set(Math.cos(a * 6.28) * rad + Math.sin(t * 20 + i) * 0.03, 0.05 + t * level, Math.sin(a * 6.28) * rad)
      dummy.scale.setScalar(0.03 + s * 0.04)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, BUBBLES]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#ffffff" transparent opacity={0.7} />
    </instancedMesh>
  )
}

// A bottle of the poured chemical flies in, tips over the beaker and pours, then leaves. Plus explosion flash/shake.
const POUR_MS = 1100
const BOTTLE_SCALE = 1.4
const BOTTLE_AT = new THREE.Vector3(1.0, BEAKER_H + 1.1, 0.4)
const BOTTLE_OFF = new THREE.Vector3(2.6, BEAKER_H + 2.6, 1)
const TILT = 2.05
const ease = (x: number) => x * x * (3 - 2 * x)

function PourAndExplosion() {
  const { effects, effectTick, lastPoured, log } = useLab()
  const bottle = useRef<THREE.Group>(null!)
  const stream = useRef<THREE.Mesh>(null!)
  const flash = useRef<THREE.PointLight>(null!)
  const pourStart = useRef(-1e9)
  const boomUntil = useRef(0)
  const camera = useThree((s) => s.camera)
  const base = useRef<THREE.Vector3 | null>(null)
  const mouth = useMemo(() => new THREE.Vector3(), [])

  useEffect(() => {
    if (!effectTick) return
    const now = performance.now()
    if (log.at(-1)?.kind === 'pour' && !log.at(-1)?.manual) pourStart.current = now // hand pours already show the held bottle
    if (effects.some((e) => e.type === 'explosion')) boomUntil.current = now + 700
  }, [effectTick, effects, log])

  useFrame(() => {
    const now = performance.now()
    const p = (now - pourStart.current) / POUR_MS
    bottle.current.visible = p < 1
    stream.current.visible = false
    if (p < 1) {
      // 0-25% fly in and tip, 25-70% pour, 70-100% tip back and fly off
      const k = p < 0.25 ? ease(p / 0.25) : p < 0.7 ? 1 : ease(1 - (p - 0.7) / 0.3)
      bottle.current.position.lerpVectors(BOTTLE_OFF, BOTTLE_AT, k)
      bottle.current.rotation.z = TILT * k
      if (p > 0.22 && p < 0.72) {
        mouth.set(0, 0.5 * BOTTLE_SCALE, 0).applyEuler(bottle.current.rotation).add(bottle.current.position)
        const surface = 0.05 + (Math.min(useLab.getState().container.volumeMl, MAX_ML) / MAX_ML) * (BEAKER_H - 0.1)
        stream.current.visible = true
        stream.current.position.set(mouth.x, (mouth.y + surface) / 2, mouth.z)
        stream.current.scale.set(1, mouth.y - surface, 1)
      }
    }
    const boom = Math.max(0, (boomUntil.current - now) / 700)
    flash.current.intensity = boom * 60
    if (boom > 0 && !useSettings.getState().reduceMotion) {
      base.current ??= camera.position.clone()
      camera.position.set(
        base.current.x + (Math.random() - 0.5) * boom * 0.3,
        base.current.y + (Math.random() - 0.5) * boom * 0.3,
        base.current.z,
      )
    } else if (base.current) {
      camera.position.copy(base.current)
      base.current = null
    }
  })

  const color = lastPoured ? chemicals[lastPoured].color ?? '#d6ecff' : '#d6ecff'
  return (
    <>
      <group ref={bottle} visible={false} scale={BOTTLE_SCALE}>
        <mesh castShadow>
          <cylinderGeometry args={[0.22, 0.24, 0.6, 24]} />
          <meshStandardMaterial color="#e7f5ff" roughness={0.1} transparent opacity={0.3} depthWrite={false} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <cylinderGeometry args={[0.19, 0.21, 0.4, 24]} />
          <meshStandardMaterial color={color} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.08, 0.13, 0.2, 16]} />
          <meshStandardMaterial color="#e7f5ff" roughness={0.1} transparent opacity={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.245]}>
          <planeGeometry args={[0.28, 0.24]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
      <mesh ref={stream} visible={false}>
        <cylinderGeometry args={[0.035, 0.05, 1, 10]} />
        <meshStandardMaterial color={color} transparent opacity={0.8} />
      </mesh>
      <pointLight ref={flash} position={[0, BEAKER_H, 0]} color="#ffb347" intensity={0} distance={8} />
    </>
  )
}

// Bottle held by hand: drag it up to tilt it. Past ~75° the liquid reaches the mouth, and the flow grows with the tilt,
// from single drops to a full stream. What flows is added to the beaker in small pours every quarter second.
const DROPS = 8

function HeldBottle() {
  const held = useLab((s) => s.held)
  const group = useRef<THREE.Group>(null!)
  const stream = useRef<THREE.Mesh>(null!)
  const drops = useRef<THREE.InstancedMesh>(null!)
  const pending = useRef(0)
  const lastPour = useRef(0)
  const flowing = useRef(false)
  const get = useThree((s) => s.get)
  const mouth = useMemo(() => new THREE.Vector3(), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useEffect(() => () => void (document.body.style.cursor = ''), [])

  const grab = (e: { stopPropagation: () => void; nativeEvent: PointerEvent }) => {
    e.stopPropagation()
    const startY = e.nativeEvent.clientY
    const startTilt = useLab.getState().tilt
    const controls = get().controls as unknown as { enabled: boolean } | null // stop the camera orbiting while the bottle is held
    if (controls) controls.enabled = false
    document.body.style.cursor = 'grabbing'
    const move = (ev: PointerEvent) => useLab.getState().setTilt(Math.min(MAX_TILT, Math.max(0, startTilt + (startY - ev.clientY) * 0.01)))
    const up = () => {
      useLab.getState().setTilt(0) // letting go sets the bottle upright again
      if (controls) controls.enabled = true
      document.body.style.cursor = ''
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  useFrame(({ clock }, dt) => {
    const { tilt, container, pour } = useLab.getState()
    group.current.visible = !!held
    if (!held) return
    const g = group.current
    g.rotation.z += (tilt - g.rotation.z) * Math.min(1, dt * 10)
    const full = container.volumeMl >= MAX_ML
    const rate = full ? 0 : flowAt(g.rotation.z)
    if (rate > 0 && !flowing.current) sfx.pour()
    flowing.current = rate > 0
    pending.current += rate * dt
    // batch what flowed into one pour at most every 0.4 s, so reactions and sounds do not fire every frame
    const now = clock.elapsedTime
    if (pending.current > 0.005 && (now - lastPour.current > 0.4 || rate === 0)) {
      pour(held, pending.current, true)
      pending.current = 0
      lastPour.current = now
    }
    // visuals: a stream when it flows fast, falling drops when it only trickles
    mouth.set(0, 0.5 * BOTTLE_SCALE, 0).applyEuler(g.rotation).add(g.position)
    const surface = 0.05 + (Math.min(container.volumeMl, MAX_ML) / MAX_ML) * (BEAKER_H - 0.1)
    const fast = rate > 0.35
    stream.current.visible = fast
    if (fast) {
      stream.current.position.set(mouth.x, (mouth.y + surface) / 2, mouth.z)
      stream.current.scale.set(0.4 + rate * 0.5, mouth.y - surface, 0.4 + rate * 0.5)
    }
    drops.current.visible = rate > 0 && !fast
    if (drops.current.visible)
      for (let i = 0; i < DROPS; i++) {
        const k = (clock.elapsedTime * 1.6 + i / DROPS) % 1
        dummy.position.set(mouth.x, mouth.y - k * (mouth.y - surface), mouth.z)
        dummy.scale.setScalar(0.045)
        dummy.updateMatrix()
        drops.current.setMatrixAt(i, dummy.matrix)
      }
    drops.current.instanceMatrix.needsUpdate = true
  })

  const chem = held ? chemicals[held] : null
  const color = chem?.color ?? '#d6ecff'
  return (
    <>
      <group ref={group} position={BOTTLE_AT} scale={BOTTLE_SCALE} visible={false}
        onPointerDown={grab}
        onPointerOver={() => void (document.body.style.cursor = 'grab')}
        onPointerOut={() => void (document.body.style.cursor = '')}
      >
        <mesh castShadow>
          <cylinderGeometry args={[0.22, 0.24, 0.6, 24]} />
          <meshStandardMaterial color="#e7f5ff" roughness={0.1} transparent opacity={0.3} depthWrite={false} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <cylinderGeometry args={[0.19, 0.21, 0.4, 24]} />
          <meshStandardMaterial color={color} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.08, 0.13, 0.2, 16]} />
          <meshStandardMaterial color="#e7f5ff" roughness={0.1} transparent opacity={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.245]}>
          <planeGeometry args={[0.28, 0.24]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        {/* larger invisible handle so the bottle is easy to grab on a phone */}
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 1.2, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
      <mesh ref={stream} visible={false}>
        <cylinderGeometry args={[0.035, 0.05, 1, 10]} />
        <meshStandardMaterial color={color} transparent opacity={0.8} />
      </mesh>
      <instancedMesh ref={drops} args={[undefined, undefined, DROPS]} visible={false}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color={color} transparent opacity={0.85} />
      </instancedMesh>
    </>
  )
}

// Steam drifts off the surface once the beaker is hot; it thickens towards boiling.
const STEAM = 18
function Steam() {
  const container = useLab((s) => s.container)
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const mat = useRef<THREE.MeshStandardMaterial>(null!)
  const seeds = useMemo(() => Array.from({ length: STEAM }, () => [Math.random(), Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const hot = container.volumeMl > 0 ? Math.min(1, Math.max(0, (container.tempC - 55) / 45)) : 0
  useFrame(({ clock }) => {
    mesh.current.visible = hot > 0
    if (!hot) return
    const t = clock.elapsedTime
    const surface = (Math.min(container.volumeMl, MAX_ML) / MAX_ML) * (BEAKER_H - 0.1)
    mat.current.opacity = 0.35 * hot
    seeds.forEach(([a, r, s], i) => {
      const k = (t * (0.15 + s * 0.15) + a) % 1
      dummy.position.set(Math.sin(a * 9 + t * 0.7) * 0.5 * r + k * 0.3, surface + k * 2.6, Math.cos(a * 7 + t * 0.5) * 0.5 * r)
      dummy.scale.setScalar((0.15 + k * 0.45) * (1 - k * 0.5))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, STEAM]} visible={false}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial ref={mat} color="#ffffff" transparent depthWrite={false} />
    </instancedMesh>
  )
}

// Camera glides in from further back when the lab opens.
function Intro() {
  const camera = useThree((s) => s.camera)
  const start = useRef(-1)
  const [from, to] = useMemo(() => [new THREE.Vector3(3.5, 6, 11), camera.position.clone()], [camera])
  useFrame(() => {
    if (start.current < 0) start.current = performance.now()
    const k = (performance.now() - start.current) / 1800
    if (k >= 1 || useSettings.getState().reduceMotion) return
    camera.position.lerpVectors(from, to, ease(Math.max(0, k)))
  })
  return null
}

// Sparks out of the beaker mouth: big orange burst on explosions, small golden one on any visible reaction.
const SPARKS = 60
function Sparks() {
  const { effects, effectTick, log } = useLab()
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const mat = useRef<THREE.MeshBasicMaterial>(null!)
  const start = useRef(-1e9)
  const power = useRef(1)
  const dirs = useMemo(() => Array.from({ length: SPARKS }, () => new THREE.Vector3(Math.random() - 0.5, 0.6 + Math.random(), Math.random() - 0.5).normalize()), [])
  const speed = useMemo(() => dirs.map(() => 2 + Math.random() * 3), [dirs])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useEffect(() => {
    if (!effectTick) return
    const boom = effects.some((e) => e.type === 'explosion')
    if (!boom && !(log.at(-1)?.reactions.length && effects.length)) return
    start.current = performance.now()
    power.current = boom ? 1 : 0.45
    mat.current.color.set(boom ? '#ff9f1c' : '#ffe066')
  }, [effectTick, effects, log])
  useFrame(() => {
    const t = (performance.now() - start.current) / 1000
    mesh.current.visible = t < 1.4
    if (!mesh.current.visible) return
    dirs.forEach((d, i) => {
      const v = speed[i] * power.current
      dummy.position.set(d.x * v * t, BEAKER_H + d.y * v * t - 4.9 * t * t, d.z * v * t)
      dummy.scale.setScalar(0.04 * (1 - t / 1.4) * (0.5 + power.current))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, SPARKS]} visible={false}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial ref={mat} blending={THREE.AdditiveBlending} depthWrite={false} transparent />
    </instancedMesh>
  )
}

// Foam (elephant toothpaste, sugar snake): puffs pile up out of the beaker mouth, then settle.
const PUFFS = 60
function Foam() {
  const { effects, effectTick } = useLab()
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const mat = useRef<THREE.MeshStandardMaterial>(null!)
  const start = useRef(-1e9)
  const seeds = useMemo(() => Array.from({ length: PUFFS }, (_, i) => [Math.random(), Math.random(), i / PUFFS]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useEffect(() => {
    const foam = effects.find((e) => e.type === 'foam')
    if (foam && foam.type === 'foam') {
      start.current = performance.now()
      mat.current.color.set(foam.color)
    }
  }, [effectTick, effects])
  useFrame(() => {
    const t = (performance.now() - start.current) / 1000
    mesh.current.visible = t < 12
    if (!mesh.current.visible) return
    const grow = Math.min(1, t / 2.5) * (t > 9 ? Math.max(0, (12 - t) / 3) : 1)
    seeds.forEach(([a, r, k], i) => {
      const h = k * 2.4 * grow // column rising above the rim, spilling outward
      const spread = 0.3 + k * 1.1 * grow
      dummy.position.set(Math.cos(a * 6.28) * r * spread, BEAKER_H - 0.3 + h, Math.sin(a * 6.28) * r * spread)
      dummy.scale.setScalar((0.18 + r * 0.16) * Math.min(1, grow * 1.5))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PUFFS]} visible={false}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial ref={mat} roughness={0.9} />
    </instancedMesh>
  )
}

// Smoke / steam: soft spheres drifting up and fading.
const WISPS = 24
function Smoke() {
  const { effects, effectTick } = useLab()
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const mat = useRef<THREE.MeshStandardMaterial>(null!)
  const start = useRef(-1e9)
  const seeds = useMemo(() => Array.from({ length: WISPS }, () => [Math.random(), Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useEffect(() => {
    const smoke = effects.find((e) => e.type === 'smoke')
    if (smoke && smoke.type === 'smoke') {
      start.current = performance.now()
      mat.current.color.set(smoke.color)
    }
  }, [effectTick, effects])
  useFrame(() => {
    const t = (performance.now() - start.current) / 1000
    mesh.current.visible = t < 5
    if (!mesh.current.visible) return
    mat.current.opacity = 0.45 * (1 - t / 5)
    seeds.forEach(([a, r, s], i) => {
      const k = (t * (0.3 + s * 0.3) + a) % 1
      dummy.position.set(Math.sin(a * 9 + t) * 0.5 * r, BEAKER_H + k * 2.5, Math.cos(a * 7 + t) * 0.5 * r)
      dummy.scale.setScalar(0.2 + k * 0.5)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, WISPS]} visible={false}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial ref={mat} transparent depthWrite={false} />
    </instancedMesh>
  )
}

// Heating ring around the beaker base glows red as the temperature rises.
function HotPlate() {
  const temp = useLab((s) => s.container.tempC)
  const heat = Math.min(1, Math.max(0, (temp - 30) / 120))
  return (
    <group>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[BEAKER_R + 0.02, BEAKER_R + 0.35, 48]} />
        <meshStandardMaterial color="#343a40" />
      </mesh>
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[BEAKER_R + 0.1, BEAKER_R + 0.25, 48]} />
        <meshStandardMaterial color={heat > 0 ? '#5c1a1a' : '#495057'} emissive="#ff3b1f" emissiveIntensity={heat * 2.5} />
      </mesh>
      {heat > 0 && <pointLight position={[0, 0.3, 0]} color="#ff6b3d" intensity={heat * 6} distance={3} />}
    </group>
  )
}

export default function LabScene() {
  const g = GRAPHICS[useSettings((s) => s.graphics)]
  return (
    <>
    <Canvas camera={{ position: [0, 3.2, 6.5], fov: 42 }} shadows={g.shadows} dpr={g.dpr}>
      <color attach="background" args={['#c9d4ff']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 7, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      {/* Local light-formers instead of a downloaded HDRI, so the lab works offline. */}
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} />
        <Lightformer intensity={1.5} color="#ffd6f0" position={[-5, 2, 2]} scale={[5, 5, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.5} color="#c3fae8" position={[5, 2, 2]} scale={[5, 5, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
      <Bench w={8} d={4} />
      <LabProps />
      <Beaker />
      <Liquid />
      <Precipitate />
      <Bubbles />
      <PourAndExplosion />
      <HeldBottle />
      <Sparks />
      <Steam />
      <Intro />
      <spotLight position={[0, 6.5, 2.5]} angle={0.38} penumbra={0.7} intensity={70} color="#fff4e0" />
      <Foam />
      <Smoke />
      <HotPlate />
      <OrbitControls makeDefault target={[0, 1, 0]} minDistance={3} maxDistance={10} maxPolarAngle={Math.PI / 2.15} enablePan={false} />
      <SceneMover />
    </Canvas>
    <SceneButtons />
    </>
  )
}
