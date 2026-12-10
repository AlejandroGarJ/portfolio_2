export type Focus = 'about' | 'experience' | 'education' | 'projects' | 'chat'

type V3 = [number, number, number]

export interface View {
  /** Centre of what we want to see. */
  target: V3
  /** Direction from the target towards the camera. */
  normal: V3
  /** Size (m) that must fit on screen. */
  width: number
  height: number
}

/** The camera frames each object head-on so the text on it is readable. */
export const views: Record<Focus, View> = {
  projects: { target: [-2.778, 1.285, -0.3], normal: [1, 0.22, 0], width: 1.32, height: 0.7 },
  experience: { target: [1.45, 1.65, -2.93], normal: [0, 0, 1], width: 1.75, height: 1.1 },
  education: { target: [-0.55, 1.22, -2.68], normal: [0, 0.05, 1], width: 1.5, height: 1.7 },
  about: { target: [-1.15, 1.2, -0.2], normal: [-1.25, 0.3, 2.1], width: 2.7, height: 1.55 },
  chat: { target: [1.9, 1.5, 0.7], normal: [0.15, 0.12, 1], width: 1.9, height: 1.1 },
}

/** Overview of the whole room. */
export const home = { position: [6.2, 4.6, 6.4] as V3, target: [-0.6, 1.0, -0.6] as V3 }
