import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { m, useTransform, type MotionValue } from 'framer-motion'
import { ICON_PATHS as P } from '../brand/logoSvg'
import { ZelligePattern } from '../brand/Pattern'
import { COLORS as C } from '../brand/tokens'
import { Djezva, TaminaGlass, TeaGlass } from './art'
import { DURATION, EASE, useSpan, useWindow, type Scene } from './timeline'

type T = MotionValue<number>

const display: CSSProperties = { fontFamily: 'Fraunces, Georgia, serif', fontWeight: 600, letterSpacing: '-0.03em' }
const sans: CSSProperties = { fontFamily: 'Manrope, Arial, sans-serif' }
const arabic: CSSProperties = { fontFamily: '"Reem Kufi", Arial, sans-serif' }
const caps: CSSProperties = { ...sans, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase' }
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

/** Masked line that rises into place, and optionally rises out again. */
function Rise({ t, a, d = 0.8, exit, children, style }: { t: T; a: number; d?: number; exit?: number; children: ReactNode; style?: CSSProperties }) {
  const input = exit ? [a, a + d, exit, exit + 0.6] : [a, a + d]
  const output = exit ? ['110%', '0%', '0%', '-110%'] : ['110%', '0%']
  const y = useTransform(t, input, output, { ease: EASE.out })
  return (
    <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em', marginBottom: '-0.08em', ...style }}>
      <m.span style={{ display: 'block', y }}>{children}</m.span>
    </span>
  )
}

/** Fades and lifts in, with an optional fade-out. */
function Fade({ t, a, d = 0.7, exit, dist = 28, children, style }: { t: T; a: number; d?: number; exit?: number; dist?: number; children: ReactNode; style?: CSSProperties }) {
  const input = exit ? [a, a + d, exit, exit + 0.5] : [a, a + d]
  const opacity = useTransform(t, input, exit ? [0, 1, 1, 0] : [0, 1])
  const y = useTransform(t, input, exit ? [dist, 0, 0, -dist] : [dist, 0], { ease: EASE.out })
  return <m.div style={{ opacity, y, ...style }}>{children}</m.div>
}

/** One-shot draw of a path (stroke), hidden until it starts so round caps don't show as dots. */
function useDraw(t: T, a: number, b: number) {
  // Manual dash (pathLength=1, dash 1 + gap 2) so no stray round caps appear mid-draw.
  const len = useSpan(t, a, b, [0, 1], EASE.inOut)
  const strokeDashoffset = useTransform(len, (v) => 1 - v)
  const opacity = useTransform(len, (v) => (v > 0.002 ? 1 : 0))
  return { strokeDashoffset, opacity }
}

/** Steam that draws upward, then keeps flowing up the path forever (pathOffset loop). */
function useSteam(t: T, a: number, b: number, lag = 0) {
  const pathLength = useTransform(t, (v) => (v < b ? clamp01((v - a) / (b - a)) * 0.6 : 0.6))
  const pathOffset = useTransform(t, (v) => (v < b + lag ? 0 : ((v - b - lag) * 0.45) % 1.6))
  const opacity = useTransform(t, (v) => (v > a ? 1 : 0))
  return { pathLength, pathOffset, opacity }
}

/** The Qahwa icon, drawn stroke by stroke. `speed` scales every beat (1 = 3.2 s). */
function DrawIcon({ t, start, speed = 1, size, ink = C.espresso, accent = C.clay }: { t: T; start: number; speed?: number; size: number; ink?: string; accent?: string }) {
  const at = (x: number) => start + x * speed
  const arch = useDraw(t, at(0), at(1.6))
  const saucer = useDraw(t, at(1.0), at(1.5))
  const cup = useDraw(t, at(1.2), at(1.9))
  const handle = useDraw(t, at(1.6), at(2.0))
  const fill = useSpan(t, at(1.8), at(2.3))
  const star = useSpan(t, at(2.1), at(2.7), [0, 1], EASE.back)
  const starRotate = useSpan(t, at(2.1), at(2.9), [-120, 0])
  const steamL = useSteam(t, at(2.5), at(3.2))
  const steamR = useSteam(t, at(2.6), at(3.3), 0.5)
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden style={{ overflow: 'visible' }}>
      <g fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <m.path d={P.arch} pathLength={1} strokeDasharray="1 2" style={arch} />
        <m.path d={P.saucer} pathLength={1} strokeDasharray="1 2" style={saucer} />
        <m.path d={P.cup} pathLength={1} strokeDasharray="1 2" style={cup} />
        <m.path d={P.handle} pathLength={1} strokeDasharray="1 2" style={handle} />
      </g>
      <m.path d={P.cup} fill={ink} style={{ opacity: fill }} />
      <g fill="none" stroke={accent} strokeWidth={4} strokeLinecap="round">
        <m.path d={P.steamLeft} style={steamL} />
        <m.path d={P.steamRight} style={steamR} />
      </g>
      <m.path d={P.star} fill={accent} style={{ scale: star, rotate: starRotate }} />
    </svg>
  )
}

