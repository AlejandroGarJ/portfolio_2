import { useMemo, useState } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { Block } from './parts'
import { Avatar } from './Avatar'
import { Interactive } from './Interactive'
import type { Focus } from './focus'
import { Surface } from './Surface'
import { AboutPoster, CorkNotes, Diploma, ProjectsScreen } from './surfaces'
import { ParrotCage } from './Parrot'
import { Chat } from '../ui/Chat'
import { ui, type Lang } from '../content'

const GREEN = '#32c870'
const WALL = '#eceae4'
const WOOD = '#b48a62'
const BLACK = '#161616'

interface Props {
  lang: Lang
  focus: Focus | null
  /** The focused object once the camera has finished flying to it. */
  arrived: Focus | null
  labels: Record<Focus, string>
  onSelect: (f: Focus) => void
}

export function Room({ lang, focus, arrived, labels, onSelect }: Props) {
  const [avatarHover, setAvatarHover] = useState(false)
  const show = (f: Focus) => arrived === f && focus === f
  return (
    <group>
      <Shell />
      <Window />
      <Rug />
      <Plant position={[2.45, 0, -2.45]} />

      {/* Desk against the left wall */}
      <Desk />
      <Keyboard />
      <DeskLamp />
      <group position={[-2.5, 0.775, 0.62]} rotation={[0, Math.PI / 2 - 0.35, 0]}>
        <Laptop />
      </group>

      {/* Monitor → projects, shown on the screen itself */}
      <Interactive
        label={labels.projects}
        position={[-2.8, 0.775, -0.3]}
        rotation={[0, Math.PI / 2, 0]}
        markerOffset={[0, 0.95, 0]}
        active={focus === 'projects'}
        onSelect={() => onSelect('projects')}
      >
        <Monitor lang={lang} showContent={show('projects')} />
      </Interactive>

      {/* Me, typing. Turns around when you hover. */}
      <Chair />
      <group
        position={[-1.62, 0, -0.3]}
        rotation={[0, Math.PI / 2, 0]}
        onPointerOver={(e) => {
          e.stopPropagation()
          setAvatarHover(true)
        }}
        onPointerOut={() => setAvatarHover(false)}
      >
        <Avatar attentive={avatarHover && !focus} />
      </group>

      {/* Bookshelf → education, on diplomas standing on the shelves */}
      <Interactive
        label={labels.education}
        position={[-0.55, 0, -2.78]}
        markerOffset={[0, 2.3, 0]}
        active={focus === 'education'}
        onSelect={() => onSelect('education')}
      >
        <Bookshelf lang={lang} showContent={show('education')} />
      </Interactive>

      {/* Corkboard → experience, as pinned notes */}
      <Interactive
        label={labels.experience}
        position={[1.45, 1.65, -2.96]}
        markerOffset={[0, 0.72, 0.1]}
        active={focus === 'experience'}
        onSelect={() => onSelect('experience')}
      >
        <Corkboard lang={lang} showContent={show('experience')} />
      </Interactive>

      {/* Rugby ball and the poster → about me, written on the poster */}
      <Interactive
        label={labels.about}
        position={[1.35, 0, 0.55]}
        markerOffset={[0, 0.95, 0]}
        active={focus === 'about'}
        onSelect={() => onSelect('about')}
      >
        <RugbyBall />
      </Interactive>
      <Interactive
        label={labels.about}
        position={[-2.98, 1.75, -2.1]}
        rotation={[0, Math.PI / 2, 0]}
        markerOffset={[0, 0.85, 0.1]}
        active={focus === 'about'}
        onSelect={() => onSelect('about')}
      >
        <Poster lang={lang} showContent={show('about')} />
      </Interactive>

      {/* Byte the parrot → chat */}
      <Interactive
        label={labels.chat}
        position={[2.3, 0, -1.25]}
        markerOffset={[0, 1.95, 0]}
        active={focus === 'chat'}
        onSelect={() => onSelect('chat')}
      >
        <ParrotCage talking={focus === 'chat'} />
      </Interactive>
      {show('chat') && (
        <Html position={[1.95, 1.5, -1.25]} zIndexRange={[5, 0]} className="bubble-anchor">
          <div className="speech" onPointerDown={(e) => e.stopPropagation()} onWheel={(e) => e.stopPropagation()}>
            <div className="speech-head">{ui[lang].parrotName}</div>
            <Chat lang={lang} />
          </div>
        </Html>
      )}
    </group>
  )
}

