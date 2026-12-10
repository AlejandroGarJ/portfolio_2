import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

type V3 = [number, number, number]

/**
 * Wraps a group of meshes so the whole group reacts as one object:
 * hover → slight lift + label, click → onSelect. A small pulsing green dot
 * floats above it so visitors know it can be clicked.
 */
export function Interactive({
  label,
  position,
  rotation,
  markerOffset = [0, 0.5, 0],
  onSelect,
  onHoverChange,
  active,
  disabled = false,
  children,
}: {
  label: string
  position?: V3
  rotation?: V3
  markerOffset?: V3
  onSelect: () => void
  onHoverChange?: (hovered: boolean) => void
  active: boolean
  disabled?: boolean
  children: ReactNode
}) {
  const [hovered, setHovered] = useState(false)
  const inner = useRef<THREE.Group>(null)
  const marker = useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    const lift = hovered ? 1.04 : 1
    if (inner.current) {
      const s = THREE.MathUtils.damp(inner.current.scale.x, lift, 10, delta)
      inner.current.scale.setScalar(s)
    }
    if (marker.current) {
      const t = clock.elapsedTime
      marker.current.position.y = markerOffset[1] + Math.sin(t * 2.2 + position![0]) * 0.03
      const m = marker.current.material as THREE.MeshBasicMaterial
      m.opacity = active || hovered || disabled ? 0 : 0.65 + Math.sin(t * 3) * 0.25
    }
  })

  // Drop any hover state when the object gets locked.
  useEffect(() => {
    if (disabled && hovered) {
      setHovered(false)
      onHoverChange?.(false)
      document.body.style.cursor = ''
    }
  }, [disabled, hovered, onHoverChange])

  const setHover = (h: boolean) => {
    if (h && disabled) return
    setHovered(h)
    onHoverChange?.(h)
    document.body.style.cursor = h ? 'pointer' : ''
  }

  return (
    <group position={position} rotation={rotation}>
      <group
        ref={inner}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHover(true)
        }}
        onPointerOut={() => setHover(false)}
        onClick={(e) => {
          e.stopPropagation()
          if (disabled) return
          setHover(false)
          onSelect()
        }}
      >
        {children}
      </group>
      <mesh ref={marker} position={markerOffset}>
        <sphereGeometry args={[0.035, 12, 10]} />
        <meshBasicMaterial color="#32c870" transparent toneMapped={false} />
      </mesh>
      {hovered && !active && (
        <Html position={markerOffset} center distanceFactor={7} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div className="tag">{label}</div>
        </Html>
      )}
    </group>
  )
}
