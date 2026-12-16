import { useEffect, useRef, useState } from 'react'
import { m, useMotionValue } from 'framer-motion'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Logo } from '../brand/Logo'
import { REVERSED_COLORS } from '../brand/logoSvg'
import { Film, STAGE } from '../film/Film'
import { DURATION, EASE_SPEC, SCENES, fmtTime, type Scene } from '../film/timeline'
import { Controls, type Ratio } from '../player/Controls'
import { Fit } from '../player/Fit'
import { usePlayer, type Player } from '../player/usePlayer'
import { loadJSON, saveJSON } from '../storage'

const RATIO_KEY = 'qahwa-motion:ratio'
const POSTER_T = 20
const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const FRAMES: { t: number; scene: Scene['id']; label: string }[] = [
  { t: 1.4, scene: 'reveal', label: 'The arch draws in' },
  { t: 4.9, scene: 'reveal', label: 'Wordmark lands' },
  { t: 8.6, scene: 'slow', label: 'Café lent, in the rain' },
  { t: 11.4, scene: 'menu', label: 'Tamina latte' },
  { t: 14.8, scene: 'menu', label: 'Mint & orange blossom tea' },
  { t: 20, scene: 'cta', label: 'Saha! — the call to action' },
]

function Thumb({ frame, portrait, onPick }: { frame: (typeof FRAMES)[number]; portrait: boolean; onPick: () => void }) {
  const t = useMotionValue(frame.t)
  const { w, h } = portrait ? STAGE.portrait : STAGE.landscape
  return (
    <li>
      <button type="button" onClick={onPick} className="group block w-full text-left">
        <span className="relative block overflow-hidden rounded-xl ring-1 ring-cream/10 transition-shadow group-hover:ring-2 group-hover:ring-clay" style={{ aspectRatio: `${w} / ${h}` }}>
          <Fit w={w} h={h}>
            <Film t={t} portrait={portrait} only={frame.scene} />
          </Fit>
        </span>
        <span className="mt-2 flex items-baseline justify-between gap-2 text-sm">
          <span className="font-semibold">{frame.label}</span>
          <span className="font-mono text-xs text-muted tabular-nums">{fmtTime(frame.t)}</span>
        </span>
      </button>
    </li>
  )
}

function Curve({ curve }: { curve: readonly [number, number, number, number] }) {
  const [x1, y1, x2, y2] = curve
  const P = (x: number, y: number) => `${10 + x * 100} ${110 - y * 100}`
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 shrink-0" aria-hidden>
      <path d="M10 110H110M10 110V10" stroke="currentColor" strokeOpacity=".2" />
      <path d={`M${P(0, 0)}L${P(x1, y1)}M${P(1, 1)}L${P(x2, y2)}`} stroke="#D9A441" strokeOpacity=".6" strokeDasharray="3 3" />
      <path d={`M${P(0, 0)}C${P(x1, y1)} ${P(x2, y2)} ${P(1, 1)}`} fill="none" stroke="#C4673A" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx={10 + x1 * 100} cy={110 - y1 * 100} r="3.5" fill="#D9A441" />
      <circle cx={10 + x2 * 100} cy={110 - y2 * 100} r="3.5" fill="#D9A441" />
    </svg>
  )
}

function useShortcuts(player: Player, toggleFullscreen: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toLowerCase()
      if ((k === ' ' && !el.closest('button, a')) || k === 'k') {
        e.preventDefault()
        player.toggle()
      } else if (k === 'r') player.replay()
      else if (k === 'f') toggleFullscreen()
      else if (k === 'l') player.setLoop(!player.loop)
      else if (k === 'arrowright') player.seek(player.t.get() + 1)
      else if (k === 'arrowleft') player.seek(player.t.get() - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [player, toggleFullscreen])
}

