import type { CSSProperties } from 'react'
import { VIEWBOX, logoInner, DEFAULT_COLORS, type LogoColors, type LogoVariant } from './logoSvg'

/** Qahwa & Co. logo, rendered from the shared brand SVG builder. */
export function Logo({
  variant = 'icon',
  colors = DEFAULT_COLORS,
  className,
  label = '',
  style,
}: {
  variant?: LogoVariant
  colors?: LogoColors
  className?: string
  label?: string
  style?: CSSProperties
}) {
  const { w, h } = VIEWBOX[variant]
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      style={style}
      role={label ? 'img' : undefined}
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      dangerouslySetInnerHTML={{ __html: logoInner(variant, colors) }}
    />
  )
}
