import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls, Sparkles } from '@react-three/drei'
import { useMemo, type ReactNode } from 'react'
import * as THREE from 'three'
import { GRAPHICS, useSettings } from '../stores/settingsStore'
import { SceneButtons, SceneMover } from './SceneControls'

// Vertical gradient dome instead of a flat background colour: darker at the floor, lighter overhead.
function Backdrop({ color }: { color: string }) {
  const uniforms = useMemo(() => {
    const base = new THREE.Color(color)
    return { bottom: { value: base.clone().multiplyScalar(0.55) }, top: { value: base.clone().lerp(new THREE.Color('#ffffff'), 0.45) } }
  }, [color])
  return (
    <mesh scale={40}>
      <sphereGeometry args={[1, 32, 16]} />
      <shaderMaterial
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader="varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }"
        fragmentShader="uniform vec3 bottom; uniform vec3 top; varying float h; void main() { gl_FragColor = vec4(mix(bottom, top, smoothstep(-0.2, 0.6, h)), 1.0); }"
      />
    </mesh>
  )
}

// Lab bench: dark resin worktop with a mint edge on a pale cabinet. Shared with the mixing bench.
export function Bench({ w = 9, d = 4.5 }: { w?: number; d?: number }) {
  return (
    <group>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[w, 0.16, d]} />
        <meshPhysicalMaterial color="#2a2d3e" roughness={0.35} clearcoat={0.8} clearcoatRoughness={0.2} />
      </mesh>
      <mesh position={[0, -0.17, 0]}>
        <boxGeometry args={[w + 0.08, 0.04, d + 0.08]} />
        <meshStandardMaterial color="#19d3a2" />
      </mesh>
      <mesh position={[0, -0.9, -0.1]}>
        <boxGeometry args={[w - 0.3, 1.4, d - 0.4]} />
        <meshStandardMaterial color="#e9ecf5" />
      </mesh>
      {[-w / 4, w / 4].map((x) => (
        <mesh key={x} position={[x, -0.75, d / 2 - 0.29]}>
          <boxGeometry args={[0.6, 0.08, 0.06]} />
          <meshStandardMaterial color="#adb5bd" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={w} blur={2.2} />
    </group>
  )
}

// Shared stage for lab stations: gradient backdrop, resin bench, offline lighting, limited orbit.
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
  const graphics = useSettings((s) => s.graphics)
  const g = GRAPHICS[graphics]
  return (
    <>
    <Canvas camera={{ position: camera, fov: 42 }} shadows={g.shadows} dpr={g.dpr}>
      <color attach="background" args={[bg]} />
      <Backdrop color={bg} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 7, 4]} intensity={1.4} castShadow />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} />
        <Lightformer intensity={1.2} color="#ffd6f0" position={[-5, 2, 2]} scale={[5, 5, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.2} color="#c3fae8" position={[5, 2, 2]} scale={[5, 5, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
      {bench && <Bench />}
      {graphics !== 'rendah' && <Sparkles count={40} scale={[9, 4, 5]} position={[0, 2, 0]} size={2} speed={0.3} opacity={0.5} />}
      {children}
      <OrbitControls makeDefault target={target} minDistance={2.5} maxDistance={12} maxPolarAngle={Math.PI / 2.1} enablePan={false} />
      <SceneMover />
    </Canvas>
    <SceneButtons />
    </>
  )
}
