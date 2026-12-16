import { useEffect, useState } from 'react'
import { animate, useMotionValue } from 'framer-motion'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Film, STAGE } from '../film/Film'
import { DURATION } from '../film/timeline'
import { Fit } from '../player/Fit'

/** Clean output for screen recording: no UI, no cursor, 1.5 s hold on the first frame. */
export function Record() {
  const [params] = useSearchParams()
  const portrait = params.get('ratio') === '9x16'
  const { w, h } = portrait ? STAGE.portrait : STAGE.landscape
  const t = useMotionValue(0)
  const [take, setTake] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Recording — Qahwa & Co. Motion'
    t.set(0)
    let ctrl: ReturnType<typeof animate> | undefined
    let cancelled = false
    const timer = window.setTimeout(async () => {
      await document.fonts.ready
      if (!cancelled) ctrl = animate(t, DURATION, { duration: DURATION, ease: 'linear' })
    }, 1500)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      ctrl?.stop()
    }
  }, [take, t])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) navigate(`/?ratio=${portrait ? '9x16' : '16x9'}`)
      if (e.key === ' ' || e.key.toLowerCase() === 'r') {
        e.preventDefault()
        setTake((n) => n + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, portrait])

  return (
    <main className="fixed inset-0 cursor-none bg-black" aria-label="Qahwa & Co. film, recording mode. Press R to restart, Escape to leave.">
      <Fit w={w} h={h}>
        <Film t={t} portrait={portrait} />
      </Fit>
    </main>
  )
}
