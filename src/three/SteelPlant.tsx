import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useSettings } from '../stores/settingsStore'

// A small steelworks: hot-blast stoves feed a cut-away blast furnace (charged by a skip hoist), molten iron is tapped
// into a ladle, an oxygen converter blows the carbon out, then tilts and pours the steel into a mould where it cools.

export type Product = { color: string; metal: number; rough: number }
type Props = {
  charge: { id: string; color: string }[]
  blastStep: number
  molten: boolean
  loadAt: number
  blowAt: number
  castAt: number
  product: Product | null
}

const FURNACE_X = -2.2
const CONVERTER_X = 1.7
const MOULD_X = 2.6 // under the converter mouth when it is tipped over
const BLOW_MS = 1800
const CAST_MS = 2600
const COOL_MS = 4000
const HOT = new THREE.Color('#ff6a00')
const since = (t: number) => performance.now() - t

const SHELL = [[0.01, 0], [1.0, 0], [1.15, 0.6], [1.0, 2.4], [0.6, 3.6], [0.6, 3.9]] as const
// furnace radius at height y, for fitting the charge layers inside
const radiusAt = (y: number) => {
  for (let i = 1; i < SHELL.length; i++) {
    const [r0, y0] = SHELL[i - 1], [r1, y1] = SHELL[i]
    if (y <= y1) return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0 || 1)
  }
  return SHELL.at(-1)![0]
}

function Metal({ color = '#6b7680', rough = 0.45 }: { color?: string; rough?: number }) {
  return <meshStandardMaterial color={color} metalness={0.75} roughness={rough} />
}

function Pipe({ from, to, r = 0.07, color }: { from: [number, number, number]; to: [number, number, number]; r?: number; color?: string }) {
  const { pos, quat, len } = useMemo(() => {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to)
    const dir = b.clone().sub(a)
    return {
      pos: a.clone().add(b).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()),
      len: dir.length(),
    }
  }, [from, to])
  return (
    <mesh position={pos} quaternion={quat} castShadow>
      <cylinderGeometry args={[r, r, len, 14]} />
      <Metal color={color} />
    </mesh>
  )
}

// Glowing liquid metal: the emissive strength flickers a little, like a real melt.
function Melt({ intensity = 1.6 }: { intensity?: number }) {
  const mat = useRef<THREE.MeshStandardMaterial>(null!)
  useFrame(({ clock }) => {
    mat.current.emissiveIntensity = intensity * (1 + Math.sin(clock.elapsedTime * 7) * 0.12 + Math.sin(clock.elapsedTime * 13) * 0.06)
  })
  return <meshStandardMaterial ref={mat} color="#ff7b00" emissive="#ff4500" roughness={0.3} />
}

function Sparks({ count, origin, spread, up, active, color = '#ffb347' }: { count: number; origin: [number, number, number]; spread: number; up: number; active: () => boolean; color?: string }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const seeds = useMemo(() => Array.from({ length: count }, () => [Math.random(), Math.random(), Math.random()]), [count])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    mesh.current.visible = active() && !useSettings.getState().reduceMotion
    if (!mesh.current.visible) return
    seeds.forEach(([a, b, c], i) => {
      const t = (clock.elapsedTime * (0.8 + c) + a) % 1
      dummy.position.set(origin[0] + Math.cos(a * 40) * spread * t, origin[1] + up * t - 1.5 * t * t * b, origin[2] + Math.sin(a * 40) * spread * t)
      dummy.scale.setScalar(0.025 * (1 - t))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} visible={false}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color={color} blending={THREE.AdditiveBlending} depthWrite={false} transparent />
    </instancedMesh>
  )
}