function Shell() {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 6]} />
        <meshStandardMaterial color={WOOD} roughness={0.9} />
      </mesh>
      {/* Floor planks */}
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[-3 + (i + 1) * 0.5, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.01, 6]} />
          <meshBasicMaterial color="#8e6a49" />
        </mesh>
      ))}
      {/* Slab under the floor so the room reads as a diorama */}
      <Block size={[6.2, 0.3, 6.2]} position={[-0.1, -0.152, -0.1]} color={BLACK} />
      {/* Back and left walls */}
      <Block size={[6.2, 3.2, 0.2]} position={[-0.1, 1.6, -3.1]} color={WALL} roughness={0.95} />
      <Block size={[0.2, 3.2, 6.2]} position={[-3.1, 1.6, -0.1]} color={WALL} roughness={0.95} />
      {/* Skirting in black */}
      <Block size={[6, 0.08, 0.02]} position={[0, 0.04, -2.99]} color={BLACK} />
      <Block size={[0.02, 0.08, 6]} position={[-2.99, 0.04, 0]} color={BLACK} />
      {/* Green LED strip along the top of the back wall */}
      <Block size={[6, 0.025, 0.025]} position={[0, 3.12, -2.98]} color={GREEN} emissive={GREEN} emissiveIntensity={2} />
      <Block size={[0.025, 0.025, 6]} position={[-2.98, 3.12, 0]} color={GREEN} emissive={GREEN} emissiveIntensity={2} />
    </group>
  )
}

function Window() {
  return (
    <group position={[-2.98, 1.75, 1.75]}>
      <Block size={[0.06, 1.3, 1.5]} color="#ffffff" />
      <mesh position={[0.035, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.36, 1.16]} />
        <meshBasicMaterial color="#a9d8f5" toneMapped={false} />
      </mesh>
      <Block size={[0.04, 1.2, 0.04]} position={[0.05, 0, 0]} color="#ffffff" />
      <Block size={[0.04, 0.04, 1.4]} position={[0.05, 0, 0]} color="#ffffff" />
      <Block size={[0.22, 0.05, 1.6]} position={[0.1, -0.67, 0]} color="#ffffff" />
    </group>
  )
}

function Rug() {
  return (
    <group position={[0.3, 0.005, 0.2]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.5, 48]} />
        <meshStandardMaterial color="#f4f4f2" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[1.2, 1.28, 48]} />
        <meshStandardMaterial color={GREEN} roughness={1} />
      </mesh>
    </group>
  )
}

