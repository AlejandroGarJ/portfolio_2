import { useMemo } from 'react'
import * as THREE from 'three'

type V3 = [number, number, number]

/** A rounded-ish box with shadows on, the basic building block of the room. */
export function Block({
  size,
  position,
  rotation,
  color,
  emissive,
  emissiveIntensity = 0,
  roughness = 0.8,
  metalness = 0,
}: {
  size: V3
  position?: V3
  rotation?: V3
  color: string
  emissive?: string
  emissiveIntensity?: number
  roughness?: number
  metalness?: number
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={emissive ?? '#000000'}
        emissiveIntensity={emissiveIntensity}
        roughness={roughness}
        metalness={metalness}
      />
    </mesh>
  )
}

/** A capsule stretched between two points (arms, legs, cables). */
export function Limb({ from, to, radius, color }: { from: V3; to: V3; radius: number; color: string }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const dir = b.clone().sub(a)
    const length = dir.length()
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
    return { position: a.clone().add(b).multiplyScalar(0.5), quaternion, length }
  }, [from, to])
  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <capsuleGeometry args={[radius, Math.max(length - radius * 2, 0.001), 6, 12]} />
      <meshStandardMaterial color={color} roughness={0.85} />
    </mesh>
  )
}
