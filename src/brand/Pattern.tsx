import { useId } from 'react'

/** Zellige-inspired repeat: eight-point stars linked by diamonds on a 48px tile. */
export function ZelligePattern({
  stroke,
  fill = 'none',
  opacity = 1,
  size = 48,
  className,
}: {
  stroke: string
  fill?: string
  opacity?: number
  size?: number
  className?: string
}) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id={`z${id}`} width={size} height={size} patternUnits="userSpaceOnUse" viewBox="0 0 48 48">
          <g fill={fill} stroke={stroke} strokeWidth={1.2} opacity={opacity} strokeLinejoin="round">
            <path d="M24 10l4.1 9.9L38 24l-9.9 4.1L24 38l-4.1-9.9L10 24l9.9-4.1z" />
            <path d="M14.1 14.1h19.8v19.8H14.1z" transform="rotate(0 24 24)" />
            <path d="M0 0l4 4M48 0l-4 4M0 48l4-4M48 48l-4-4" />
            <path d="M24 0v4M24 44v4M0 24h4M44 24h4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#z${id})`} />
    </svg>
  )
}
