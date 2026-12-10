import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { Room } from './Room'
import { home, views, type Focus } from './focus'
import type { Lang } from '../content'

interface Props {
  lang: Lang
  focus: Focus | null
  labels: Record<Focus, string>
  onSelect: (f: Focus) => void
  onReady: () => void
  /** Called with the focused object once the camera is there (null while flying or at home). */
  onArrive: (f: Focus | null) => void
}

export function Scene(props: Props) {
  const [arrived, setArrivedState] = useState<Focus | null>(null)
  const { onArrive } = props
  const setArrived = useCallback(
    (f: Focus | null) => {
      setArrivedState(f)
      onArrive(f)
    },
    [onArrive],
  )
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: home.position, fov: 35, near: 0.05, far: 60 }}
      gl={{ antialias: true }}
      onCreated={() => props.onReady()}
      onPointerMissed={() => (document.body.style.cursor = '')}
    >
      <color attach="background" args={['#0b0d0c']} />
      <fog attach="fog" args={['#0b0d0c', 14, 26]} />
      <Lights />
      <Room lang={props.lang} focus={props.focus} arrived={arrived} labels={props.labels} onSelect={props.onSelect} />
      <ContactShadows position={[0, 0.002, 0]} opacity={0.35} scale={6} blur={2.5} far={1.5} />
      <CameraRig focus={props.focus} onArrive={setArrived} />
    </Canvas>
  )
}

function Lights() {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#3a2a1e', 0.9]} />
      {/* Daylight through the window */}
      <directionalLight
        position={[-1, 6, 4]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[6, 3, 5]} intensity={0.5} />
      {/* Green glow from the LED strip */}
      <pointLight position={[-0.5, 2.9, -2.6]} intensity={1.5} distance={5} color="#32c870" />
    </>
  )
}

/**
 * Flies the camera to a head-on view of the focused object, at the distance
 * where it fills the screen, then reports arrival so its text can appear.
 * While something is focused the camera stays put (reading mode).
 */
function CameraRig({ focus, onArrive }: { focus: Focus | null; onArrive: (f: Focus | null) => void }) {
  const controls = useRef<OrbitControlsImpl>(null)
  const { camera, size } = useThree()
  const flying = useRef(true)
  // Zoom limits only apply once the camera is back at the overview.
  const [atHome, setAtHome] = useState(false)
  const goal = useRef({ pos: new THREE.Vector3(...home.position), target: new THREE.Vector3(...home.target) })

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    onArrive(null)
    setAtHome(false)
    if (!focus) {
      goal.current.pos.set(...home.position)
      goal.current.target.set(...home.target)
    } else {
      const v = views[focus]
      const aspect = size.width / size.height
      const tanV = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))
      // Leave room for the top bar and the back button.
      const dist = Math.max(v.height / 2 / (tanV * 0.84), v.width / 2 / (tanV * aspect * 0.96))
      const n = new THREE.Vector3(...v.normal).normalize()
      goal.current.target.set(...v.target)
      goal.current.pos.copy(goal.current.target).addScaledVector(n, dist)
    }
    flying.current = true
  }, [focus, camera, size, onArrive])

  useFrame((_, delta) => {
    const c = controls.current
    if (!c || !flying.current) return
    const k = 1 - Math.exp(-4 * delta)
    camera.position.lerp(goal.current.pos, k)
    c.target.lerp(goal.current.target, k)
    c.update()
    if (camera.position.distanceTo(goal.current.pos) < 0.03 && c.target.distanceTo(goal.current.target) < 0.03) {
      camera.position.copy(goal.current.pos)
      c.target.copy(goal.current.target)
      c.update()
      flying.current = false
      onArrive(focus)
      if (!focus) setAtHome(true)
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={home.target}
      enabled={!focus}
      enablePan={false}
      enableDamping={!focus}
      minDistance={atHome ? 3 : 0.2}
      maxDistance={12}
      minPolarAngle={atHome ? 0.2 : 0}
      maxPolarAngle={atHome ? Math.PI / 2 - 0.08 : Math.PI}
      minAzimuthAngle={atHome ? -0.15 : -Infinity}
      maxAzimuthAngle={atHome ? Math.PI / 2 + 0.15 : Infinity}
      onStart={() => (flying.current = false)}
    />
  )
}
