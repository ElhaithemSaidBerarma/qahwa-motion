import { COLORS as C } from '../brand/tokens'

export function TaminaGlass({ size = 520 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 400 500" aria-hidden>
      <ellipse cx="200" cy="470" rx="150" ry="18" fill="#000" opacity=".18" />
      <path d="M95 120h210l-22 330a20 20 0 0 1-20 18H137a20 20 0 0 1-20-18z" fill={C.cream} opacity=".3" />
      <path d="M100 250h200l-15 200a20 20 0 0 1-20 18H135a20 20 0 0 1-20-18z" fill={C.cedar} />
      <path d="M104 190h192l-4 60H108z" fill={C.sand} />
      <path d="M97 140h206l-3 50H100z" fill={C.cream} />
      <path d="M92 132c20-26 46-10 64-24 18 18 40-8 60 6 20-14 42 8 60-6 14 14 28 10 32 24z" fill={C.saffron} />
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={110 + ((i * 37) % 180)} cy={112 + ((i * 13) % 22)} r={3 + (i % 3)} fill={i % 2 ? C.cedar : '#B9862F'} />
      ))}
      <path d="M262 132c0 30 8 48 8 66a10 10 0 0 1-20 0c0-18 4-36 4-66z" fill={C.saffron} opacity=".95" />
      <path d="M125 160l12 280" stroke={C.cream} strokeWidth="8" strokeLinecap="round" opacity=".35" />
    </svg>
  )
}

export function Djezva({ size = 520 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" aria-hidden>
      <ellipse cx="190" cy="362" rx="170" ry="16" fill="#000" opacity=".2" />
      <path d="M112 166h130l20 154a32 32 0 0 1-32 36H126a32 32 0 0 1-32-36z" fill={C.saffron} />
      <path d="M104 266h166" stroke={C.cedar} strokeWidth="8" opacity=".35" />
      <path d="M100 292h170" stroke={C.cedar} strokeWidth="4" opacity=".25" />
      <path d="M132 190l-10 132" stroke={C.cream} strokeWidth="10" strokeLinecap="round" opacity=".4" />
      <ellipse cx="176" cy="166" rx="66" ry="11" fill="#4a2616" />
      <path d="M104 166h146" stroke={C.cedar} strokeWidth="12" strokeLinecap="round" />
      <path d="M106 164l-24-18" stroke={C.saffron} strokeWidth="12" strokeLinecap="round" />
      <path d="M246 192L380 136" stroke={C.cedar} strokeWidth="18" strokeLinecap="round" />
      <path d="M246 192l40-17" stroke={C.saffron} strokeWidth="18" strokeLinecap="round" />
      <g transform="rotate(-18 300 340)">
        <rect x="270" y="326" width="110" height="18" rx="9" fill={C.cedar} />
        <path d="M278 335h94" stroke="#4a2616" strokeWidth="3" />
      </g>
    </svg>
  )
}

export function TeaGlass({ size = 520 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" aria-hidden>
      <ellipse cx="200" cy="362" rx="140" ry="16" fill="#000" opacity=".15" />
      <path d="M134 110h132l-16 226a26 26 0 0 1-26 24h-48a26 26 0 0 1-26-24z" fill="#fff" opacity=".45" />
      <path d="M140 160h120l-12 174a22 22 0 0 1-22 20h-52a22 22 0 0 1-22-20z" fill="#B9862F" />
      <path d="M140 160h120l-2 26H142z" fill="#D9A441" opacity=".6" />
      <path d="M138 140h124" stroke={C.saffron} strokeWidth="9" />
      <path d="M150 300l12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14" stroke={C.saffron} strokeWidth="6" fill="none" strokeLinejoin="round" />
      <path d="M160 180l-8 150" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".4" />
      <g fill={C.teal}>
        <ellipse cx="226" cy="92" rx="18" ry="34" transform="rotate(28 226 92)" />
        <ellipse cx="252" cy="104" rx="14" ry="28" transform="rotate(64 252 104)" />
        <ellipse cx="200" cy="96" rx="12" ry="26" transform="rotate(-20 200 96)" />
      </g>
      <path d="M222 120c4-18 10-30 22-40" stroke="#14403E" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g transform="translate(300 300)">
        {Array.from({ length: 5 }, (_, i) => (
          <ellipse key={i} cx="0" cy="-16" rx="10" ry="16" fill="#FBF7F0" transform={`rotate(${i * 72})`} />
        ))}
        <circle r="7" fill={C.saffron} />
      </g>
    </svg>
  )
}
