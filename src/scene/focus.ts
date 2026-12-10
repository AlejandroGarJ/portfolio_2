export type Focus = 'about' | 'experience' | 'education' | 'projects' | 'chat'

type V3 = [number, number, number]

/** Where the camera goes (position, look-at target) for each object. */
export const views: Record<Focus | 'home', { position: V3; target: V3 }> = {
  home: { position: [6.2, 4.6, 6.4], target: [-0.6, 1.0, -0.6] },
  projects: { position: [-0.5, 2.0, 2.5], target: [-2.4, 0.85, 0.4] },
  chat: { position: [-2.55, 1.55, 1.9], target: [-1.75, 1.15, -0.3] },
  education: { position: [0.2, 1.6, 0.4], target: [-0.55, 1.2, -2.8] },
  experience: { position: [1.9, 1.7, -0.3], target: [1.45, 1.6, -3.0] },
  about: { position: [3.1, 1.6, 2.5], target: [1.35, 0.55, 0.55] },
}
