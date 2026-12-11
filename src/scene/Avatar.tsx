import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Block, Limb } from './parts'

// Edit these to make the avatar look like Alejandro.
export const look = {
  skin: '#e0ac86',
  hair: '#2b1d14',
  beard: false,
  glasses: false,
  hoodie: '#111111',
  accent: '#32c870',
  pants: '#2f3542',
  shoes: '#f2f2f2',
}

/**
 * Seated low-poly avatar, built facing -Z. Hands rest on the keyboard and
 * type; when `attentive` is true the head turns to the viewer.
 */
export function Avatar({ attentive, talking = false }: { attentive: boolean; talking?: boolean }) {
  const head = useRef<THREE.Group>(null)
  const leftForearm = useRef<THREE.Group>(null)
  const rightForearm = useRef<THREE.Group>(null)
  const torso = useRef<THREE.Group>(null)
  const mouth = useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    // Typing: quick small taps, out of phase between hands, with pauses.
    const typing = Math.sin(t * 0.7) > -0.4 && !attentive ? 1 : 0
    if (leftForearm.current) leftForearm.current.rotation.x = typing * Math.max(0, Math.sin(t * 17)) * 0.08
    if (rightForearm.current) rightForearm.current.rotation.x = typing * Math.max(0, Math.sin(t * 15 + 1.3)) * 0.08
    if (mouth.current) mouth.current.scale.y = talking ? 0.4 + Math.abs(Math.sin(t * 9) * Math.sin(t * 2.3)) * 1.4 : 0.35
    if (torso.current) torso.current.position.y = Math.sin(t * 1.6) * 0.004 // breathing
    if (head.current) {
      const targetY = attentive ? 0.9 : Math.sin(t * 0.35) * 0.12
      const targetX = attentive ? -0.05 : 0.12 + Math.sin(t * 0.5) * 0.03
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, targetY, 6, delta)
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, targetX, 6, delta)
    }
  })

  const { skin, hair, hoodie, accent, pants, shoes } = look

  return (
    <group>
      {/* Legs: thighs forward on the seat, shins down to the floor */}
      {[-0.1, 0.1].map((x) => (
        <group key={x}>
          <Limb from={[x, 0.56, 0.02]} to={[x, 0.56, -0.38]} radius={0.075} color={pants} />
          <Limb from={[x, 0.56, -0.38]} to={[x, 0.1, -0.42]} radius={0.065} color={pants} />
          <Block size={[0.11, 0.08, 0.24]} position={[x, 0.04, -0.48]} color={shoes} />
        </group>
      ))}

      <group ref={torso}>
        {/* Torso (hoodie) */}
        <mesh position={[0, 0.86, 0.04]} rotation={[-0.08, 0, 0]} castShadow>
          <capsuleGeometry args={[0.17, 0.3, 8, 16]} />
          <meshStandardMaterial color={hoodie} roughness={0.9} />
        </mesh>
        {/* Hoodie strings and chest logo in brand green */}
        <Limb from={[-0.04, 1.06, -0.12]} to={[-0.045, 0.96, -0.14]} radius={0.008} color={accent} />
        <Limb from={[0.04, 1.06, -0.12]} to={[0.045, 0.96, -0.14]} radius={0.008} color={accent} />
        {/* Hood on the back */}
        <mesh position={[0, 1.08, 0.14]} scale={[1, 0.6, 0.7]} castShadow>
          <sphereGeometry args={[0.13, 16, 12]} />
          <meshStandardMaterial color={hoodie} roughness={0.9} />
        </mesh>

        {/* Arms: upper arm from shoulder to elbow, forearm pivots at the elbow */}
        {[
          { side: -1, ref: leftForearm },
          { side: 1, ref: rightForearm },
        ].map(({ side, ref }) => {
          const elbow: [number, number, number] = [side * 0.24, 0.84, -0.1]
          return (
            <group key={side}>
              <Limb from={[side * 0.2, 1.06, 0.04]} to={elbow} radius={0.06} color={hoodie} />
              <group ref={ref} position={elbow}>
                <Limb from={[0, 0, 0]} to={[-side * 0.08, -0.04, -0.33]} radius={0.05} color={hoodie} />
                <mesh position={[-side * 0.09, -0.05, -0.39]} castShadow>
                  <sphereGeometry args={[0.045, 12, 10]} />
                  <meshStandardMaterial color={skin} roughness={0.7} />
                </mesh>
              </group>
            </group>
          )
        })}

        {/* Neck and head */}
        <Limb from={[0, 1.1, 0.02]} to={[0, 1.2, 0]} radius={0.05} color={skin} />
        <group ref={head} position={[0, 1.3, -0.01]}>
          <mesh castShadow>
            <sphereGeometry args={[0.13, 24, 20]} />
            <meshStandardMaterial color={skin} roughness={0.7} />
          </mesh>
          {/* Hair: a cap over the top and back of the head */}
          <mesh position={[0, 0.035, 0.02]} scale={[1.06, 0.86, 1.08]} castShadow>
            <sphereGeometry args={[0.13, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color={hair} roughness={1} />
          </mesh>
          <mesh position={[0, 0.0, 0.035]} scale={[1.03, 1.0, 1.0]}>
            <sphereGeometry args={[0.13, 20, 16, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.35]} />
            <meshStandardMaterial color={hair} roughness={1} side={THREE.DoubleSide} />
          </mesh>
          {/* Eyes */}
          {[-0.045, 0.045].map((x) => (
            <mesh key={x} position={[x, 0.01, -0.122]}>
              <sphereGeometry args={[0.016, 10, 8]} />
              <meshStandardMaterial color="#111" roughness={0.3} />
            </mesh>
          ))}
          {/* Mouth (opens and closes when talking) */}
          <mesh ref={mouth} position={[0, -0.06, -0.118]} scale={[1, 0.35, 0.5]}>
            <sphereGeometry args={[0.022, 12, 8]} />
            <meshStandardMaterial color="#5a1f1f" roughness={0.6} />
          </mesh>
          {/* Nose and ears */}
          <mesh position={[0, -0.025, -0.132]}>
            <sphereGeometry args={[0.018, 8, 6]} />
            <meshStandardMaterial color={skin} roughness={0.7} />
          </mesh>
          {[-0.13, 0.13].map((x) => (
            <mesh key={x} position={[x, -0.005, 0.0]} scale={[0.5, 1, 0.8]}>
              <sphereGeometry args={[0.035, 10, 8]} />
              <meshStandardMaterial color={skin} roughness={0.7} />
            </mesh>
          ))}
          {look.beard && (
            <mesh position={[0, -0.055, -0.03]} scale={[1.0, 0.7, 0.95]}>
              <sphereGeometry args={[0.122, 20, 14, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5]} />
              <meshStandardMaterial color={hair} roughness={1} side={THREE.DoubleSide} />
            </mesh>
          )}
          {look.glasses && (
            <group position={[0, 0.012, -0.128]}>
              {[-0.047, 0.047].map((x) => (
                <mesh key={x} position={[x, 0, 0]}>
                  <torusGeometry args={[0.03, 0.006, 6, 20]} />
                  <meshStandardMaterial color="#111" />
                </mesh>
              ))}
              <Block size={[0.035, 0.006, 0.006]} position={[0, 0.005, 0]} color="#111" />
            </group>
          )}
          {/* Headphones around the neck? No: on the head, brand green accent */}
          <mesh position={[0, 0.02, 0]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.145, 0.012, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
          {[-0.14, 0.14].map((x) => (
            <mesh key={x} position={[x, 0.0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.035, 16]} />
              <meshStandardMaterial color={accent} roughness={0.5} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}
