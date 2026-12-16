import { COLORS } from './tokens'

/**
 * Qahwa & Co. logo system, hand-built as SVG strings so the same markup is used
 * on screen, in downloads, and in QAHWA_BRAND.md.
 *
 * Concept: a Moorish horseshoe arch (the doors of the Kasbah) framing a cup,
 * with a zellige eight-point star as the keystone and two rising lines of steam.
 */

export type LogoVariant = 'primary' | 'badge' | 'icon'

export interface LogoColors {
  ink: string
  accent: string
}

export const DEFAULT_COLORS: LogoColors = { ink: COLORS.espresso, accent: COLORS.clay }
export const REVERSED_COLORS: LogoColors = { ink: COLORS.cream, accent: COLORS.clay }

/** Eight-point (khatam) star as a closed path. */
function starPath(cx: number, cy: number, outer: number, inner: number): string {
  const pts: string[] = []
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = (Math.PI / 8) * i - Math.PI / 2
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
}

/** Icon geometry on a 120 × 120 grid. */
export const ICON_PATHS = {
  arch: 'M34 110V72a30 30 0 1 1 52 0v38',
  saucer: 'M42 106h36',
  cup: 'M46 82h28v6c0 8.3-6.3 14-14 14s-14-5.7-14-14z',
  handle: 'M74 86c8 0 8 11-2 11',
  steamLeft: 'M55 78c-4-4.5 4-8.5 0-14',
  steamRight: 'M65 78c-4-4.5 4-8.5 0-14',
  star: starPath(60, 47, 10, 7.65),
} as const

export const VIEWBOX: Record<LogoVariant, { w: number; h: number }> = {
  primary: { w: 500, h: 140 },
  badge: { w: 240, h: 240 },
  icon: { w: 120, h: 120 },
}

export const FONT_IMPORT_URL =
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,400&family=Manrope:wght@700&family=Reem+Kufi:wght@600&display=swap'

export function iconInner({ ink, accent }: LogoColors): string {
  const p = ICON_PATHS
  return (
    `<g fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="${p.arch}"/><path d="${p.saucer}"/><path d="${p.handle}"/></g>` +
    `<path d="${p.cup}" fill="${ink}"/>` +
    `<g fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round">` +
    `<path d="${p.steamLeft}"/><path d="${p.steamRight}"/></g>` +
    `<path d="${p.star}" fill="${accent}"/>`
  )
}

function primaryInner(c: LogoColors): string {
  return (
    `<g transform="translate(0 10)">${iconInner(c)}</g>` +
    `<text x="138" y="80" font-family="Fraunces, Georgia, serif" font-size="64" font-weight="600" letter-spacing="-1.5" fill="${c.ink}">Qahwa <tspan font-style="italic" font-weight="400" fill="${c.accent}">&amp; Co.</tspan></text>` +
    `<text x="141" y="114" font-family="Manrope, Arial, sans-serif" font-size="12.5" font-weight="700" letter-spacing="3.2" fill="${c.ink}">SPECIALTY COFFEE · ALGIERS</text>` +
    `<text x="490" y="116" text-anchor="end" font-family="'Reem Kufi', Arial, sans-serif" font-size="20" font-weight="600" fill="${c.accent}">قهوة</text>`
  )
}

function badgeInner(c: LogoColors): string {
  return (
    `<circle cx="120" cy="120" r="114" fill="none" stroke="${c.ink}" stroke-width="2.5"/>` +
    `<circle cx="120" cy="120" r="84" fill="none" stroke="${c.ink}" stroke-width="1.25"/>` +
    `<defs><path id="qc-ring" d="M120 120m-99 0a99 99 0 1 1 198 0a99 99 0 1 1-198 0"/></defs>` +
    `<text font-family="Manrope, Arial, sans-serif" font-size="14" font-weight="700" fill="${c.ink}">` +
    `<textPath href="#qc-ring" textLength="616" lengthAdjust="spacing">QAHWA &amp; CO. ✦ SLOW COFFEE ✦ ALGIERS ✦ EST. 2024 ✦ </textPath></text>` +
    `<g transform="translate(72 60) scale(0.8)">${iconInner(c)}</g>` +
    `<text x="120" y="182" text-anchor="middle" font-family="'Reem Kufi', Arial, sans-serif" font-size="17" font-weight="600" fill="${c.accent}">قهوة</text>`
  )
}

export function logoInner(variant: LogoVariant, colors: LogoColors = DEFAULT_COLORS): string {
  if (variant === 'primary') return primaryInner(colors)
  if (variant === 'badge') return badgeInner(colors)
  return iconInner(colors)
}

export function logoSvg(
  variant: LogoVariant,
  colors: LogoColors = DEFAULT_COLORS,
  opts: { fontCss?: string; background?: string } = {},
): string {
  const { w, h } = VIEWBOX[variant]
  const needsFonts = variant !== 'icon'
  const style = needsFonts ? `<style>${opts.fontCss ?? `@import url('${FONT_IMPORT_URL}');`}</style>` : ''
  const bg = opts.background ? `<rect width="${w}" height="${h}" fill="${opts.background}"/>` : ''
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Qahwa &amp; Co.">` +
    `<title>Qahwa &amp; Co.</title>${style}${bg}${logoInner(variant, colors)}</svg>`
  )
}
