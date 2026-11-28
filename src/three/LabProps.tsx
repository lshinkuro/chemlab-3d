import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useLab } from '../stores/labStore'
import { useVoice } from '../lib/voice'

// Decorative lab furniture. Low-poly primitives only, so no model downloads are needed.

const BOTTLE_COLORS = ['#ff6b6b', '#4dabf7', '#ffd43b', '#38d9a9', '#9775fa', '#ffa94d', '#f06595', '#a9e34b']

function Bottle({ position, color, h = 0.7 }: { position: [number, number, number]; color: string; h?: number }) {
  return (
    <group position={position}>
      <mesh position={[0, h / 2, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.18, h, 20]} />
        <meshPhysicalMaterial color={color} transmission={0.4} roughness={0.15} />
      </mesh>
      <mesh position={[0, h + 0.08, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.16, 12]} />
        <meshStandardMaterial color="#1d1b4b" />
      </mesh>
      <mesh position={[0, h / 2, 0.175]}>
        <planeGeometry args={[0.2, 0.22]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

function Shelf() {
  return (
    <group position={[0, 0, -3.2]}>
      {[1.6, 2.8].map((y, row) => (
        <group key={y}>
          <mesh position={[0, y, 0]} castShadow receiveShadow>
            <boxGeometry args={[7, 0.1, 0.7]} />
            <meshStandardMaterial color="#c7925b" />
          </mesh>
          {BOTTLE_COLORS.map((c, i) => (
            <Bottle key={c} position={[-3 + i * 0.85, y + 0.05, 0]} color={BOTTLE_COLORS[(i + row * 3) % 8]} h={0.5 + ((i + row) % 3) * 0.15} />
          ))}
        </group>
      ))}
    </group>
  )
}

function Room() {
  return (
    <group>
      <mesh position={[0, 3, -3.6]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#c9d4ff" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#8c7ae6" />
      </mesh>
      {/* window with sky */}
      <group position={[4.2, 3.6, -3.55]}>
        <mesh>
          <planeGeometry args={[2.2, 1.6]} />
          <meshBasicMaterial color="#8fd3ff" />
        </mesh>
        <mesh position={[0.5, 0.3, 0.01]}>
          <circleGeometry args={[0.25, 24]} />
          <meshBasicMaterial color="#ffe066" />
        </mesh>
        {[[-1.1, 0, 0.1, 1.7], [1.1, 0, 0.1, 1.7], [0, 0, 0.08, 1.7]].map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.02]}>
            <planeGeometry args={[w, h]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>
      {/* periodic table poster */}
      <PeriodicPoster />
      {/* table legs */}
      {[[-3.6, -1.6], [3.6, -1.6], [-3.6, 1.6], [3.6, 1.6]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, -0.75, z]}>
          <boxGeometry args={[0.2, 1.3, 0.2]} />
          <meshStandardMaterial color="#5b4bb7" />
        </mesh>
      ))}
    </group>
  )
}

function PeriodicPoster() {
  const cells = useMemo(() => {
    const out: [number, number, string][] = []
    const colors = ['#ff6b6b', '#ffa94d', '#ffe066', '#38d9a9', '#4dabf7', '#9775fa', '#f06595']
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < 18; c++) {
        if (r === 0 && c > 0 && c < 17) continue
        if (r < 3 && c > 1 && c < 12) continue
        out.push([c, r, colors[c < 2 ? c : c < 12 ? 2 : c < 14 ? 3 : c < 16 ? 4 : c - 11]])
      }
    return out
  }, [])
  return (
    <group position={[-4.3, 3.7, -3.55]}>
      <mesh>
        <planeGeometry args={[2.6, 1.3]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {cells.map(([c, r, color]) => (
        <mesh key={`${c}-${r}`} position={[-1.19 + c * 0.14, 0.5 - r * 0.15, 0.01]}>
          <planeGeometry args={[0.12, 0.13]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
    </group>
  )
}

function Erlenmeyer({ position, color }: { position: [number, number, number]; color: string }) {
  const points = useMemo(
    () => [[0, 0], [0.45, 0], [0.47, 0.05], [0.18, 0.75], [0.14, 0.8], [0.14, 1.05], [0.17, 1.1]].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  )
  const liquid = useMemo(() => [[0, 0.02], [0.43, 0.02], [0.3, 0.35], [0, 0.35]].map(([x, y]) => new THREE.Vector2(x, y)), [])
  return (
    <group position={position}>
      <mesh castShadow>
        <latheGeometry args={[points, 32]} />
        <meshPhysicalMaterial transmission={1} roughness={0.05} thickness={0.05} transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh>
        <latheGeometry args={[liquid, 32]} />
        <meshStandardMaterial color={color} transparent opacity={0.8} />
      </mesh>
    </group>
  )
}

function TestTubeRack({ position }: { position: [number, number, number] }) {
  const colors = ['#ff6b6b', '#ffe066', '#38d9a9', '#4dabf7', '#9775fa']
  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[1.3, 0.2, 0.35]} />
        <meshStandardMaterial color="#ffa94d" />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.3, 0.06, 0.35]} />
        <meshStandardMaterial color="#ffa94d" />
      </mesh>
      {colors.map((c, i) => (
        <group key={c} position={[-0.5 + i * 0.25, 0.42, 0]}>
          <mesh>
            <cylinderGeometry args={[0.06, 0.06, 0.7, 12]} />
            <meshPhysicalMaterial transmission={1} roughness={0.05} transparent opacity={0.35} />
          </mesh>
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.3, 12]} />
            <meshStandardMaterial color={c} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Burner({ position }: { position: [number, number, number] }) {
  const flame = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    flame.current.scale.set(1, 1 + Math.sin(t * 18) * 0.08, 1)
  })
  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.35, 0.1, 24]} />
        <meshStandardMaterial color="#495057" />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.07, 0.08, 0.7, 16]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh ref={flame} position={[0, 1.0, 0]}>
        <coneGeometry args={[0.09, 0.4, 16]} />
        <meshBasicMaterial color="#4dabf7" transparent opacity={0.85} />
      </mesh>
      <pointLight position={[0, 1.1, 0]} color="#74c0fc" intensity={2} distance={2} />
    </group>
  )
}