function Wordmark({ t, start, size, ink = C.espresso, accent = C.clay }: { t: T; start: number; size: number; ink?: string; accent?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: size * 0.22, color: ink, ...display, fontSize: size, lineHeight: 1, letterSpacing: '-0.02em' }}>
      <span style={{ display: 'flex' }}>
        {'Qahwa'.split('').map((ch, i) => (
          <Rise key={i} t={t} a={start + i * 0.07} d={0.7}>
            {ch}
          </Rise>
        ))}
      </span>
      <Rise t={t} a={start + 0.45} d={0.8} style={{ fontStyle: 'italic', fontWeight: 400, color: accent }}>
        &amp; Co.
      </Rise>
    </div>
  )
}

/** Diagonal rain that falls continuously and loops seamlessly. */
function Rain({ t, W, H, count = 110, color = C.cream, opacity = 0.16 }: { t: T; W: number; H: number; count?: number; color?: string; opacity?: number }) {
  const lines = useMemo(() => {
    let s = 17
    const rnd = () => ((s = (s * 9301 + 49297) % 233280), s / 233280)
    return Array.from({ length: count }, () => ({ x: rnd() * (W + 300), y: rnd() * H, len: 50 + rnd() * 110, o: 0.35 + rnd() * 0.65 }))
  }, [W, H, count])
  const y = useTransform(t, (v) => (v * 520) % H)
  const group = (dy: number) => (
    <g transform={`translate(0 ${dy})`}>
      {lines.map((l, i) => (
        <line key={i} x1={l.x} y1={l.y} x2={l.x - l.len * 0.3} y2={l.y + l.len} opacity={l.o} />
      ))}
    </g>
  )
  return (
    <m.svg width={W} height={H * 2} style={{ position: 'absolute', left: 0, top: -H, y }} aria-hidden>
      <g stroke={color} strokeWidth={2.4} strokeLinecap="round" opacity={opacity}>
        {group(0)}
        {group(H)}
      </g>
    </m.svg>
  )
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

interface SceneProps {
  t: T
  p: boolean
  W: number
  H: number
}

function Reveal({ t, p }: SceneProps) {
  const visibility = useWindow(t, 0, 6)
  const scale = useSpan(t, 4.7, 5.3, [1, 0.96], EASE.inOut)
  const fadeOut = useSpan(t, 4.75, 5.2, [1, 0], EASE.inOut)
  return (
    <m.div style={{ position: 'absolute', inset: 0, zIndex: 1, background: C.cream, visibility }}>
      <m.div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34, scale, opacity: fadeOut }}>
        <DrawIcon t={t} start={0.3} size={p ? 520 : 360} />
        <Wordmark t={t} start={3.0} size={p ? 168 : 136} />
        <Fade t={t} a={3.9}>
          <p style={{ ...caps, fontSize: p ? 30 : 26, color: C.cedar, textAlign: 'center' }}>Specialty coffee · Alger · est. 2024</p>
        </Fade>
        <Fade t={t} a={4.2}>
          <p style={{ ...arabic, fontSize: p ? 64 : 56, color: C.espresso, lineHeight: 1 }} dir="rtl" lang="ar">
            قهوة
          </p>
        </Fade>
      </m.div>
    </m.div>
  )
}

