import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useSettings } from '../stores/settingsStore'

// Bunsen burner with a hose to the gas tap, salts on watch glasses, and a nichrome loop that dips into the chosen
// salt and carries it into the flame. The flame only takes the metal's colour while the loop is in it.

export type FlameSample = { id: string; color: string; crystal: string }
type Props = { samples: FlameSample[]; sample: FlameSample | null; testAt: number }

export const TEST_MS = 4000
const FLAME: [number, number, number] = [0, 1.95, 0]
const REST = new THREE.Vector3(-1.5, 1.4, 0.7)
const BLUE = new THREE.Color('#5b8cff')
const dishX = (i: number, n: number) => (i - (n - 1) / 2) * 0.78
const ease = (x: number) => x * x * (3 - 2 * x)

// loop position over the test: rest → dip into the dish → into the flame (wiggling) → back to rest
function loopAt(t: number, dish: THREE.Vector3, out: THREE.Vector3) {
  const flame = new THREE.Vector3(FLAME[0] - 0.05, FLAME[1] - 0.25, FLAME[2])
  const above = dish.clone().setY(dish.y + 0.6)
  if (t < 0.25) return out.lerpVectors(REST, above, ease(t / 0.25))
  if (t < 0.35) return out.lerpVectors(above, dish, ease((t - 0.25) / 0.1))
  if (t < 0.5) return out.lerpVectors(dish, flame, ease((t - 0.35) / 0.15))
  if (t < 0.88) return out.copy(flame).add(new THREE.Vector3(Math.sin(t * 90) * 0.04, Math.sin(t * 60) * 0.03, 0))
  return out.lerpVectors(flame, REST, ease((t - 0.88) / 0.12))
}
const inFlame = (t: number) => t > 0.48 && t < 0.9

function Burner() {
  const hose = useMemo(
    () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.3, 0.32, 0), new THREE.Vector3(0.8, 0.12, 0.1), new THREE.Vector3(1.6, 0.08, -0.4), new THREE.Vector3(2.2, 0.3, -1.3),
    ]), 40, 0.045, 10),
    [],
  )
  return (
    <group>
      {/* weighted base */}
      <mesh position={[0, 0.06, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.55, 0.12, 6]} />
        <meshStandardMaterial color="#212529" metalness={0.4} roughness={0.5} />
      </mesh>
      {/* gas inlet nozzle */}
      <mesh position={[0.2, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.05, 0.32, 12]} />
        <meshStandardMaterial color="#c9a227" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* barrel with the air-hole collar */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.11, 1.3, 24]} />
        <meshStandardMaterial color="#d0d5db" metalness={0.95} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.135, 0.135, 0.18, 24]} />
        <meshStandardMaterial color="#c9a227" metalness={0.9} roughness={0.25} />
      </mesh>
      {[0, Math.PI].map((a) => (
        <mesh key={a} position={[Math.sin(a) * 0.136, 0.38, Math.cos(a) * 0.136]} rotation={[0, a, 0]}>
          <planeGeometry args={[0.08, 0.08]} />
          <meshBasicMaterial color="#111" side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[0, 1.5, 0]}>
        <torusGeometry args={[0.095, 0.015, 8, 24]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.9} roughness={0.3} />
      </mesh>
      {/* rubber hose to the gas tap */}
      <mesh geometry={hose} castShadow>
        <meshStandardMaterial color="#e8590c" roughness={0.6} />
      </mesh>
      <group position={[2.25, 0, -1.35]}>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[0.18, 0.5, 0.18]} />
          <meshStandardMaterial color="#868e96" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.52, 0]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.05, 0.3, 0.05]} />
          <meshStandardMaterial color="#fab005" />
        </mesh>
      </group>
    </group>
  )
}