function Desk() {
  return (
    <group position={[-2.5, 0, -0.1]}>
      <RoundedBox args={[0.9, 0.05, 2.2]} radius={0.015} position={[0, 0.75, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={BLACK} roughness={0.6} />
      </RoundedBox>
      {[
        [-0.4, -1.05],
        [0.4, -1.05],
        [-0.4, 1.05],
        [0.4, 1.05],
      ].map(([x, z]) => (
        <Block key={`${x}${z}`} size={[0.05, 0.73, 0.05]} position={[x, 0.365, z]} color={BLACK} metalness={0.4} roughness={0.4} />
      ))}
      {/* Mug */}
      <mesh position={[0.15, 0.82, -0.75]} castShadow>
        <cylinderGeometry args={[0.045, 0.04, 0.1, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Small rugby trophy (Spanish runner-up) */}
      <group position={[-0.25, 0.775, -0.85]}>
        <Block size={[0.12, 0.05, 0.12]} position={[0, 0.025, 0]} color={BLACK} />
        <mesh position={[0, 0.13, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.02, 0.16, 16]} />
          <meshStandardMaterial color="#c0c0c0" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>
    </group>
  )
}

function Monitor({ lang, showContent }: { lang: Lang; showContent: boolean }) {
  const texture = useCodeTexture()
  return (
    <group>
      <Block size={[0.3, 0.02, 0.2]} position={[0, 0.01, 0]} color={BLACK} metalness={0.5} roughness={0.4} />
      <Block size={[0.06, 0.3, 0.04]} position={[0, 0.17, -0.02]} color={BLACK} metalness={0.5} roughness={0.4} />
      <RoundedBox args={[1.3, 0.67, 0.04]} radius={0.012} position={[0, 0.51, 0]} castShadow>
        <meshStandardMaterial color={BLACK} roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.51, 0.021]}>
        <planeGeometry args={[1.25, 0.62]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <Surface position={[0, 0.51, 0.023]} width={1250} height={620} visible={showContent}>
        <ProjectsScreen lang={lang} />
      </Surface>
    </group>
  )
}

/** A dark editor with fake code lines, drawn once on a canvas. */
function useCodeTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = 288
    const g = c.getContext('2d')!
    g.fillStyle = '#0f1412'
    g.fillRect(0, 0, c.width, c.height)
    g.fillStyle = '#1b231f'
    g.fillRect(0, 0, 70, c.height)
    const colors = ['#32c870', '#e6e6e6', '#7bdcb5', '#9aa5a0', '#f0c674']
    let seed = 7
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < 17; i++) {
      const indent = Math.floor(rand() * 4) * 18
      let x = 85 + indent
      const words = 1 + Math.floor(rand() * 4)
      for (let w = 0; w < words; w++) {
        const len = 20 + rand() * 70
        g.fillStyle = colors[Math.floor(rand() * colors.length)]
        g.fillRect(x, 14 + i * 16, len, 7)
        x += len + 8
      }
      g.fillStyle = '#3a4540'
      g.fillRect(20, 14 + i * 16, 22, 7)
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

function Keyboard() {
  return (
    <group position={[-2.22, 0.785, -0.3]}>
      <Block size={[0.18, 0.02, 0.48]} color="#2a2a2a" />
      <Block size={[0.14, 0.008, 0.44]} position={[0, 0.012, 0]} color="#3c3c3c" />
      <Block size={[0.1, 0.02, 0.06]} position={[0.02, 0, 0.38]} color="#2a2a2a" />
    </group>
  )
}

function Laptop() {
  return (
    <group>
      <RoundedBox args={[0.42, 0.02, 0.3]} radius={0.006} position={[0, 0.01, 0]} castShadow>
        <meshStandardMaterial color="#d9d9d9" metalness={0.6} roughness={0.35} />
      </RoundedBox>
      <group position={[0, 0.02, -0.15]} rotation={[-0.25, 0, 0]}>
        <RoundedBox args={[0.42, 0.28, 0.012]} radius={0.005} position={[0, 0.14, 0]} castShadow>
          <meshStandardMaterial color="#d9d9d9" metalness={0.6} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0.14, 0.007]}>
          <planeGeometry args={[0.39, 0.25]} />
          <meshBasicMaterial color="#0f1412" toneMapped={false} />
        </mesh>
        {/* Project "cards" on screen */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[-0.12 + i * 0.12, 0.13, 0.008]}>
            <planeGeometry args={[0.1, 0.14]} />
            <meshBasicMaterial color={i === 1 ? GREEN : '#2b3a33'} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function DeskLamp() {
  return (
    <group position={[-2.75, 0.775, 0.75]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.08, 0.09, 0.03, 20]} />
        <meshStandardMaterial color={BLACK} />
      </mesh>
      <Block size={[0.02, 0.45, 0.02]} position={[0, 0.23, 0]} color={BLACK} />
      <group position={[0.08, 0.45, 0]} rotation={[0, 0, -0.9]}>
        <mesh castShadow>
          <coneGeometry args={[0.09, 0.14, 20, 1, true]} />
          <meshStandardMaterial color={GREEN} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <pointLight position={[0.15, 0.35, 0]} intensity={1.2} distance={2.5} color="#ffe2b8" />
    </group>
  )
}

function Chair() {
  return (
    <group position={[-1.55, 0, -0.3]}>
      {/* Base star + gas lift */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Block
          key={i}
          size={[0.3, 0.03, 0.05]}
          position={[Math.cos((i * 2 * Math.PI) / 5) * 0.15, 0.06, Math.sin((i * 2 * Math.PI) / 5) * 0.15]}
          rotation={[0, (-i * 2 * Math.PI) / 5, 0]}
          color={BLACK}
        />
      ))}
      <Block size={[0.05, 0.4, 0.05]} position={[0, 0.27, 0]} color="#555" metalness={0.6} roughness={0.3} />
      <RoundedBox args={[0.5, 0.08, 0.5]} radius={0.03} position={[0, 0.48, 0]} castShadow>
        <meshStandardMaterial color={BLACK} roughness={0.8} />
      </RoundedBox>
      {/* Backrest behind the avatar (+X side, since the avatar faces -X) */}
      <RoundedBox args={[0.07, 0.7, 0.48]} radius={0.03} position={[0.25, 0.95, 0]} rotation={[0, 0, -0.1]} castShadow>
        <meshStandardMaterial color={BLACK} roughness={0.8} />
      </RoundedBox>
      <Block size={[0.075, 0.5, 0.06]} position={[0.255, 0.95, 0]} rotation={[0, 0, -0.1]} color={GREEN} />
    </group>
  )
}

