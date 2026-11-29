import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useSettings } from '../stores/settingsStore'

// Hofmann voltameter on a retort stand, wired to a DC power supply. Gas collects at the top of each side tube
// (H₂ at the cathode twice as fast as O₂ at the anode), ions drift through the bottom tube while the current runs,
// and the two gas tests are acted out: a candle makes H₂ pop, a glowing splint bursts into flame in O₂.

type Props = { on: boolean; h2: number; maxMl: number; testH2At: number; testO2At: number }

const X = 0.8 // side tubes at ±X: cathode (−) left, anode (+) right
const Y0 = 0.6
const TUBE_H = 2.8
const TEST_MS = 2200
const GLASS = { color: '#e7f5ff', roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide } as const
const since = (t: number) => performance.now() - t
const PS_POS = new THREE.Vector3(2.3, 0, 0.9)
const PS_TURN = -0.5
// world position of a terminal on the (turned) power supply
const terminal = (x: number) => new THREE.Vector3(x, 0.18, 0.31).applyAxisAngle(new THREE.Vector3(0, 1, 0), PS_TURN).add(PS_POS).toArray()

function SideTube({ x, gas, color, label }: { x: number; gas: number; color: string; label: '−' | '+' }) {
  return (
    <group position={[x, Y0, 0]}>
      <mesh position={[0, TUBE_H / 2, 0]}>
        <cylinderGeometry args={[0.2, 0.2, TUBE_H, 28, 1, true]} />
        <meshStandardMaterial {...GLASS} />
      </mesh>
      {/* graduation marks, a longer one every 5 */}
      {Array.from({ length: 21 }, (_, i) => (
        <mesh key={i} position={[0, TUBE_H - 0.15 - i * 0.12, 0]} rotation={[Math.PI / 2, 0, 0.5]}>
          <torusGeometry args={[0.202, 0.005, 4, 12, i % 5 ? 0.35 : 0.8]} />
          <meshBasicMaterial color="#495057" />
        </mesh>
      ))}
      {/* water below, collected gas above */}
      <mesh position={[0, (TUBE_H - gas) / 2, 0]}>
        <cylinderGeometry args={[0.185, 0.185, Math.max(0.01, TUBE_H - gas), 24]} />
        <meshStandardMaterial color="#74c0fc" transparent opacity={0.6} depthWrite={false} />
      </mesh>
      {gas > 0.01 && (
        <mesh position={[0, TUBE_H - gas / 2, 0]}>
          <cylinderGeometry args={[0.185, 0.185, gas, 24]} />
          <meshStandardMaterial color={color} transparent opacity={0.18} depthWrite={false} />
        </mesh>
      )}
      {/* platinum electrode */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.1, 0.3, 0.015]} />
        <meshStandardMaterial color="#dee2e6" metalness={1} roughness={0.15} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <sphereGeometry args={[0.07, 12, 8]} />
        <meshBasicMaterial color={label === '−' ? '#343a40' : '#e03131'} />
      </mesh>
    </group>
  )
}

function Stopcock({ x, openAt }: { x: number; openAt: number }) {
  const handle = useRef<THREE.Mesh>(null!)
  useFrame(() => {
    // the tap turns open for a gas test, then closes again
    const k = since(openAt) / TEST_MS
    handle.current.rotation.y = k > 0.2 && k < 0.9 ? Math.PI / 2 : 0
  })
  return (
    <group position={[x, Y0 + TUBE_H, 0]}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.07, 0.2, 0.25, 20, 1, true]} />
        <meshStandardMaterial {...GLASS} opacity={0.35} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 0.25, 12]} />
        <meshStandardMaterial {...GLASS} opacity={0.4} />
      </mesh>
      <mesh ref={handle} position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.36, 10]} />
        <meshStandardMaterial color="#1c7ed6" />
      </mesh>
    </group>
  )
}

function Bubbles({ on, h2Full, o2Full }: { on: boolean; h2Full: boolean; o2Full: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const seeds = useMemo(() => Array.from({ length: 45 }, (_, i) => [i % 3 === 2 ? 1 : -1, Math.random(), Math.random()]), []) // 2 : 1
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    mesh.current.visible = on && !useSettings.getState().reduceMotion
    if (!mesh.current.visible) return
    seeds.forEach(([side, a, s], i) => {
      const full = side < 0 ? h2Full : o2Full
      const t = (clock.elapsedTime * (0.5 + s * 0.6) + a) % 1
      dummy.position.set(side * X + (a - 0.5) * 0.18 + Math.sin(t * 20 + i) * 0.01, Y0 + 0.4 + t * 1.6, (s - 0.5) * 0.15)
      dummy.scale.setScalar(full ? 0 : 0.018 + s * 0.02)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 45]} visible={false}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#ffffff" transparent opacity={0.8} />
    </instancedMesh>
  )
}