function Smoke({ origin, active }: { origin: [number, number, number]; active: () => boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const seeds = useMemo(() => Array.from({ length: 14 }, () => [Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    mesh.current.visible = active()
    if (!mesh.current.visible) return
    seeds.forEach(([a, b], i) => {
      const t = (clock.elapsedTime * 0.25 + a) % 1
      dummy.position.set(origin[0] + t * 0.8 + Math.sin(a * 9 + clock.elapsedTime) * 0.1, origin[1] + t * 1.6, origin[2] + (b - 0.5) * 0.3)
      dummy.scale.setScalar(0.12 + t * 0.35)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 14]} visible={false}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial color="#adb5bd" transparent opacity={0.35} depthWrite={false} />
    </instancedMesh>
  )
}

function BlastFurnace({ charge, blastStep, molten, loadAt }: Pick<Props, 'charge' | 'blastStep' | 'molten' | 'loadAt'>) {
  const shell = useMemo(() => SHELL.map(([x, y]) => new THREE.Vector2(x, y)), [])
  const lining = useMemo(() => SHELL.map(([x, y]) => new THREE.Vector2(Math.max(0.01, x * 0.9), y)), [])
  const layers = useRef<THREE.Group>(null!)
  const skip = useRef<THREE.Group>(null!)
  const light = useRef<THREE.PointLight>(null!)
  const hot = blastStep > 0
  // skip hoist rail: from the ground behind the furnace up to the throat, so it does not hide the cut-away
  const railFrom = useMemo(() => new THREE.Vector3(1.5, 0.15, -1.2), [])
  const railTo = useMemo(() => new THREE.Vector3(0.3, 3.95, -0.3), [])
  // charge: repeating ore / coke / limestone bands, as in a real furnace
  const bands = useMemo(() => {
    if (!charge.length) return []
    const out: { y: number; color: string; r: number }[] = []
    for (let y = 1.95, i = 0; y < 3.5; y += 0.16, i++) out.push({ y, color: charge[i % charge.length].color, r: radiusAt(y) * 0.86 })
    return out
  }, [charge])

  useFrame(({ clock }) => {
    light.current.intensity = hot ? 14 + Math.sin(clock.elapsedTime * 9) * 3 : 0
    // bands creep down while the furnace runs (the burden sinks as iron melts out below)
    if (layers.current) layers.current.position.y = hot && !useSettings.getState().reduceMotion ? -((clock.elapsedTime * 0.04) % 0.16) : 0
    const k = Math.min(1, since(loadAt) / 1400)
    const s = k < 0.5 ? k * 2 : 2 - k * 2 // up then back down
    skip.current.position.lerpVectors(railFrom, railTo, Math.sin((s * Math.PI) / 2))
  })

  return (
    <group position={[FURNACE_X, 0, 0]}>
      {/* steel shell and refractory brick lining, cut open towards the viewer */}
      <mesh castShadow>
        <latheGeometry args={[shell, 48, Math.PI * 0.35, Math.PI * 1.55]} />
        <meshStandardMaterial color="#59636d" metalness={0.6} roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <latheGeometry args={[lining, 48, Math.PI * 0.35, Math.PI * 1.55]} />
        <meshStandardMaterial color="#a8553f" roughness={0.95} side={THREE.DoubleSide} emissive="#ff3d00" emissiveIntensity={hot ? 0.15 : 0} />
      </mesh>
      {[0.45, 1.5, 2.4, 3.2].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radiusAt(y) + 0.03, 0.035, 8, 48, Math.PI * 1.55]} />
          <Metal color="#3d454d" />
        </mesh>
      ))}

      {/* burden inside: layers glow hotter towards the bottom once the blast is on */}
      <group ref={layers}>
        {bands.map((b, i) => (
          <mesh key={i} position={[0, b.y, 0]}>
            <cylinderGeometry args={[b.r, b.r, 0.15, 32]} />
            <meshStandardMaterial
              color={b.color}
              roughness={1}
              emissive="#ff4500"
              emissiveIntensity={hot ? Math.max(0, 1 - (b.y - 1.9) / 1.2) * 0.9 : 0}
            />
          </mesh>
        ))}
      </group>
      {blastStep >= 3 && (
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.92, 0.95, 0.42, 40]} />
          <Melt />
        </mesh>
      )}
      {blastStep >= 5 && (
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.98, 0.95, 0.18, 40]} />
          <meshStandardMaterial color="#6c757d" roughness={1} emissive="#ff6b00" emissiveIntensity={0.25} />
        </mesh>
      )}
      <pointLight ref={light} position={[0, 1, 0.9]} color="#ff7b22" distance={7} />
      <Sparks count={40} origin={[0, 0.9, 0.2]} spread={0.5} up={2.4} active={() => hot && !molten} />

      {/* bustle pipe ring and tuyeres with glowing tips */}
      <mesh position={[0, 1.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.09, 12, 48]} />
        <Metal color="#4a535c" />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        const out: [number, number, number] = [Math.cos(a) * 1.55, 1.25, Math.sin(a) * 1.55]
        const tip: [number, number, number] = [Math.cos(a) * 1.08, 0.8, Math.sin(a) * 1.08]
        return (
          <group key={i}>
            <Pipe from={out} to={tip} r={0.045} color="#4a535c" />
            <mesh position={tip}>
              <sphereGeometry args={[0.06, 10, 8]} />
              <meshStandardMaterial color="#ffb347" emissive="#ff6b00" emissiveIntensity={hot ? 2.5 : 0} />
            </mesh>
          </group>
        )
      })}

      {/* top: gas uptakes to a dust catcher behind the furnace */}
      <Pipe from={[0.25, 3.85, 0]} to={[0.25, 4.5, 0]} r={0.09} />
      <Pipe from={[-0.25, 3.85, 0]} to={[-0.25, 4.5, 0]} r={0.09} />
      <Pipe from={[-0.3, 4.5, 0]} to={[0.3, 4.5, 0]} r={0.1} />
      <Pipe from={[0, 4.5, 0]} to={[0.9, 2.6, -1.4]} r={0.1} />
      <mesh position={[0.9, 1.6, -1.4]} castShadow>
        <cylinderGeometry args={[0.35, 0.12, 2, 20]} />
        <Metal color="#68737d" />
      </mesh>
      <Smoke origin={[0, 4.6, 0]} active={() => hot} />

      {/* skip hoist that carries the charge to the top */}
      <Pipe from={[railFrom.x, railFrom.y, railFrom.z - 0.12]} to={[railTo.x, railTo.y, railTo.z - 0.12]} r={0.03} color="#343a40" />
      <Pipe from={[railFrom.x, railFrom.y, railFrom.z + 0.12]} to={[railTo.x, railTo.y, railTo.z + 0.12]} r={0.03} color="#343a40" />
      <group ref={skip}>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.32, 0.22, 0.3]} />
          <meshStandardMaterial color="#f08c00" metalness={0.4} roughness={0.5} />
        </mesh>
      </group>

      {/* tap hole trough towards the ladle */}
      <mesh position={[1.45, 0.32, 0.55]} rotation={[0, -0.35, -0.18]}>
        <boxGeometry args={[1.1, 0.08, 0.22]} />
        <meshStandardMaterial color="#495057" roughness={0.9} />
      </mesh>
      {molten && (
        <mesh position={[1.45, 0.37, 0.55]} rotation={[0, -0.35, -0.18]}>
          <boxGeometry args={[1.05, 0.03, 0.14]} />
          <Melt intensity={2} />
        </mesh>
      )}
    </group>
  )
}

