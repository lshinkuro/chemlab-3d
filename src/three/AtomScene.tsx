import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { shells } from '../engine/atom'
import { GRAPHICS, useSettings } from '../stores/settingsStore'
import { SceneButtons, SceneMover } from './SceneControls'

const NUCLEON_R = 0.16

function Nucleus({ protons, neutrons, unstable }: { protons: number; neutrons: number; unstable: boolean }) {
  const group = useRef<THREE.Group>(null!)
  const total = protons + neutrons
  // Spread protons and neutrons evenly through a sphere (golden spiral), so the nucleus "clumps".
  const nucleons = useMemo(() => {
    const R = NUCLEON_R * 1.2 * Math.cbrt(total)
    let pLeft = protons
    let nLeft = neutrons
    return Array.from({ length: total }, (_, i) => {
      // Alternate proton/neutron so the colours mix; fall back to whichever is left.
      const proton = nLeft === 0 || (pLeft > 0 && i % 2 === 0)
      if (proton) pLeft--
      else nLeft--
      const y = 1 - (2 * (i + 0.5)) / total
      const ring = Math.sqrt(1 - y * y)
      const theta = i * 2.39996
      const r = R * Math.cbrt((i + 0.5) / total)
      return {
        pos: [Math.cos(theta) * ring * r, y * r, Math.sin(theta) * ring * r] as [number, number, number],
        proton,
      }
    })
  }, [total, protons, neutrons])

  useFrame(({ clock }) => {
    if (unstable) group.current.position.setScalar(Math.sin(clock.elapsedTime * 40) * 0.02)
    group.current.rotation.y = clock.elapsedTime * 0.3
  })

  return (
    <group ref={group}>
      {nucleons.map((n, i) => (
        <mesh key={i} position={n.pos}>
          <sphereGeometry args={[NUCLEON_R, 16, 16]} />
          <meshStandardMaterial
            color={n.proton ? '#e8505b' : '#9aa3ad'}
            emissive={unstable ? '#ff2020' : '#000000'}
            emissiveIntensity={unstable ? 0.4 : 0}
          />
        </mesh>
      ))}
    </group>
  )
}

function Shell({ index, count }: { index: number; count: number }) {
  const group = useRef<THREE.Group>(null!)
  const radius = 1.3 + index * 0.75
  useFrame((_, dt) => (group.current.rotation.z += dt * (0.8 / (index + 1))))
  return (
    <group rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.008, 8, 96]} />
        <meshBasicMaterial color="#b197fc" transparent opacity={0.6} />
      </mesh>
      <group ref={group}>
        {Array.from({ length: count }, (_, i) => {
          const a = (i / count) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial color="#2bb3a3" emissive="#2bb3a3" emissiveIntensity={0.6} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

export default function AtomScene({ p, n, e, unstable }: { p: number; n: number; e: number; unstable: boolean }) {
  const g = GRAPHICS[useSettings((s) => s.graphics)]
  return (
    <>
    <Canvas camera={{ position: [0, 2, 7], fov: 45 }} dpr={g.dpr}>
      <color attach="background" args={['#24206b']} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 4]} intensity={1.5} />
      <Nucleus protons={p} neutrons={n} unstable={unstable} />
      {shells(e).map((count, i) => (
        <Shell key={i} index={i} count={count} />
      ))}
      <OrbitControls makeDefault enablePan={false} minDistance={3} maxDistance={14} />
      <SceneMover />
    </Canvas>
    <SceneButtons />
    </>
  )
}