// Na⁺ drifts to the cathode and SO₄²⁻ to the anode, carrying the current through the solution.
function Ions({ on }: { on: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const seeds = useMemo(() => Array.from({ length: 16 }, (_, i) => [i % 2, Math.random(), Math.random()]), [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const color = useMemo(() => new THREE.Color(), [])
  useFrame(({ clock }) => {
    mesh.current.visible = on
    if (!on) return
    seeds.forEach(([anion, a, s], i) => {
      const t = (clock.elapsedTime * (0.12 + s * 0.08) + a) % 1
      const x = (anion ? -1 : 1) * X * 0.9 * (1 - 2 * t) // anions travel left → right, cations right → left
      dummy.position.set(x, Y0 - 0.05 + Math.sin(t * 12 + a * 9) * 0.04, (s - 0.5) * 0.12)
      dummy.scale.setScalar(anion ? 0.05 : 0.035)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
      mesh.current.setColorAt(i, color.set(anion ? '#fab005' : '#f06595'))
    })
    mesh.current.instanceMatrix.needsUpdate = true
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true
  })
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, 16]} visible={false}>
      <sphereGeometry args={[1, 10, 8]} />
      <meshStandardMaterial roughness={0.3} />
    </instancedMesh>
  )
}

function Wire({ from, to, color }: { from: [number, number, number]; to: [number, number, number]; color: string }) {
  const geo = useMemo(() => {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to)
    const mid = a.clone().lerp(b, 0.5).setY(Math.min(a.y, b.y) - 0.35)
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().setY(a.y - 0.3), mid, b.clone().setY(b.y + 0.05), b]), 40, 0.022, 8)
  }, [from, to])
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  )
}

function PowerSupply({ on }: { on: boolean }) {
  return (
    <group position={PS_POS} rotation={[0, PS_TURN, 0]}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[1, 0.7, 0.6]} />
        <meshStandardMaterial color="#343a40" roughness={0.5} />
      </mesh>
      <mesh position={[-0.15, 0.48, 0.301]}>
        <planeGeometry args={[0.5, 0.22]} />
        <meshStandardMaterial color="#0b3d1f" emissive="#51cf66" emissiveIntensity={on ? 1.2 : 0.05} />
      </mesh>
      <mesh position={[0.3, 0.48, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.06, 20]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.7} />
      </mesh>
      {[[-0.2, '#212529'], [0.2, '#e03131']].map(([x, c]) => (
        <mesh key={x as number} position={[x as number, 0.18, 0.31]}>
          <cylinderGeometry args={[0.045, 0.045, 0.06, 12]} />
          <meshStandardMaterial color={c as string} />
        </mesh>
      ))}
      <mesh position={[0.3, 0.18, 0.31]}>
        <sphereGeometry args={[0.03, 10, 8]} />
        <meshStandardMaterial color="#ff6b6b" emissive="#ff0000" emissiveIntensity={on ? 2 : 0} />
      </mesh>
    </group>
  )
}

