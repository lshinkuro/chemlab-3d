import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

// Keyboard/screen-reader friendly camera controls: HTML buttons dispatch events, a component inside the Canvas applies them.
type Move = { rotate?: number; zoom?: number }
const EVENT = 'scene-move'
const move = (detail: Move) => window.dispatchEvent(new CustomEvent<Move>(EVENT, { detail }))

export function SceneMover() {
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null
  const camera = useThree((s) => s.camera)
  useEffect(() => {
    const on = (e: Event) => {
      if (!controls) return
      const { rotate, zoom } = (e as CustomEvent<Move>).detail
      const offset = camera.position.clone().sub(controls.target)
      if (rotate) offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), rotate)
      if (zoom) offset.setLength(THREE.MathUtils.clamp(offset.length() * zoom, controls.minDistance, controls.maxDistance))
      camera.position.copy(controls.target).add(offset)
      controls.update()
    }
    window.addEventListener(EVENT, on)
    return () => window.removeEventListener(EVENT, on)
  }, [controls, camera])
  return null
}

export function SceneButtons() {
  return (
    <div className="scene-buttons" role="group" aria-label="Kontrol kamera 3D">
      <button aria-label="Putar ke kiri" onClick={() => move({ rotate: -Math.PI / 8 })}>⟲</button>
      <button aria-label="Putar ke kanan" onClick={() => move({ rotate: Math.PI / 8 })}>⟳</button>
      <button aria-label="Perbesar" onClick={() => move({ zoom: 0.8 })}>＋</button>
      <button aria-label="Perkecil" onClick={() => move({ zoom: 1.25 })}>－</button>
    </div>
  )
}