function Slow({ t, p, W, H }: SceneProps) {
  const visibility = useWindow(t, 5.0, 10.8)
  const cy = p ? '40%' : '36%'
  const clipPath = useTransform(t, (v) => `circle(${EASE.inOut(clamp01((v - 5.05) / 0.85)) * 125}% at 50% ${cy})`)
  const steamA = useSteam(t, 5.9, 7.6)
  const steamB = useSteam(t, 6.1, 7.9, 0.7)
  const big = p ? 168 : 190
  return (
    <m.div style={{ position: 'absolute', inset: 0, zIndex: 2, background: C.espresso, color: C.cream, clipPath, visibility }}>
      <Rain t={t} W={W} H={H} />
      <svg
        width={p ? 440 : 520}
        height={p ? 880 : 1040}
        viewBox="0 0 400 800"
        style={{ position: 'absolute', left: p ? 320 : 1260, top: p ? 1060 : 60 }}
        aria-hidden
      >
        <g fill="none" stroke={C.clay} strokeWidth={14} strokeLinecap="round">
          <m.path d="M140 790c-90-110 90-200 0-320s80-210 10-330" style={steamA} />
          <m.path d="M260 790c-90-110 90-200 0-320s80-210 10-330" style={steamB} opacity={0.6} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: p ? 96 : 160, right: p ? 96 : 760, top: p ? 300 : 0, bottom: p ? 'auto' : 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Fade t={t} a={5.7} exit={9.3}>
          <p style={{ ...caps, fontSize: 26, color: C.saffron }}>L’hiver, lentement</p>
        </Fade>
        <div style={{ ...display, fontSize: big, lineHeight: 0.95, marginTop: 30 }}>
          <Rise t={t} a={6.0} exit={9.3}>
            Café lent.
          </Rise>
          <Rise t={t} a={6.45} exit={9.38} style={{ fontStyle: 'italic', fontWeight: 400, color: C.clay }}>
            Âme d’Alger.
          </Rise>
        </div>
        <Fade t={t} a={7.3} exit={9.2} style={{ marginTop: 44 }}>
          <p style={{ ...sans, fontSize: p ? 44 : 40, color: 'rgba(245,237,224,.85)' }}>Slow coffee, Algiers soul.</p>
        </Fade>
        <Fade t={t} a={7.7} exit={9.25} style={{ marginTop: 18 }}>
          <p style={{ ...arabic, fontSize: p ? 52 : 46, textAlign: 'left' }} dir="rtl" lang="ar">
            قهوة على مهل، بروح الجزائر.
          </p>
        </Fade>
      </div>
    </m.div>
  )
}

const PANELS = [
  { label: '01', line1: 'Tamina', line2: 'latte', desc: 'Semoule torréfiée, miel, espresso.', price: '520 DA', bg: C.teal, ink: C.cream, accent: C.saffron, Art: TaminaGlass },
  { label: '02', line1: 'Djezva', line2: 'à la cannelle', desc: 'Cuite lentement, servie brûlante.', price: '380 DA', bg: C.clay, ink: C.espresso, accent: C.cream, Art: Djezva },
  { label: '03', line1: 'Thé menthe', line2: '& fleur d’oranger', desc: 'À la théière, comme à la maison.', price: '250 DA', bg: C.espresso, ink: C.cream, accent: C.saffron, Art: TeaGlass },
]

function Panel({ t, p, i }: { t: T; p: boolean; i: number }) {
  const d = PANELS[i]
  const a = 9.85 + i * 1.75
  const slide = useTransform(t, [a, a + 0.7], ['100%', '0%'], { ease: EASE.inOut })
  const artIn = useSpan(t, a + 0.15, a + 1.0, [320, 0])
  const float = useTransform(t, (v) => Math.sin(v * 1.7 + i) * 12)
  const artY = useTransform([artIn, float], ([x, f]: number[]) => (p ? x : 0) + f)
  const artX = useTransform(artIn, (x) => (p ? 0 : x))
  const Art = d.Art
  return (
    <m.div style={{ position: 'absolute', inset: 0, background: d.bg, color: d.ink, x: p ? 0 : slide, y: p ? slide : 0, zIndex: i }}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <ZelligePattern stroke={d.accent} opacity={0.13} size={96} />
      </div>
      <m.div
        style={{
          position: 'absolute',
          x: artX,
          y: artY,
          ...(p ? { left: 0, right: 0, top: 180, display: 'flex', justifyContent: 'center' } : { right: 150, top: 0, bottom: 0, display: 'flex', alignItems: 'center' }),
        }}
      >
        <Art size={p ? 620 : 600} />
      </m.div>
      <div style={{ position: 'absolute', ...(p ? { left: 96, right: 96, bottom: 200 } : { left: 160, top: 0, bottom: 0, width: 900, display: 'flex', flexDirection: 'column', justifyContent: 'center' }) }}>
        <Fade t={t} a={a + 0.35}>
          <p style={{ ...caps, fontSize: 26, color: d.accent }}>Le menu d’hiver · {d.label} / 03</p>
        </Fade>
        <div style={{ ...display, lineHeight: 0.95, marginTop: 28 }}>
          <Rise t={t} a={a + 0.45} style={{ fontSize: p ? 140 : 150 }}>
            {d.line1}
          </Rise>
          <Rise t={t} a={a + 0.6} style={{ fontSize: p ? 96 : 112, fontStyle: 'italic', fontWeight: 400, color: d.accent }}>
            {d.line2}
          </Rise>
        </div>
        <Fade t={t} a={a + 0.8} style={{ marginTop: 36, display: 'flex', alignItems: 'baseline', gap: 36, flexWrap: 'wrap' }}>
          <p style={{ ...sans, fontSize: p ? 40 : 38, opacity: 0.9 }}>{d.desc}</p>
          <p style={{ ...display, fontSize: p ? 72 : 64 }}>{d.price}</p>
        </Fade>
      </div>
    </m.div>
  )
}