function Stand() {
  return (
    <group position={[0, 0, -0.55]}>
      <mesh position={[0, 0.04, 0.2]} castShadow>
        <boxGeometry args={[1.2, 0.08, 0.7]} />
        <meshStandardMaterial color="#343a40" />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 4.1, 12]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.85} roughness={0.25} />
      </mesh>
      {[1.4, 3.0].map((y) => (
        <group key={y}>
          <mesh position={[0, y, 0.25]}>
            <boxGeometry args={[2 * X + 0.4, 0.06, 0.06]} />
            <meshStandardMaterial color="#868e96" metalness={0.8} roughness={0.3} />
          </mesh>
          {[-X, X].map((x) => (
            <mesh key={x} position={[x, y, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.22, 0.025, 8, 24]} />
              <meshStandardMaterial color="#868e96" metalness={0.8} roughness={0.3} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

// A candle brought to the cathode tap (H₂ pops) or a glowing splint pushed into the anode gas (it relights).
function GasTests({ testH2At, testO2At }: Pick<Props, 'testH2At' | 'testO2At'>) {
  const candle = useRef<THREE.Group>(null!)
  const pop = useRef<THREE.Mesh>(null!)
  const popMat = useRef<THREE.MeshBasicMaterial>(null!)
  const splint = useRef<THREE.Group>(null!)
  const ember = useRef<THREE.MeshStandardMaterial>(null!)
  const relit = useRef<THREE.Mesh>(null!)
  const top = Y0 + TUBE_H + 0.55
  useFrame(({ clock }) => {
    const h = since(testH2At) / TEST_MS
    candle.current.visible = h < 1
    if (h < 1) candle.current.position.set(-X - 0.9 + Math.sin(Math.min(1, h * 2.5) * (Math.PI / 2)) * 0.9, top - 0.25, 0.1)
    const p = (h - 0.45) / 0.25 // the pop: a quick orange flash
    pop.current.visible = p > 0 && p < 1
    pop.current.scale.setScalar(0.1 + p * 0.45)
    popMat.current.opacity = 0.8 * (1 - p)
    const o = since(testO2At) / TEST_MS
    splint.current.visible = o < 1
    if (o < 1) splint.current.position.set(X + 0.9 - Math.sin(Math.min(1, o * 2.5) * (Math.PI / 2)) * 0.9, top - 0.2, 0.1)
    const lit = o > 0.45 && o < 1
    ember.current.emissiveIntensity = lit ? 0 : 1.5 + Math.sin(clock.elapsedTime * 8) * 0.4
    relit.current.visible = lit
    relit.current.scale.y = 1 + Math.sin(clock.elapsedTime * 25) * 0.15
  })
  return (
    <>
      <group ref={candle} visible={false}>
        <mesh>
          <cylinderGeometry args={[0.07, 0.07, 0.4, 16]} />
          <meshStandardMaterial color="#fff9db" />
        </mesh>
        <mesh position={[0, 0.27, 0]}>
          <coneGeometry args={[0.04, 0.14, 12]} />
          <meshBasicMaterial color="#ffa94d" />
        </mesh>
      </group>
      <mesh ref={pop} position={[-X, top, 0]} visible={false}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial ref={popMat} color="#ff922b" transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <group ref={splint} visible={false} rotation={[0, 0, -0.5]}>
        <mesh position={[0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.6, 8]} />
          <meshStandardMaterial color="#c08552" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.03, 10, 8]} />
          <meshStandardMaterial ref={ember} color="#5c2b0e" emissive="#ff4500" />
        </mesh>
        <mesh ref={relit} position={[-0.02, 0.1, 0]} rotation={[0, 0, 0.5]} visible={false}>
          <coneGeometry args={[0.05, 0.22, 12, 1, true]} />
          <meshBasicMaterial color="#ffd43b" transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
    </>
  )
}

export default function HofmannRig({ on, h2, maxMl, testH2At, testO2At }: Props) {
  const scale = (ml: number) => (ml / maxMl) * (TUBE_H - 0.3)
  const gasH2 = scale(h2), gasO2 = scale(h2 / 2)
  return (
    <group>
      <Stand />
      <SideTube x={-X} gas={gasH2} color="#ffffff" label="−" />
      <SideTube x={X} gas={gasO2} color="#ffe3e3" label="+" />
      <Stopcock x={-X} openAt={testH2At} />
      <Stopcock x={X} openAt={testO2At} />
      {/* bottom connecting tube and the centre reservoir, whose water rises as gas pushes it out of the side tubes */}
      <mesh position={[0, Y0 - 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 2 * X, 20, 1, true]} />
        <meshStandardMaterial {...GLASS} />
      </mesh>
      <mesh position={[0, Y0 - 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 2 * X, 20]} />
        <meshStandardMaterial color="#a5d8ff" transparent opacity={0.5} depthWrite={false} />
      </mesh>
      <mesh position={[0, Y0 + 1.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 3.1, 20, 1, true]} />
        <meshStandardMaterial {...GLASS} />
      </mesh>
      <mesh position={[0, Y0 + (2.6 + (gasH2 + gasO2) * 0.35) / 2, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 2.6 + (gasH2 + gasO2) * 0.35, 16]} />
        <meshStandardMaterial color="#74c0fc" transparent opacity={0.6} depthWrite={false} />
      </mesh>
      <mesh position={[0, Y0 + 3.4, 0]}>
        <sphereGeometry args={[0.36, 28, 20, 0, Math.PI * 2, 0.5, Math.PI - 0.5]} />
        <meshStandardMaterial {...GLASS} />
      </mesh>
      <Bubbles on={on} h2Full={h2 >= maxMl} o2Full={h2 >= maxMl} />
      <Ions on={on} />
      <PowerSupply on={on} />
      <Wire from={[-X, Y0 - 0.12, 0]} to={terminal(-0.2)} color="#212529" />
      <Wire from={[X, Y0 - 0.12, 0]} to={terminal(0.2)} color="#e03131" />
      <GasTests testH2At={testH2At} testO2At={testO2At} />
    </group>
  )
}
