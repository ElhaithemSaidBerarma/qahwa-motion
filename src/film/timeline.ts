import { backOut, cubicBezier, useTransform, type MotionValue } from 'framer-motion'

/** Total running time of the film, in seconds. */
export const DURATION = 21

export interface Scene {
  id: 'reveal' | 'slow' | 'menu' | 'cta'
  label: string
  start: number
  end: number
  beats: string
}

export const SCENES: Scene[] = [
  { id: 'reveal', label: 'Logo reveal', start: 0, end: 5.4, beats: 'Arch draws in, cup fills, star keystone drops, steam rises, wordmark lands.' },
  { id: 'slow', label: 'Slow coffee', start: 5.4, end: 10, beats: 'Circle wipe to espresso, rain falls, “Café lent. Âme d’Alger.” in three languages.' },
  { id: 'menu', label: 'Winter menu', start: 10, end: 15.2, beats: 'Three colour panels wipe in: tamina latte, cinnamon djezva, mint & orange blossom tea.' },
  { id: 'cta', label: 'Come in', start: 15.2, end: DURATION, beats: 'Arch-shaped wipe, zellige bloom, lock-up, address and the “Saha!” call to action.' },
]

export const EASE = {
  out: cubicBezier(0.22, 1, 0.36, 1),
  inOut: cubicBezier(0.65, 0, 0.35, 1),
  back: backOut,
}
export const EASE_SPEC = [
  { name: 'Settle', curve: [0.22, 1, 0.36, 1] as const, use: 'Text and objects arriving — fast start, long gentle landing.' },
  { name: 'Pour', curve: [0.65, 0, 0.35, 1] as const, use: 'Line drawing and wipes — slow in, slow out, like pouring.' },
]

/** Maps the clock between two times onto an output range (clamped, eased). */
export function useSpan(t: MotionValue<number>, a: number, b: number, out: [number, number] = [0, 1], ease: (v: number) => number = EASE.out) {
  return useTransform(t, [a, b], out, { ease })
}

/** Hides a scene entirely outside its time window so it costs nothing to render. */
export function useWindow(t: MotionValue<number>, a: number, b: number) {
  return useTransform(t, (v) => (v >= a && v <= b ? 'visible' : 'hidden'))
}

export const fmtTime = (v: number) => {
  const s = Math.max(0, v)
  return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`
}