function Bookshelf({ lang, showContent }: { lang: Lang; showContent: boolean }) {
  const books = useMemo(() => {
    const palette = ['#161616', '#32c870', '#f4f4f2', '#2f3542', '#d7d7d2', '#1f7a4a']
    const out: { x: number; y: number; h: number; w: number; c: string; tilt: number }[] = []
    let seed = 3
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let shelf = 0; shelf < 3; shelf++) {
      let x = -0.62
      while (x < 0.5) {
        const w = 0.05 + rand() * 0.05
        const h = 0.24 + rand() * 0.14
        const lastOfShelf = x + w > 0.45
        out.push({ x: x + w / 2, y: 0.42 + shelf * 0.55, h, w, c: palette[Math.floor(rand() * palette.length)], tilt: lastOfShelf ? 0.25 : 0 })
        x += w + 0.008
        if (rand() > 0.85) x += 0.12
      }
    }
    return out
  }, [])
  return (
    <group>
      {/* Frame */}
      <Block size={[1.4, 0.04, 0.36]} position={[0, 0.04, 0]} color={WALL} />
      {[0.4, 0.95, 1.5, 2.05].map((y) => (
        <Block key={y} size={[1.4, 0.04, 0.36]} position={[0, y, 0]} color="#ffffff" />
      ))}
      <Block size={[0.04, 2.07, 0.36]} position={[-0.7, 1.04, 0]} color="#ffffff" />
      <Block size={[0.04, 2.07, 0.36]} position={[0.7, 1.04, 0]} color="#ffffff" />
      <Block size={[1.4, 2.07, 0.02]} position={[0, 1.04, -0.17]} color="#f7f7f5" />
      {books.map((b, i) => (
        <Block
          key={i}
          size={[b.w, b.h, 0.2]}
          position={[b.x, b.y + b.h / 2, -0.05]}
          rotation={[0, 0, b.tilt]}
          color={b.c}
          roughness={0.9}
        />
      ))}
      {/* A diploma leaning on each of the three upper shelves */}
      {[0, 1, 2].map((i) => {
        const y = 1.52 - i * 0.55 + 0.23
        return (
          <group key={i} position={[0, y, 0.1]} rotation={[-0.06, 0, 0]}>
            <Block size={[0.86, 0.44, 0.02]} color={BLACK} />
            <Block size={[0.8, 0.38, 0.004]} position={[0, 0, 0.011]} color="#fbfaf6" />
            <Block size={[0.4, 0.02, 0.002]} position={[0, 0.08, 0.014]} color="#c9c6bd" />
            <Block size={[0.55, 0.015, 0.002]} position={[0, 0.0, 0.014]} color="#dedbd2" />
            <mesh position={[0.3, -0.11, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.004, 20]} />
              <meshStandardMaterial color={GREEN} />
            </mesh>
            <Surface position={[0, 0, 0.016]} width={800} height={380} visible={showContent}>
              <Diploma lang={lang} index={i} />
            </Surface>
          </group>
        )
      })}
      {/* Graduation cap on the top shelf */}
      <group position={[0.2, 2.1, 0.02]} rotation={[0, 0.5, 0]}>
        <Block size={[0.22, 0.012, 0.22]} position={[0, 0.07, 0]} color={BLACK} />
        <mesh position={[0, 0.035, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.07, 16]} />
          <meshStandardMaterial color={BLACK} />
        </mesh>
        <Block size={[0.01, 0.08, 0.01]} position={[0.1, 0.035, 0.1]} color={GREEN} />
      </group>
    </group>
  )
}

