import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Block, Limb } from './parts'

const GREEN = '#32c870'
const BLACK = '#161616'

/** Byte, a green parrot on a perch inside a cage on a stand. Faces +Z. */
export function ParrotCage({ talking }: { talking: boolean }) {
  const bird = useRef<THREE.Group>(null)
  const head = useRef<THREE.Group>(null)
  const beak = useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    if (head.current) {
      // Curious head tilts every few seconds; looks at the visitor when talking.
      const tilt = talking ? 0.25 : Math.sin(t * 0.9) > 0.6 ? 0.35 : 0
      head.current.rotation.z = THREE.MathUtils.damp(head.current.rotation.z, tilt, 8, delta)
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, talking ? -0.5 : Math.sin(t * 0.4) * 0.6, 4, delta)
    }
    if (bird.current) bird.current.position.y = 1.43 + Math.abs(Math.sin(t * (talking ? 6 : 1.5))) * (talking ? 0.012 : 0.006)
    if (beak.current) beak.current.rotation.x = talking ? Math.max(0, Math.sin(t * 12)) * 0.35 : 0
  })

  const bars = 16
  return (
    <group>
      {/* Stand */}
      <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.22, 0.25, 0.04, 24]} />
        <meshStandardMaterial color={BLACK} />
      </mesh>
      <Block size={[0.04, 1.2, 0.04]} position={[0, 0.62, 0]} color={BLACK} metalness={0.5} roughness={0.4} />
      {/* Cage base tray */}
      <mesh position={[0, 1.24, 0]} castShadow>
        <cylinderGeometry args={[0.27, 0.25, 0.06, 32]} />
        <meshStandardMaterial color={BLACK} />
      </mesh>
      <mesh position={[0, 1.272, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.006, 32]} />
        <meshStandardMaterial color={GREEN} />
      </mesh>
      {/* Bars */}
      {Array.from({ length: bars }, (_, i) => {
        const a = (i / bars) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.25, 1.5, Math.sin(a) * 0.25]}>
            <cylinderGeometry args={[0.005, 0.005, 0.46, 6]} />
            <meshStandardMaterial color="#d9d9d9" metalness={0.8} roughness={0.3} />
          </mesh>
        )
      })}
      {[1.42, 1.62].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.25, 0.006, 6, 40]} />
          <meshStandardMaterial color="#d9d9d9" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      {/* Dome and hook */}
      <mesh position={[0, 1.73, 0]}>
        <sphereGeometry args={[0.255, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#d9d9d9" metalness={0.8} roughness={0.3} wireframe />
      </mesh>
      <mesh position={[0, 2.02, 0]}>
        <torusGeometry args={[0.04, 0.008, 6, 20]} />
        <meshStandardMaterial color="#d9d9d9" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Perch */}
      <Limb from={[-0.24, 1.42, 0]} to={[0.24, 1.42, 0]} radius={0.012} color="#8a5a35" />

      {/* Byte */}
      <group ref={bird} position={[0, 1.43, 0]}>
        {/* Feet */}
        {[-0.03, 0.03].map((x) => (
          <Block key={x} size={[0.02, 0.02, 0.04]} position={[x, 0.005, 0.005]} color="#555" />
        ))}
        {/* Body */}
        <mesh position={[0, 0.1, 0]} rotation={[0.25, 0, 0]} scale={[0.075, 0.11, 0.07]} castShadow>
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial color={GREEN} roughness={0.7} />
        </mesh>
        {/* Belly */}
        <mesh position={[0, 0.08, 0.035]} rotation={[0.25, 0, 0]} scale={[0.055, 0.08, 0.04]}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#b9f0cf" roughness={0.8} />
        </mesh>
        {/* Wings */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.065, 0.1, -0.01]} rotation={[0.3, 0, s * 0.15]} scale={[0.02, 0.09, 0.055]} castShadow>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color="#1f9d55" roughness={0.7} />
          </mesh>
        ))}
        {/* Tail */}
        <mesh position={[0, -0.02, -0.07]} rotation={[-0.5, 0, 0]} scale={[0.035, 0.1, 0.012]}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color={BLACK} roughness={0.7} />
        </mesh>
        {/* Head */}
        <group ref={head} position={[0, 0.22, 0.01]}>
          <mesh castShadow>
            <sphereGeometry args={[0.06, 20, 16]} />
            <meshStandardMaterial color={GREEN} roughness={0.7} />
          </mesh>
          {/* White face patches and eyes */}
          {[-1, 1].map((s) => (
            <group key={s}>
              <mesh position={[s * 0.035, 0.005, 0.035]} scale={[0.6, 0.8, 0.4]}>
                <sphereGeometry args={[0.03, 12, 10]} />
                <meshStandardMaterial color="#ffffff" />
              </mesh>
              <mesh position={[s * 0.041, 0.01, 0.044]}>
                <sphereGeometry args={[0.009, 10, 8]} />
                <meshStandardMaterial color="#111" />
              </mesh>
            </group>
          ))}
          {/* Beak: upper (fixed) and lower (moves when talking) */}
          <mesh position={[0, -0.005, 0.06]} rotation={[Math.PI / 2 + 0.5, 0, 0]}>
            <coneGeometry args={[0.02, 0.045, 12]} />
            <meshStandardMaterial color="#f5b041" roughness={0.5} />
          </mesh>
          <mesh ref={beak} position={[0, -0.022, 0.05]}>
            <sphereGeometry args={[0.014, 10, 8]} />
            <meshStandardMaterial color="#e09a2c" roughness={0.5} />
          </mesh>
          {/* Little crest */}
          <mesh position={[0, 0.06, -0.01]} rotation={[-0.4, 0, 0]} scale={[0.012, 0.035, 0.02]}>
            <sphereGeometry args={[1, 8, 6]} />
            <meshStandardMaterial color="#1f9d55" />
          </mesh>
        </group>
      </group>
    </group>
  )
}