function Menu({ t, p }: SceneProps) {
  const visibility = useWindow(t, 9.8, 16.3)
  return (
    <m.div style={{ position: 'absolute', inset: 0, zIndex: 3, visibility }}>
      {PANELS.map((_, i) => (
        <Panel key={i} t={t} p={p} i={i} />
      ))}
    </m.div>
  )
}

const ARCH_FILL = 'M34 120V72a30 30 0 1 1 52 0v48z'

function Cta({ t, p }: SceneProps) {
  const visibility = useWindow(t, 15.15, DURATION + 1)
  const archScale = useSpan(t, 15.2, 16.2, [0, 26], EASE.inOut)
  const bloom = useTransform(t, (v) => {
    const r = EASE.out(clamp01((v - 15.9) / 1.4)) * 90
    return `radial-gradient(circle at 50% 46%, #000 ${r}%, transparent ${r + 14}%)`
  })
  const pulse = useTransform(t, (v) => (v < 19 ? 1 : 1 + Math.sin((v - 19) * 3.2) * 0.025))
  return (
    <m.div style={{ position: 'absolute', inset: 0, zIndex: 4, visibility }}>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
        <m.svg width={300} height={300} viewBox="0 0 120 120" style={{ scale: archScale }} aria-hidden>
          <path d={ARCH_FILL} fill={C.cream} />
        </m.svg>
      </div>
      <m.div style={{ position: 'absolute', inset: 0, maskImage: bloom, WebkitMaskImage: bloom }}>
        <ZelligePattern stroke={C.cedar} opacity={0.12} size={110} />
      </m.div>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: p ? 34 : 18, color: C.espresso, textAlign: 'center' }}>
        <DrawIcon t={t} start={15.7} speed={0.55} size={p ? 380 : 250} />
        <Wordmark t={t} start={16.6} size={p ? 156 : 118} />
        <Fade t={t} a={17.2}>
          <p style={{ ...display, fontStyle: 'italic', fontWeight: 400, fontSize: p ? 72 : 56, color: C.cedar, letterSpacing: '-0.01em' }}>Café lent, âme d’Alger.</p>
        </Fade>
        <Fade t={t} a={17.7} style={{ marginTop: p ? 20 : 8 }}>
          <p style={{ ...sans, fontWeight: 600, fontSize: p ? 46 : 36 }}>14 rue Didouche Mourad · Alger Centre</p>
          <p style={{ ...sans, fontSize: p ? 38 : 30, color: '#6B574B', marginTop: 6 }}>Sam–jeu 7h30–22h · ven dès 14h</p>
        </Fade>
        <Fade t={t} a={18.3} style={{ marginTop: p ? 30 : 14 }}>
          <m.p style={{ ...sans, fontWeight: 700, fontSize: p ? 54 : 40, background: C.clay, color: C.espresso, borderRadius: 999, padding: p ? '28px 66px' : '20px 50px', scale: pulse }}>
            Saha ! On vous attend.
          </m.p>
        </Fade>
        <Fade t={t} a={18.7} style={{ marginTop: p ? 24 : 10 }}>
          <p style={{ ...caps, fontSize: p ? 30 : 24, color: C.cedar }}>@qahwa.andco · qahwaandco.dz</p>
        </Fade>
      </div>
    </m.div>
  )
}

/* ------------------------------------------------------------------ */

export const STAGE = { landscape: { w: 1920, h: 1080 }, portrait: { w: 1080, h: 1920 } }

/** The whole film at native resolution. Everything is a pure function of `t` (seconds). */
export function Film({ t, portrait, only }: { t: T; portrait: boolean; only?: Scene['id'] }) {
  const { w: W, h: H } = portrait ? STAGE.portrait : STAGE.landscape
  const props = { t, p: portrait, W, H }
  const show = (id: Scene['id']) => !only || only === id
  return (
    <div style={{ width: W, height: H, position: 'relative', overflow: 'hidden', background: C.cream, ...sans }}>
      {show('reveal') && <Reveal {...props} />}
      {show('slow') && <Slow {...props} />}
      {show('menu') && <Menu {...props} />}
      {show('cta') && <Cta {...props} />}
    </div>
  )
}