// Two hot-blast stoves behind the furnace heat the air that the bustle pipe blows in.
function Stoves({ hot }: { hot: boolean }) {
  return (
    <group>
      {[[-3.9, -1.3], [-3.0, -1.7]].map(([x, z]) => (
        <group key={x} position={[x, 0, z]}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <cylinderGeometry args={[0.36, 0.38, 2.8, 24]} />
            <Metal color="#7a8590" rough={0.55} />
          </mesh>
          <mesh position={[0, 2.8, 0]}>
            <sphereGeometry args={[0.36, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <Metal color="#7a8590" />
          </mesh>
          <mesh position={[0, 0.5, 0.37]}>
            <circleGeometry args={[0.1, 16]} />
            <meshStandardMaterial color="#212529" emissive="#ff6b00" emissiveIntensity={hot ? 1.5 : 0} />
          </mesh>
        </group>
      ))}
      <Pipe from={[-3.9, 1.25, -1.3]} to={[-3.0, 1.25, -1.7]} r={0.1} color="#4a535c" />
      <Pipe from={[-3.0, 1.25, -1.7]} to={[FURNACE_X - 0.6, 1.25, -1.43]} r={0.1} color="#4a535c" />
    </group>
  )
}

function Ladle({ molten }: { molten: boolean }) {
  const fill = useRef<THREE.Mesh>(null!)
  const start = useRef(0)
  useFrame(() => {
    if (molten && !start.current) start.current = performance.now()
    if (!molten) start.current = 0
    const k = molten ? Math.min(1, since(start.current) / 2500) : 0
    fill.current.visible = k > 0.01
    fill.current.scale.y = Math.max(0.01, k)
    fill.current.position.y = 0.12 + (0.5 * k) / 2
  })
  const cup = useMemo(() => [[0.01, 0], [0.38, 0], [0.45, 0.65], [0.48, 0.68]].map(([x, y]) => new THREE.Vector2(x, y)), [])
  return (
    <group position={[-0.05, 0.16, 1.0]}>
      <mesh castShadow>
        <latheGeometry args={[cup, 32]} />
        <meshStandardMaterial color="#495057" metalness={0.5} roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={fill} visible={false}>
        <cylinderGeometry args={[0.42, 0.37, 0.5, 28]} />
        <Melt />
      </mesh>
      {/* rail car */}
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[0.9, 0.12, 0.6]} />
        <Metal color="#343a40" />
      </mesh>
    </group>
  )
}

const PEAR = [[0.01, 0], [0.42, 0], [0.58, 0.22], [0.62, 0.85], [0.46, 1.25], [0.3, 1.45], [0.3, 1.55]] as const

function Converter({ molten, blowAt, castAt, product }: Pick<Props, 'molten' | 'blowAt' | 'castAt' | 'product'>) {
  const vessel = useRef<THREE.Group>(null!)
  const lance = useRef<THREE.Group>(null!)
  const flame = useRef<THREE.Mesh>(null!)
  const pour = useRef<THREE.Mesh>(null!)
  const bar = useRef<THREE.MeshStandardMaterial>(null!)
  const glow = useRef<THREE.PointLight>(null!)
  const pear = useMemo(() => PEAR.map(([x, y]) => new THREE.Vector2(x, y)), [])
  const target = useMemo(() => new THREE.Color(), [])
  const blowing = () => since(blowAt) < BLOW_MS
  useFrame(({ clock }) => {
    const b = since(blowAt) / BLOW_MS
    const blow = b < 1
    // the oxygen lance drops into the mouth, blows, then lifts out
    const down = blow ? Math.sin(Math.min(1, b) * Math.PI) : 0
    lance.current.position.y = 3.9 - down * 1.5
    flame.current.visible = blow && down > 0.6
    flame.current.scale.y = 0.8 + Math.sin(clock.elapsedTime * 30) * 0.2
    // casting: tilt over, pour, tilt back
    const c = since(castAt) / CAST_MS
    const tilt = c < 1 ? Math.sin(Math.min(1, c) * Math.PI) * 1.65 : 0
    vessel.current.rotation.z = -tilt
    pour.current.visible = c > 0.3 && c < 0.75
    glow.current.intensity = (blow ? 18 : molten ? 4 : 0) + (pour.current.visible ? 10 : 0)
    // the cast bar cools from orange heat to the colour of the finished steel
    if (product) {
      const cool = Math.min(1, Math.max(0, (since(castAt) - CAST_MS * 0.6) / COOL_MS))
      target.set(product.color)
      bar.current.color.copy(HOT).lerp(target, cool)
      bar.current.emissiveIntensity = (1 - cool) * 1.8
      bar.current.metalness = product.metal * cool
      bar.current.roughness = 0.5 + (product.rough - 0.5) * cool
    }
  })
  return (
    <group position={[CONVERTER_X, 0, 0]}>
      {/* trunnion supports */}
      {[-0.85, 0.85].map((z) => (
        <mesh key={z} position={[0, 0.6, z]} castShadow>
          <boxGeometry args={[0.25, 1.2, 0.18]} />
          <Metal color="#495057" />
        </mesh>
      ))}
      <group ref={vessel} position={[0, 1.15, 0]}>
        <group position={[0, -0.75, 0]}>
          <mesh castShadow>
            <latheGeometry args={[pear, 40]} />
            <meshStandardMaterial color="#59636d" metalness={0.6} roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
          {/* molten bath seen through the mouth */}
          {molten && (
            <mesh position={[0, 1.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.28, 24]} />
              <Melt intensity={2.2} />
            </mesh>
          )}
          <mesh ref={flame} position={[0, 1.85, 0]} visible={false}>
            <coneGeometry args={[0.28, 0.8, 18, 1, true]} />
            <meshBasicMaterial color="#ffd43b" transparent opacity={0.85} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
          <pointLight ref={glow} position={[0, 1.9, 0.3]} color="#ffa94d" distance={6} />
        </group>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.66, 0.06, 10, 40]} />
          <Metal color="#343a40" />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.8, 12]} />
          <Metal color="#343a40" />
        </mesh>
      </group>
      <Sparks count={50} origin={[0, 2.1, 0]} spread={1.2} up={2.2} active={blowing} color="#ffe066" />
      {/* oxygen lance on its gantry */}
      <group ref={lance} position={[0, 3.9, 0]}>
        <mesh>
          <cylinderGeometry args={[0.04, 0.04, 1.8, 10]} />
          <Metal color="#ced4da" rough={0.3} />
        </mesh>
      </group>
      <mesh position={[0, 4.85, -0.35]}>
        <boxGeometry args={[0.25, 0.1, 0.8]} />
        <Metal color="#343a40" />
      </mesh>
      <mesh position={[0, 2.45, -0.75]} castShadow>
        <boxGeometry args={[0.14, 4.9, 0.14]} />
        <Metal color="#343a40" />
      </mesh>

      {/* pouring stream and the ingot mould with the cast bar */}
      <mesh ref={pour} position={[0.8, 0.7, 0]} visible={false}>
        <cylinderGeometry args={[0.06, 0.09, 0.7, 12]} />
        <Melt intensity={2.2} />
      </mesh>
      <group position={[MOULD_X - CONVERTER_X, 0, 0]}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <boxGeometry args={[0.9, 0.3, 1.5]} />
          <meshStandardMaterial color="#343a40" roughness={0.8} />
        </mesh>
        {product && (
          <mesh position={[0, 0.33, 0]}>
            <boxGeometry args={[0.6, 0.14, 1.3]} />
            <meshStandardMaterial ref={bar} color="#ff6a00" emissive="#ff4500" emissiveIntensity={1.8} />
          </mesh>
        )}
      </group>
    </group>
  )
}

export default function SteelPlant(props: Props) {
  return (
    <group>
      <Stoves hot={props.blastStep > 0} />
      <BlastFurnace charge={props.charge} blastStep={props.blastStep} molten={props.molten} loadAt={props.loadAt} />
      <Ladle molten={props.molten} />
      <Converter molten={props.molten} blowAt={props.blowAt} castAt={props.castAt} product={props.product} />
    </group>
  )
}
