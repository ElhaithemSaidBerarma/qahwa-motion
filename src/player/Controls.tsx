import { useRef } from 'react'
import { useMotionValueEvent } from 'framer-motion'
import { DURATION, SCENES, fmtTime } from '../film/timeline'
import type { Player } from './usePlayer'

export type Ratio = '16x9' | '9x16'

const Icon = {
  play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
      <rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    </>
  ),
  replay: <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />,
  loop: <path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4" />,
  full: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  exitFull: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />,
  rec: <circle cx="12" cy="12" r="6" fill="currentColor" stroke="none" />,
}

function Btn({ label, onClick, children, pressed, className = '' }: { label: string; onClick: () => void; children: React.ReactNode; pressed?: boolean; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-cream/10 aria-pressed:bg-cream/15 aria-pressed:text-saffron ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {children}
      </svg>
    </button>
  )
}

export function Controls({
  player,
  ratio,
  setRatio,
  fullscreen,
  onFullscreen,
  onRecord,
}: {
  player: Player
  ratio: Ratio
  setRatio: (r: Ratio) => void
  fullscreen: boolean
  onFullscreen: () => void
  onRecord: () => void
}) {
  const range = useRef<HTMLInputElement>(null)
  const time = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  // Update the scrubber and time readout straight from the clock: no React renders per frame.
  useMotionValueEvent(player.t, 'change', (v) => {
    if (range.current && document.activeElement !== range.current) range.current.value = String(v)
    if (range.current) range.current.setAttribute('aria-valuetext', fmtTime(v))
    if (time.current) time.current.textContent = fmtTime(v)
    if (bar.current) bar.current.style.width = `${(v / DURATION) * 100}%`
  })

  return (
    <div className="rounded-b-2xl bg-[#21160F] px-3 pt-3 pb-2 text-cream ring-1 ring-cream/10 sm:px-4">
      <div className="relative h-6">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-cream/15">
          <div ref={bar} className="h-full bg-clay" style={{ width: 0 }} />
        </div>
        {SCENES.slice(1).map((s) => (
          <span key={s.id} aria-hidden className="pointer-events-none absolute top-1/2 h-3 w-0.5 -translate-y-1/2 rounded bg-cream/50" style={{ left: `${(s.start / DURATION) * 100}%` }} />
        ))}
        <input
          ref={range}
          type="range"
          min={0}
          max={DURATION}
          step={0.05}
          defaultValue={0}
          aria-label="Timeline"
          onInput={(e) => player.seek(Number((e.target as HTMLInputElement).value))}
          className="scrubber absolute inset-0 w-full"
        />
      </div>
      <div className="mt-1 flex items-center gap-1">
        <Btn label={player.playing ? 'Pause (Space)' : 'Play (Space)'} onClick={player.toggle}>
          {player.playing ? Icon.pause : Icon.play}
        </Btn>
        <Btn label="Replay (R)" onClick={player.replay}>
          {Icon.replay}
        </Btn>
        <Btn label="Loop (L)" onClick={() => player.setLoop(!player.loop)} pressed={player.loop}>
          {Icon.loop}
        </Btn>
        <p className="ms-1 font-mono text-xs whitespace-nowrap text-cream/80 tabular-nums sm:text-sm">
          <span ref={time}>0:00.0</span>
          <span className="hidden sm:inline"> / {fmtTime(DURATION)}</span>
        </p>
        <div className="ms-auto flex items-center gap-1">
          <div role="radiogroup" aria-label="Aspect ratio" className="flex rounded-full bg-cream/10 p-0.5 text-xs font-bold">
            {(['16x9', '9x16'] as Ratio[]).map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={ratio === r}
                onClick={() => setRatio(r)}
                className={`rounded-full px-2.5 py-1.5 transition-colors ${ratio === r ? 'bg-cream text-espresso' : 'text-cream/80 hover:text-cream'}`}
              >
                {r.replace('x', ':')}
              </button>
            ))}
          </div>
          <Btn label={fullscreen ? 'Exit fullscreen (F)' : 'Fullscreen (F)'} onClick={onFullscreen}>
            {fullscreen ? Icon.exitFull : Icon.full}
          </Btn>
          <button
            type="button"
            onClick={onRecord}
            className="ms-1 hidden items-center gap-2 rounded-full bg-saffron px-3.5 py-2 text-xs font-bold text-espresso hover:bg-cream sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-3 w-3" aria-hidden>
              {Icon.rec}
            </svg>
            Recording mode
          </button>
        </div>
      </div>
    </div>
  )
}
