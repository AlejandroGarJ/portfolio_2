import { Html } from '@react-three/drei'
import type { ReactNode } from 'react'

type V3 = [number, number, number]

/**
 * HTML laid flat on a surface of the room (a screen, a board, a poster).
 * Sizes are in millimetres: 1 CSS px = 1 mm of the room, so a 1.2 m wide
 * screen is a 1200 px wide div. Links and buttons inside stay clickable.
 */
export function Surface({
  position,
  rotation,
  width,
  height,
  visible,
  className,
  children,
}: {
  position: V3
  rotation?: V3
  width: number
  height: number
  visible: boolean
  className?: string
  children: ReactNode
}) {
  if (!visible) return null
  return (
    <Html transform center distanceFactor={0.4} position={position} rotation={rotation} zIndexRange={[5, 0]}>
      <div
        className={`surface ${className ?? ''}`}
        style={{ width, height }}
        // Keep wheel/drag inside the surface from moving the camera.
        onPointerDown={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </Html>
  )
}