// 3D Prof. Atom: wild white hair, round glasses, lab coat. Hops when something is poured, jumps higher on explosions,
// and while narrating moves his mouth and gestures towards the beaker.
function Professor({ position }: { position: [number, number, number] }) {
  const { effectTick, effects } = useLab()
  const group = useRef<THREE.Group>(null!)
  const armL = useRef<THREE.Group>(null!)
  const armR = useRef<THREE.Group>(null!)
  const mouth = useRef<THREE.Mesh>(null!)
  const head = useRef<THREE.Group>(null!)
  const hop = useRef({ start: -10, height: 0 })

  useEffect(() => {
    if (!effectTick) return
    hop.current = { start: performance.now(), height: effects.some((e) => e.type === 'explosion') ? 0.8 : 0.25 }
  }, [effectTick, effects])

  useFrame(({ clock }) => {
    const t = (performance.now() - hop.current.start) / 500
    const y = t < 1 ? Math.sin(t * Math.PI) * hop.current.height : 0
    group.current.position.y = position[1] + y
    group.current.rotation.y = -0.5 + Math.sin(clock.elapsedTime * 0.8) * 0.1
    armL.current.rotation.z = 2.4 + Math.sin(clock.elapsedTime * 3) * 0.25 // waving
    const talk = useVoice.getState().speaking
    const e = clock.elapsedTime
    mouth.current.scale.y = talk ? 0.3 + Math.abs(Math.sin(e * 14) * Math.sin(e * 5.3)) * 1.4 : 0.3
    head.current.rotation.x = talk ? Math.sin(e * 4) * 0.06 : 0
    // right arm lifts forward, towards the beaker, while explaining
    const goal = talk ? -1.2 + Math.sin(e * 2.5) * 0.2 : 0
    armR.current.rotation.x += (goal - armR.current.rotation.x) * 0.1
  })

  const skin = '#f6c9a0'
  const hairPuffs: [number, number, number, number][] = [
    [-0.32, 0.12, 0, 0.2], [0.32, 0.12, 0, 0.2], [-0.22, 0.32, -0.05, 0.2], [0.22, 0.32, -0.05, 0.2],
    [0, 0.4, -0.08, 0.22], [-0.36, -0.08, -0.05, 0.16], [0.36, -0.08, -0.05, 0.16], [0, 0.22, -0.25, 0.25],
  ]
  return (
    <group ref={group} position={position} scale={0.8}>
      {/* legs */}
      {[-0.15, 0.15].map((x) => (
        <mesh key={x} position={[x, -0.95, 0]}>
          <capsuleGeometry args={[0.1, 0.6, 4, 8]} />
          <meshStandardMaterial color="#1d1b4b" />
        </mesh>
      ))}
      {/* lab coat */}
      <mesh position={[0, -0.15, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.45, 1.1, 20]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.15, 0.27]}>
        <boxGeometry args={[0.16, 0.45, 0.05]} />
        <meshStandardMaterial color="#7b5cff" />
      </mesh>
      <mesh position={[0, 0.12, 0.3]}>
        <boxGeometry args={[0.07, 0.3, 0.02]} />
        <meshStandardMaterial color="#ff5fa2" />
      </mesh>
      {/* arms */}
      <group ref={armL} position={[-0.38, 0.3, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.08, 0.45, 4, 8]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>
      <group ref={armR} position={[0.38, 0.3, 0]} rotation={[0, 0, 0.3]}>
        <mesh position={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.08, 0.45, 4, 8]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
      {/* head */}
      <group ref={head} position={[0, 0.75, 0]}>
        <mesh ref={mouth} position={[0, -0.18, 0.3]} scale={[1, 0.3, 0.5]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial color="#7a2a2a" />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[0.33, 24, 24]} />
          <meshStandardMaterial color={skin} />
        </mesh>
        {hairPuffs.map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[r, 12, 12]} />
            <meshStandardMaterial color="#f4f4f7" roughness={1} />
          </mesh>
        ))}
        {/* mustache */}
        <mesh position={[0, -0.1, 0.3]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.05, 0.2, 4, 8]} />
          <meshStandardMaterial color="#f4f4f7" />
        </mesh>
        {[-0.12, 0.12].map((x) => (
          <group key={x} position={[x, 0.04, 0.29]}>
            <mesh>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshStandardMaterial color="#1d1b4b" />
            </mesh>
            <mesh>
              <torusGeometry args={[0.09, 0.015, 8, 24]} />
              <meshStandardMaterial color="#1d1b4b" />
            </mesh>
          </group>
        ))}
        <mesh position={[0, -0.02, 0.33]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color="#f0a57a" />
        </mesh>
      </group>
    </group>
  )
}

export default function LabProps() {
  return (
    <>
      <Room />
      <Shelf />
      <Erlenmeyer position={[-2.2, 0, 0.3]} color="#9775fa" />
      <Erlenmeyer position={[-1.5, 0, -0.6]} color="#38d9a9" />
      <TestTubeRack position={[1.9, 0, -0.9]} />
      <Burner position={[1.5, 0, 1]} />
      <Professor position={[2.3, 1.08, 1.1]} /> {/* scaled 0.8 so feet rest on the table top */}
    </>
  )
}