function Flame({ sample, testAt }: Pick<Props, 'sample' | 'testAt'>) {
  const outer = useRef<THREE.Mesh>(null!)
  const outerMat = useRef<THREE.MeshBasicMaterial>(null!)
  const inner = useRef<THREE.Mesh>(null!)
  const veil = useRef<THREE.Mesh>(null!) // softer, wider outer layer so the flame is not a hard cone
  const halo = useRef<THREE.Mesh>(null!)
  const haloMat = useRef<THREE.MeshBasicMaterial>(null!)
  const light = useRef<THREE.PointLight>(null!)
  const embers = useRef<THREE.InstancedMesh>(null!)
  const emberMat = useRef<THREE.MeshBasicMaterial>(null!)
  const target = useMemo(() => new THREE.Color(), [])
  const seeds = useMemo(() => Array.from({ length: 28 }, () => [Math.random(), Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const k = (performance.now() - testAt) / TEST_MS
    const on = !!sample && inFlame(k)
    const mg = on && sample.id === 'Mg'
    target.set(on ? sample.color : '#5b8cff')
    outerMat.current.color.lerp(target, Math.min(1, dt * 8))
    haloMat.current.color.copy(outerMat.current.color)
    light.current.color.copy(on ? outerMat.current.color : BLUE)
    const big = mg ? 1.9 : on ? 1.35 : 1
    const flick = 1 + Math.sin(t * 17) * 0.06 + Math.sin(t * 29) * 0.04
    outer.current.scale.set(big * (1 + Math.sin(t * 23) * 0.03), big * flick, big)
    outer.current.position.y = FLAME[1] - 0.45 + (big * 1.1) / 2
    inner.current.scale.set(1, 1 + Math.sin(t * 31) * 0.05, 1)
    halo.current.scale.setScalar((on ? (mg ? 1.3 : 0.7) : 0.35) * flick)
    haloMat.current.opacity = on ? (mg ? 0.3 : 0.1) : 0.05
    veil.current.scale.copy(outer.current.scale).multiplyScalar(1.35)
    veil.current.position.y = outer.current.position.y + 0.08
    light.current.intensity = (mg ? 45 : on ? 16 : 4) * flick
    // glowing embers ride up with the hot gas while a salt burns
    embers.current.visible = on && !useSettings.getState().reduceMotion
    if (!embers.current.visible) return
    emberMat.current.color.copy(outerMat.current.color)
    seeds.forEach(([a, b, c], i) => {
      const p = (t * (0.6 + c * 0.6) + a) % 1
      dummy.position.set(Math.sin(a * 30 + t * 3) * 0.12 * p, FLAME[1] - 0.2 + p * 1.6 * big, Math.cos(a * 20) * 0.12 * p)
      dummy.scale.setScalar(0.02 * (1 - p) * (1 + b))
      dummy.updateMatrix()
      embers.current.setMatrixAt(i, dummy.matrix)
    })
    embers.current.instanceMatrix.needsUpdate = true
  })
  return (
    <group>
      <mesh ref={outer} position={[0, FLAME[1], 0]}>
        <coneGeometry args={[0.2, 1.1, 32, 1, true]} />
        <meshBasicMaterial ref={outerMat} transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={veil} position={[0, FLAME[1], 0]}>
        <coneGeometry args={[0.2, 1.1, 32, 1, true]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={inner} position={[0, 1.72, 0]}>
        <coneGeometry args={[0.08, 0.38, 24, 1, true]} />
        <meshBasicMaterial color="#2f6bff" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh ref={halo} position={[0, FLAME[1] + 0.1, 0]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial ref={haloMat} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <pointLight ref={light} position={[0, FLAME[1], 0.4]} distance={8} />
      <instancedMesh ref={embers} args={[undefined, undefined, 28]} visible={false}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial ref={emberMat} blending={THREE.AdditiveBlending} transparent depthWrite={false} />
      </instancedMesh>
    </group>
  )
}

function Wire({ samples, sample, testAt }: Props) {
  const group = useRef<THREE.Group>(null!)
  const loopMat = useRef<THREE.MeshStandardMaterial>(null!)
  const dish = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const k = (performance.now() - testAt) / TEST_MS
    const i = sample ? samples.findIndex((s) => s.id === sample.id) : -1
    if (i < 0 || k > 1) group.current.position.copy(REST)
    else loopAt(k, dish.set(dishX(i, samples.length), 0.2, 1.4), group.current.position)
    // the loop glows red-hot inside the flame
    loopMat.current.emissiveIntensity = i >= 0 && inFlame(k) ? 1.6 : 0
  })
  return (
    <group ref={group} position={REST}>
      <mesh>
        <torusGeometry args={[0.07, 0.012, 8, 24]} />
        <meshStandardMaterial ref={loopMat} color="#ced4da" emissive="#ff6b3d" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* nichrome wire and the glass rod holder pointing up and away */}
      <mesh position={[-0.3, 0.12, 0]} rotation={[0, 0, Math.PI / 2.6]}>
        <cylinderGeometry args={[0.008, 0.008, 0.55, 6]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.9} />
      </mesh>
      <mesh position={[-0.9, 0.36, 0]} rotation={[0, 0, Math.PI / 2.6]}>
        <cylinderGeometry args={[0.035, 0.035, 0.9, 12]} />
        <meshStandardMaterial color="#e7f5ff" roughness={0.05} transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function Dishes({ samples, pick }: { samples: FlameSample[]; pick: (s: FlameSample) => void }) {
  return (
    <group position={[0, 0, 1.4]}>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[samples.length * 0.78 + 0.2, 0.06, 0.7]} />
        <meshStandardMaterial color="#f1f3f5" roughness={0.6} />
      </mesh>
      {samples.map((s, i) => (
        <group key={s.id} position={[dishX(i, samples.length), 0.07, 0]} onClick={(e) => (e.stopPropagation(), pick(s))}>
          {/* watch glass */}
          <mesh position={[0, 0.32, 0]} rotation={[Math.PI, 0, 0]}>
            <sphereGeometry args={[0.34, 28, 8, 0, Math.PI * 2, 0, 0.55]} />
            <meshStandardMaterial color="#e7f5ff" roughness={0.05} transparent opacity={0.35} side={THREE.DoubleSide} />
          </mesh>
          {/* small heap of salt crystals */}
          {[[0, 0], [0.08, 0.05], [-0.07, 0.04], [0.02, -0.08], [-0.05, -0.05]].map(([x, z], j) => (
            <mesh key={j} position={[x, 0.08 + (j === 0 ? 0.03 : 0), z]} rotation={[j, j * 2, 0]}>
              <boxGeometry args={[0.07, 0.07, 0.07]} />
              <meshStandardMaterial color={s.crystal} roughness={0.4} />
            </mesh>
          ))}
          {/* colour tag on the tray edge */}
          <mesh position={[0, -0.03, 0.33]}>
            <boxGeometry args={[0.3, 0.05, 0.02]} />
            <meshStandardMaterial color={s.color} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function FlameRig({ samples, sample, testAt, pick }: Props & { pick: (s: FlameSample) => void }) {
  return (
    <group>
      <Burner />
      <Flame sample={sample} testAt={testAt} />
      <Wire samples={samples} sample={sample} testAt={testAt} />
      <Dishes samples={samples} pick={pick} />
    </group>
  )
}