export function Home() {
  const [params, setParams] = useSearchParams()
  const [ratio, setRatioState] = useState<Ratio>(() => {
    const q = params.get('ratio')
    if (q === '16x9' || q === '9x16') return q
    return loadJSON<Ratio>(RATIO_KEY, '16x9', (v) => v === '16x9' || v === '9x16')
  })
  const [reduced] = useState(reducedMotion)
  const [allowMotion, setAllowMotion] = useState(!reduced)
  const player = usePlayer({ autoplay: !reduced, initial: reduced ? POSTER_T : 0 })
  const stage = useRef<HTMLDivElement>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const navigate = useNavigate()
  const portrait = ratio === '9x16'
  const { w, h } = portrait ? STAGE.portrait : STAGE.landscape

  const setRatio = (r: Ratio) => {
    setRatioState(r)
    saveJSON(RATIO_KEY, r)
    setParams({ ratio: r }, { replace: true })
  }
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else stage.current?.requestFullscreen?.().catch(() => {})
  }
  useEffect(() => {
    const on = () => setFullscreen(document.fullscreenElement === stage.current)
    document.addEventListener('fullscreenchange', on)
    return () => document.removeEventListener('fullscreenchange', on)
  }, [])
  useShortcuts(player, toggleFullscreen)

  const record = () => {
    document.documentElement.requestFullscreen?.().catch(() => {})
    navigate(`/record?ratio=${ratio}`)
  }
  const pick = (time: number) => {
    player.pause()
    player.seek(time)
    if (!allowMotion) setAllowMotion(true)
    stage.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
  }

  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-5 md:px-6">
        <Logo variant="icon" colors={REVERSED_COLORS} className="h-10 w-10" />
        <p className="leading-tight">
          <span className="block font-display text-lg font-semibold">
            Qahwa <em className="font-normal text-clay">&amp; Co.</em>
          </span>
          <span className="block text-xs font-bold tracking-[0.2em] text-muted uppercase">Motion</span>
        </p>
        <nav aria-label="Related projects" className="ms-auto flex gap-4 text-sm font-semibold text-muted">
          <a className="hover:text-ink" href="https://elhaithemsaidberarma.github.io/qahwa-brand-identity/">
            Brand
          </a>
          <a className="hover:text-ink" href="https://elhaithemsaidberarma.github.io/qahwa-social-campaign/">
            Campaign
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
        <m.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} aria-labelledby="title" className="pt-4 pb-8 md:pt-8">
          <p className="text-xs font-bold tracking-[0.2em] text-saffron uppercase">Logo reveal · promo film · {DURATION} s</p>
          <h1 id="title" className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] font-semibold tracking-tight sm:text-6xl">
            Slow coffee, <em className="font-normal text-clay">in motion.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            The Qahwa &amp; Co. arch draws itself, steam rises, and the winter menu pours in. Built entirely from SVG and Framer Motion: no video file, sharp at any size, in 16:9 and 9:16.
          </p>
        </m.section>

        <section aria-label="Film player">
          <div className={portrait ? 'mx-auto w-full max-w-[min(100%,calc(72vh*9/16))]' : ''}>
            <div ref={stage} className="stage relative overflow-hidden rounded-t-2xl bg-black ring-1 ring-cream/10" style={{ aspectRatio: `${w} / ${h}` }}>
              <Fit w={w} h={h}>
                <Film t={player.t} portrait={portrait} />
              </Fit>
              {!allowMotion && (
                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center gap-3 rounded-xl bg-espresso/90 p-3 text-sm text-cream backdrop-blur sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-sm">
                  <p className="min-w-0 flex-1">Your system asks for reduced motion, so this is a still frame.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setAllowMotion(true)
                      player.replay()
                    }}
                    className="rounded-full bg-cream px-4 py-2 font-bold text-espresso"
                  >
                    Play anyway
                  </button>
                </div>
              )}
              <button type="button" onClick={player.toggle} className="absolute inset-0 cursor-pointer opacity-0" aria-label={player.playing ? 'Pause film' : 'Play film'} tabIndex={-1} hidden={!allowMotion} />
            </div>
            {allowMotion && <Controls player={player} ratio={ratio} setRatio={setRatio} fullscreen={fullscreen} onFullscreen={toggleFullscreen} onRecord={record} />}
            {!allowMotion && (
              <div className="rounded-b-2xl bg-[#21160F] px-4 py-3 text-sm text-muted ring-1 ring-cream/10">Poster frame at {fmtTime(POSTER_T)}.</div>
            )}
          </div>
          <p className="mt-3 text-sm text-muted">
            Shortcuts: <kbd>Space</kbd> play / pause · <kbd>R</kbd> replay · <kbd>←</kbd> <kbd>→</kbd> seek · <kbd>L</kbd> loop · <kbd>F</kbd> fullscreen
          </p>
        </section>

        <section aria-labelledby="storyboard" className="mt-20">
          <h2 id="storyboard" className="font-display text-3xl font-semibold">
            Storyboard
          </h2>
          <p className="mt-2 text-muted">Live frames from the film. Pick one to jump there.</p>
          <ul className={`mt-6 grid gap-5 ${portrait ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
            {FRAMES.map((f) => (
              <Thumb key={f.t} frame={f} portrait={portrait} onPick={() => pick(f.t)} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="spec" className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <h2 id="spec" className="font-display text-3xl font-semibold">
              Motion spec
            </h2>
            <ol className="mt-6 divide-y divide-line rounded-2xl bg-surface ring-1 ring-line">
              {SCENES.map((s, i) => (
                <li key={s.id} className="flex gap-4 p-4">
                  <button
                    type="button"
                    onClick={() => pick(s.start + 0.01)}
                    className="h-fit shrink-0 rounded-lg bg-cream/10 px-2.5 py-1 font-mono text-xs tabular-nums hover:bg-saffron hover:text-espresso"
                    aria-label={`Jump to scene ${i + 1}, ${s.label}, at ${fmtTime(s.start)}`}
                  >
                    {fmtTime(s.start)}
                  </button>
                  <div>
                    <h3 className="font-semibold">
                      {i + 1}. {s.label} <span className="font-normal text-muted">· {(s.end - s.start).toFixed(1)} s</span>
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.beats}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">Easing</h2>
            <ul className="mt-6 space-y-4">
              {EASE_SPEC.map((e) => (
                <li key={e.name} className="flex items-center gap-4 rounded-2xl bg-surface p-4 ring-1 ring-line">
                  <Curve curve={e.curve} />
                  <div>
                    <h3 className="font-semibold">{e.name}</h3>
                    <p className="font-mono text-xs text-saffron">cubic-bezier({e.curve.join(', ')})</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{e.use}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              One clock drives everything: a single Framer Motion value that every path, letter and panel reads from. That is why the film can be scrubbed frame-accurately and why it renders the same every time.
            </p>
          </div>
        </section>

        <section aria-labelledby="record" className="mt-20 rounded-3xl bg-surface p-6 ring-1 ring-line md:p-10">
          <h2 id="record" className="font-display text-3xl font-semibold">
            Export an MP4
          </h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              ['Pick a format', '16:9 for YouTube and decks, 9:16 for Reels and Stories.'],
              ['Recording mode', 'Goes fullscreen, hides every control and the cursor, holds the first frame for 1.5 s, then plays once.'],
              ['Record the screen', 'OBS (1920×1080 or 1080×1920 canvas, 60 fps), Xbox Game Bar (Win + Alt + R) or macOS (⇧⌘5).'],
              ['Trim & export', 'Cut the 1.5 s lead-in and export H.264 MP4. Press R to retake, Esc to leave.'],
            ].map(([title, body], i) => (
              <li key={title} className="rounded-2xl p-4 ring-1 ring-line">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-saffron font-display font-semibold text-espresso">{i + 1}</span>
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ol>
          <button type="button" onClick={record} className="mt-6 inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-3 font-bold text-espresso hover:bg-cream">
            <span className="h-2.5 w-2.5 rounded-full bg-espresso" aria-hidden />
            Open recording mode ({ratio.replace('x', ':')})
          </button>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-8 text-sm text-muted md:px-6">
          <p>Qahwa &amp; Co. is a fictional brand created for a portfolio case study.</p>
          <p>Motion design &amp; code by El haithem Said Berarma</p>
        </div>
      </footer>
    </>
  )
}
