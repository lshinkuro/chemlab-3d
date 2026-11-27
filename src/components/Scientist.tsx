import type { Look } from '../data/scientists'

const INK = '#1d1b4b'

// Parametric cartoon scientist: one drawing, many characters.
export default function Scientist({ look, size = 160, title }: { look: Look; size?: number; title?: string }) {
  const { hair, hairColor: hc, skin, beard, mustache, glasses, shirt, coat = '#ffffff' } = look
  const s = { stroke: INK, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  return (
    <svg viewBox="0 0 200 240" width={size} height={size * 1.2} role="img" aria-label={title} className="scientist">
      {title && <title>{title}</title>}
      {/* body: lab coat + shirt + tie */}
      <path d="M30 240 C34 190 58 168 100 168 C142 168 166 190 170 240 Z" fill={coat} {...s} />
      <path d="M78 170 L100 214 L122 170 Z" fill={shirt} {...s} />
      <path d="M95 182 L105 182 L108 206 L100 214 L92 206 Z" fill="#ff5fa2" {...s} />
      <path d="M78 170 L92 200 L70 196 Z M122 170 L108 200 L130 196 Z" fill={coat} {...s} />
      <rect x="132" y="206" width="20" height="16" rx="3" fill={coat} {...s} />
      <path d="M138 206 v-10 M146 206 v-6" {...s} stroke="#19d3a2" />
      <rect x="88" y="148" width="24" height="24" rx="8" fill={skin} {...s} />

      {/* hair behind head */}
      {hair === 'long' && <path d="M48 70 C40 130 52 160 70 164 L130 164 C148 160 160 130 152 70 Z" fill={hc} {...s} />}
      {hair === 'bun' && <circle cx="100" cy="32" r="20" fill={hc} {...s} />}
      {hair === 'wild' && (
        <g fill={hc} {...s}>
          <circle cx="50" cy="70" r="22" /><circle cx="150" cy="70" r="22" />
          <circle cx="44" cy="100" r="18" /><circle cx="156" cy="100" r="18" />
          <circle cx="66" cy="44" r="22" /><circle cx="134" cy="44" r="22" /><circle cx="100" cy="34" r="24" />
        </g>
      )}

      {/* head + ears */}
      <circle cx="54" cy="100" r="11" fill={skin} {...s} />
      <circle cx="146" cy="100" r="11" fill={skin} {...s} />
      <ellipse cx="100" cy="96" rx="46" ry="54" fill={skin} {...s} />

      {/* hair on top */}
      {hair === 'neat' && <path d="M54 88 C52 50 76 40 100 40 C130 40 150 54 146 88 C132 70 110 62 80 70 C70 74 60 80 54 88 Z" fill={hc} {...s} />}
      {hair === 'curly' && (
        <g fill={hc} {...s}>
          <circle cx="66" cy="62" r="14" /><circle cx="86" cy="50" r="14" /><circle cx="110" cy="48" r="14" />
          <circle cx="132" cy="58" r="14" /><circle cx="142" cy="78" r="11" /><circle cx="58" cy="80" r="11" />
        </g>
      )}
      {hair === 'bald' && (
        <g fill={hc} {...s}>
          <path d="M52 92 C52 74 58 66 64 64 C62 76 62 86 62 96 Z" />
          <path d="M148 92 C148 74 142 66 136 64 C138 76 138 86 138 96 Z" />
        </g>
      )}
      {(hair === 'long' || hair === 'bun') && <path d="M56 86 C58 54 80 42 100 42 C122 42 142 54 144 86 C128 66 112 60 100 62 C86 60 70 66 56 86 Z" fill={hc} {...s} />}
      {hair === 'wild' && <path d="M60 78 C70 56 88 52 100 60 C112 52 132 56 140 78 C124 68 112 70 100 74 C88 70 76 68 60 78 Z" fill={hc} {...s} />}

      {/* face */}
      <path d="M70 84 q10 -8 20 0 M110 84 q10 -8 20 0" fill="none" {...s} stroke={hc === '#f4f4f7' ? '#8a8fa3' : hc} strokeWidth={5} />
      <g className="eyes">
        <circle cx="80" cy="100" r="6" fill={INK} />
        <circle cx="120" cy="100" r="6" fill={INK} />
        <circle cx="82" cy="98" r="2" fill="#fff" />
        <circle cx="122" cy="98" r="2" fill="#fff" />
      </g>
      {glasses && (
        <g fill="rgba(255,255,255,0.25)" {...s} strokeWidth={3.5}>
          <circle cx="80" cy="100" r="15" /><circle cx="120" cy="100" r="15" />
          <path d="M95 100 h10" fill="none" />
        </g>
      )}
      <ellipse cx="74" cy="122" rx="8" ry="5" fill="#ff8fb3" opacity="0.6" />
      <ellipse cx="126" cy="122" rx="8" ry="5" fill="#ff8fb3" opacity="0.6" />
      <path d="M100 104 q-8 14 2 16" fill="none" {...s} strokeWidth={3.5} />
      {beard === 'full' && <path d="M56 108 C58 150 80 160 100 160 C120 160 142 150 144 108 C134 130 120 136 100 136 C80 136 66 130 56 108 Z" fill={hc} {...s} />}
      {beard === 'long' && <path d="M56 108 C56 170 84 196 100 200 C116 196 144 170 144 108 C134 130 120 136 100 136 C80 136 66 130 56 108 Z" fill={hc} {...s} />}
      <path d="M86 132 q14 12 28 0" fill="none" {...s} />
      {mustache && <path d="M78 128 C86 118 96 120 100 126 C104 120 114 118 122 128 C114 132 106 130 100 128 C94 130 86 132 78 128 Z" fill={hc} {...s} strokeWidth={3} />}
    </svg>
  )
}
