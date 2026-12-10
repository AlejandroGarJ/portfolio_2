import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { Room } from './Room'
import { views, type Focus } from './focus'

interface Props {
  focus: Focus | null
  labels: Record<Focus, string>
  chatHint: string
  onSelect: (f: Focus) => void
  /** Width in px of the side panel, so the focused object is centred in the free space. */
  panelWidth: number
  onReady: () => void
}

export function Scene(props: Props) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: views.home.position, fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true }}
      onCreated={() => props.onReady()}
      onPointerMissed={() => (document.body.style.cursor = '')}
    >
      <color attach="background" args={['#0b0d0c']} />
      <fog attach="fog" args={['#0b0d0c', 14, 26]} />
      <Lights />
      <Room focus={props.focus} labels={props.labels} chatHint={props.chatHint} onSelect={props.onSelect} />
      <ContactShadows position={[0, 0.002, 0]} opacity={0.35} scale={6} blur={2.5} far={1.5} />
      <CameraRig focus={props.focus} panelWidth={props.panelWidth} />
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
 * Smoothly flies the camera to the selected object's view, then hands control
 * back to OrbitControls. Also shifts the projection so the object sits in the
 * part of the screen the panel leaves free.
 */
function CameraRig({ focus, panelWidth }: { focus: Focus | null; panelWidth: number }) {
  const controls = useRef<OrbitControlsImpl>(null)
  const { camera, size } = useThree()
  const flying = useRef(true)
  const offset = useRef(0)
  const goal = useRef({ pos: new THREE.Vector3(), target: new THREE.Vector3() })

  useEffect(() => {
    const v = views[focus ?? 'home']
    goal.current.pos.set(...v.position)
    goal.current.target.set(...v.target)
    flying.current = true
  }, [focus])

  useFrame((_, delta) => {
    const c = controls.current
    const cam = camera as THREE.PerspectiveCamera
    // Panel offset (only when something is focused and there is room for it)
    const wantOffset = focus && size.width > 900 ? panelWidth / 2 : 0
    offset.current = THREE.MathUtils.damp(offset.current, wantOffset, 6, delta)
    if (Math.abs(offset.current) > 0.5) cam.setViewOffset(size.width, size.height, offset.current, 0, size.width, size.height)
    else cam.clearViewOffset()

    if (!c || !flying.current) return
    cam.position.lerp(goal.current.pos, 1 - Math.exp(-3.5 * delta))
    c.target.lerp(goal.current.target, 1 - Math.exp(-3.5 * delta))
    c.update()
    if (cam.position.distanceTo(goal.current.pos) < 0.02 && c.target.distanceTo(goal.current.target) < 0.02) {
      flying.current = false
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={views.home.target}
      enablePan={false}
      enableDamping
      minDistance={1.2}
      maxDistance={12}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 2 - 0.08}
      minAzimuthAngle={-0.15}
      maxAzimuthAngle={Math.PI / 2 + 0.15}
      onStart={() => (flying.current = false)}
    />
  )
}
