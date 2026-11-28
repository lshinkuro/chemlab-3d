import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import type { ReactNode } from 'react'
import { GRAPHICS, useSettings } from '../stores/settingsStore'
import { SceneButtons, SceneMover } from './SceneControls'

// Shared stage for lab stations: colourful backdrop, white bench, offline lighting, limited orbit.
export default function StationCanvas({
  children,
  camera = [0, 2.6, 6],
  target = [0, 1, 0],
  bg = '#c9d4ff',
  bench = true,
}: {
  children: ReactNode
  camera?: [number, number, number]
  target?: [number, number, number]
  bg?: string
  bench?: boolean
}) {
  const g = GRAPHICS[useSettings((s) => s.graphics)]
  return (
    <>
    <Canvas camera={{ position: camera, fov: 42 }} shadows={g.shadows} dpr={g.dpr}>
      <color attach="background" args={[bg]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 7, 4]} intensity={1.4} castShadow />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} />
        <Lightformer intensity={1.2} color="#ffd6f0" position={[-5, 2, 2]} scale={[5, 5, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.2} color="#c3fae8" position={[5, 2, 2]} scale={[5, 5, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
      {bench && (
        <>
          <mesh position={[0, -0.1, 0]} receiveShadow>
            <boxGeometry args={[9, 0.2, 4.5]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, -0.21, 0]}>
            <boxGeometry args={[9.1, 0.04, 4.6]} />
            <meshStandardMaterial color="#19d3a2" />
          </mesh>
          <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={9} blur={2} />
        </>
      )}
      {children}
      <OrbitControls makeDefault target={target} minDistance={2.5} maxDistance={12} maxPolarAngle={Math.PI / 2.1} enablePan={false} />
      <SceneMover />
    </Canvas>
    <SceneButtons />
    </>
  )
}
