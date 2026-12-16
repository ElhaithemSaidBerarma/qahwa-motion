import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, type AnimationPlaybackControls } from 'framer-motion'
import { DURATION } from '../film/timeline'

/**
 * A single Framer Motion value is the film's clock (seconds). Every element in the film
 * derives from it, so play / pause / seek / scrub are exact and cost no React renders.
 */
export function usePlayer({ autoplay = false, initial = 0 }: { autoplay?: boolean; initial?: number } = {}) {
  const t = useMotionValue(initial)
  const ctrl = useRef<AnimationPlaybackControls | null>(null)
  const [playing, setPlaying] = useState(false)
  const [loop, setLoop] = useState(false)
  const loopRef = useRef(loop)
  loopRef.current = loop

  const stop = useCallback(() => {
    ctrl.current?.stop()
    ctrl.current = null
  }, [])

  const play = useCallback(() => {
    stop()
    if (t.get() >= DURATION - 0.01) t.set(0)
    const run = () => {
      ctrl.current = animate(t, DURATION, {
        duration: DURATION - t.get(),
        ease: 'linear',
        onComplete: () => {
          if (loopRef.current) {
            t.set(0)
            run()
          } else setPlaying(false)
        },
      })
    }
    run()
    setPlaying(true)
  }, [t, stop])

  const pause = useCallback(() => {
    stop()
    setPlaying(false)
  }, [stop])

  const seek = useCallback(
    (v: number) => {
      const wasPlaying = ctrl.current !== null
      stop()
      t.set(Math.min(DURATION, Math.max(0, v)))
      if (wasPlaying) play()
    },
    [t, stop, play],
  )

  const replay = useCallback(() => {
    stop()
    t.set(0)
    play()
  }, [t, stop, play])

  const toggle = useCallback(() => (ctrl.current ? pause() : play()), [pause, play])

  useEffect(() => {
    if (!autoplay) return
    let cancelled = false
    // Wait for the brand fonts so text doesn't reflow mid-animation.
    document.fonts.ready.then(() => !cancelled && play())
    return () => {
      cancelled = true
      stop()
    }
  }, [autoplay, play, stop])

  return { t, playing, play, pause, toggle, seek, replay, loop, setLoop }
}

export type Player = ReturnType<typeof usePlayer>
