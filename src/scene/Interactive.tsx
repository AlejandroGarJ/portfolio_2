import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

type V3 = [number, number, number]
type Lit = THREE.MeshStandardMaterial & { userData: { baseEmissive?: THREE.Color; baseIntensity?: number } }

const GLOW = new THREE.Color('#32c870')

/**
 * Wraps a group of meshes so the whole group reacts as one object.
 * - A label with an icon and a pulsing dot always floats above it, so it is
 *   obvious that it can be clicked (the label is clickable too).
 * - Hover: the object glows green, lifts slightly and the label grows.
 * - Click: onSelect. While something is open (disabled) none of this shows.
 */
export function Interactive({
  label,
  icon,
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
  icon: string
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
  const glow = useRef(0)

  // Drop any hover state when the object gets locked.
  useEffect(() => {
    if (disabled && hovered) {
      setHovered(false)
      onHoverChange?.(false)
      document.body.style.cursor = ''
    }
  }, [disabled, hovered, onHoverChange])

  useFrame((_, delta) => {
    const g = inner.current
    if (!g) return
    const s = THREE.MathUtils.damp(g.scale.x, hovered ? 1.04 : 1, 10, delta)
    g.scale.setScalar(s)
    const target = hovered ? 1 : 0
    if (Math.abs(glow.current - target) < 0.001) return
    glow.current = THREE.MathUtils.damp(glow.current, target, 10, delta)
    g.traverse((o) => {
      const m = (o as THREE.Mesh).material as Lit | undefined
      if (!m || !('emissive' in m) || !m.emissive) return
      if (!m.userData.baseEmissive) {
        m.userData.baseEmissive = m.emissive.clone()
        m.userData.baseIntensity = m.emissiveIntensity
      }
      const base = m.userData.baseIntensity ?? 1
      m.emissive.copy(m.userData.baseEmissive).lerp(GLOW, 0.35 * glow.current)
      m.emissiveIntensity = THREE.MathUtils.lerp(base, Math.max(base, 1), glow.current)
    })
  })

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
      {!disabled && !active && (
        <Html position={markerOffset} center zIndexRange={[8, 0]}>
          <button
            className={`hotspot ${hovered ? 'hot' : ''}`}
            onClick={onSelect}
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
          >
            <span className="hotspot-dot" />
            <span className="hotspot-icon" aria-hidden>
              {icon}
            </span>
            <span className="hotspot-label">{label}</span>
          </button>
        </Html>
      )}
    </group>
  )
}