function Corkboard({ lang, showContent }: { lang: Lang; showContent: boolean }) {
  const notes = [
    { p: [-0.55, 0.22], c: '#161616', r: 0.05, w: 0.36, h: 0.26 },
    { p: [-0.1, 0.24], c: '#ffffff', r: -0.04, w: 0.3, h: 0.3 },
    { p: [0.3, 0.2], c: GREEN, r: 0.08, w: 0.3, h: 0.3 },
    { p: [0.62, 0.18], c: '#ffffff', r: -0.05, w: 0.26, h: 0.3 },
    { p: [-0.45, -0.24], c: '#f4f1e8', r: -0.06, w: 0.34, h: 0.26 },
    { p: [0.0, -0.22], c: '#ffffff', r: 0.03, w: 0.3, h: 0.28 },
    { p: [0.45, -0.24], c: '#161616', r: -0.03, w: 0.36, h: 0.26 },
  ] as const
  return (
    <group>
      <Block size={[1.7, 1.06, 0.04]} color={BLACK} />
      <Block size={[1.62, 0.98, 0.03]} position={[0, 0, 0.01]} color="#c49a6c" roughness={1} />
      {!showContent &&
        notes.map((n, i) => (
          <group key={i} position={[n.p[0], n.p[1], 0.03]} rotation={[0, 0, n.r]}>
            <Block size={[n.w, n.h, 0.005]} color={n.c} />
            {[0, 1, 2].map((l) => (
              <Block
                key={l}
                size={[n.w * (0.7 - l * 0.12), 0.015, 0.002]}
                position={[0, n.h / 2 - 0.07 - l * 0.045, 0.004]}
                color={n.c === '#161616' || n.c === GREEN ? '#ffffff' : '#9a9a9a'}
              />
            ))}
            <mesh position={[0, n.h / 2 - 0.025, 0.012]}>
              <sphereGeometry args={[0.014, 8, 6]} />
              <meshStandardMaterial color={i % 2 ? '#e94c4c' : GREEN} />
            </mesh>
          </group>
        ))}
      <Surface position={[0, 0, 0.03]} width={1620} height={980} visible={showContent}>
        <CorkNotes lang={lang} />
      </Surface>
    </group>
  )
}

function RugbyBall() {
  return (
    <group>
      {/* Stand */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.24, 0.5, 24]} />
        <meshStandardMaterial color={BLACK} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.505, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.01, 24]} />
        <meshStandardMaterial color={GREEN} />
      </mesh>
      {/* Ball: stretched sphere lying sideways, with stripes and stitching */}
      <group position={[0, 0.66, 0]} rotation={[0, 0.75, 0.3]}>
        <mesh scale={[0.25, 0.15, 0.15]} castShadow>
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.6} />
        </mesh>
        {[-0.11, 0.11].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 1]}>
            <cylinderGeometry args={[0.137, 0.137, 0.035, 32, 1, true]} />
            <meshStandardMaterial color={GREEN} roughness={0.6} side={THREE.DoubleSide} />
          </mesh>
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <Block key={i} size={[0.008, 0.006, 0.035]} position={[-0.06 + i * 0.024, 0.15, 0]} color={BLACK} />
        ))}
      </group>
      {/* Folded black jersey with a green stripe */}
      <group position={[0.42, 0.03, 0.1]} rotation={[0, -0.3, 0]}>
        <Block size={[0.4, 0.06, 0.32]} color={BLACK} />
        <Block size={[0.4, 0.062, 0.05]} position={[0, 0, 0.04]} color={GREEN} />
      </group>
    </group>
  )
}

function Plant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.14, 0.4, 20]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.12, 0.62 + (i % 3) * 0.12, Math.sin(a) * 0.12]}
            rotation={[Math.sin(a) * 0.6, a, Math.cos(a) * 0.6]}
            scale={[0.08, 0.3, 0.02]}
            castShadow
          >
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color={i % 2 ? '#2a9d5c' : GREEN} roughness={0.8} />
          </mesh>
        )
      })}
    </group>
  )
}

function Poster({ lang, showContent }: { lang: Lang; showContent: boolean }) {
  return (
    <group>
      <Block size={[1.26, 1.5, 0.03]} color={BLACK} />
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[1.18, 1.42]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      {!showContent && (
        <group>
          {/* Abstract rugby posts in green while nobody is reading it */}
          <Block size={[0.04, 0.8, 0.01]} position={[-0.18, 0.1, 0.025]} color={GREEN} />
          <Block size={[0.04, 0.8, 0.01]} position={[0.18, 0.1, 0.025]} color={GREEN} />
          <Block size={[0.4, 0.04, 0.01]} position={[0, -0.1, 0.025]} color={GREEN} />
          <Block size={[0.6, 0.03, 0.01]} position={[0, -0.5, 0.025]} color="#ffffff" />
        </group>
      )}
      <Surface position={[0, 0, 0.02]} width={1180} height={1420} visible={showContent}>
        <AboutPoster lang={lang} />
      </Surface>
    </group>
  )
}
