import type { ReactNode, SVGProps } from 'react'

const ink = '#4a2c2a'
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const fur = { base: '#ffffff', edge: '#e79aaa', ear: '#ffb3c1' }

function Face({ y }: { y: number }) {
  return (
    <g>
      <ellipse cx="45" cy={y + 13} rx="9" ry="6" fill="#ff8fa3" opacity=".65" />
      <ellipse cx="115" cy={y + 13} rx="9" ry="6" fill="#ff8fa3" opacity=".65" />
      <g className="rabbit-eyes">
        <ellipse cx="58" cy={y} rx="5.500" ry="7" fill={ink} />
        <ellipse cx="102" cy={y} rx="5.500" ry="7" fill={ink} />
        <circle cx="60" cy={y - 2.5} r="2" fill="#fff" />
        <circle cx="104" cy={y - 2.5} r="2" fill="#fff" />
      </g>
      <path d={`M75 ${y + 7}c3-2 7-2 10 0 1 3-3 6-5 6s-6-3-5-6z`} fill="#e8506a" />
      <path d={`M80 ${y + 13}v3M80 ${y + 16}c-2 5-9 5-11 1M80 ${y + 16}c2 5 9 5 11 1`} stroke={ink} strokeWidth="2.400" {...line} />
    </g>
  )
}

type RabbitProps = { scarf: string; scarfDark: string; floppy?: boolean; children: ReactNode; className: string }

/** Thỏ ngồi trên tuyết. children là món đồ thỏ đang ôm. */
function Rabbit({ scarf, scarfDark, floppy, children, className }: RabbitProps) {
  const body = { fill: fur.base, stroke: fur.edge, strokeWidth: 3, strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 160 236" aria-hidden className={className}>
      <ellipse cx="80" cy="226" rx="66" ry="8" fill="#e58ea0" opacity=".28" />
      <circle cx="126" cy="196" r="14" {...body} />

      <g className="rabbit-ear">
        <path d="M46 88C28 62 24 14 42 7c19-6 31 40 30 76z" {...body} />
        <path d="M50 78C39 56 36 26 44 20c9-4 17 28 18 56z" fill={fur.ear} />
      </g>
      {floppy ? (
        <g>
          <path d="M90 82c-2-36 8-68 26-70 24-2 38 26 32 52-2 9-14 9-16 0-2-10-6-18-12-18-6 2-6 22-9 40z" {...body} />
          <path d="M98 76c-1-28 6-50 18-52 10-1 18 5 22 15-6-6-14-9-21-5-8 5-8 24-10 42z" fill={fur.ear} />
        </g>
      ) : (
        <g>
          <path d="M114 88c18-26 22-74 4-81-19-6-31 40-30 76z" {...body} />
          <path d="M110 78c11-22 14-52 6-58-9-4-17 28-18 56z" fill={fur.ear} />
        </g>
      )}

      <path d="M80 140c30 0 46 24 46 50 0 24-18 36-46 36s-46-12-46-36c0-26 16-50 46-50z" {...body} />
      <path d="M80 70c34 0 55 18 55 44 0 25-23 40-55 40s-55-15-55-40c0-26 21-44 55-44z" {...body} />
      <Face y={110} />

      <path d="M37 143c26 14 60 14 86 0 8 4 9 15 2 20-28 13-62 13-90 0-7-5-6-16 2-20z" fill={scarf} />
      <path d="M46 151l-3 14M62 156l-2 14M98 156l2 14M114 151l3 14" stroke="#fff" strokeWidth="4" opacity=".85" {...line} />
      <path d="M100 164l22-6 8 36-21 6z" fill={scarfDark} />
      <path d="M107 188l19-5" stroke="#fff" strokeWidth="4" opacity=".85" {...line} />

      {children}
      <ellipse cx="53" cy="223" rx="21" ry="10" {...body} />
      <ellipse cx="107" cy="223" rx="21" ry="10" {...body} />
      <path d="M46 221v5M54 220v6M100 220v6M108 221v5" stroke={fur.edge} strokeWidth="2.500" {...line} />
    </svg>
  )
}

/** Thỏ trắng ôm hộp quà */
export const GiftRabbit = ({ className = '' }) => (
  <Rabbit scarf="#1f7a55" scarfDark="#165c40" className={className}>
    <path d="M50 176h54v40H50z" fill="#ffc94d" />
    <path d="M46 170h62v12H46z" fill="#ffd978" />
    <path d="M72 170h10v46H72z" fill="#d42c47" />
    <path d="M77 171c-6-14-24-16-24-7 0 7 14 9 24 7zM77 171c6-14 24-16 24-7 0 7-14 9-24 7z" fill="#d42c47" />
    <path d="M39 186c4-8 16-6 17 2 0 8-12 11-17 6zM121 186c-4-8-16-6-17 2 0 8 12 11 17 6z" fill="#fff" stroke="#e79aaa" strokeWidth="3" />
  </Rabbit>
)

/** Thỏ trắng một tai cụp, ôm củ cà rốt */
export const CarrotRabbit = ({ className = '' }) => (
  <Rabbit scarf="#d42c47" scarfDark="#a91f37" floppy className={className}>
    <path d="M93 168c-2-10 4-18 10-20-1 6 0 9 2 12 3-6 9-9 15-8-3 5-5 8-6 12 5-2 10-1 14 2-6 5-14 9-22 11z" fill="#2f9468" />
    <path d="M90 166c10-3 22 7 19 18-7 14-37 34-56 38-4 1-6-2-4-6 6-17 27-44 41-50z" fill="#ff8b3d" />
    <path d="M86 178l9 8M73 193l8 7M94 171l5 4" stroke="#dc6419" strokeWidth="3" {...line} />
    <path d="M42 190c2-9 15-9 18-1 1 8-10 13-17 8zM119 182c-5-8-17-4-16 4 1 8 13 10 18 4z" fill="#fff" stroke="#e79aaa" strokeWidth="3" />
  </Rabbit>
)

/** Thỏ con ló đầu sau cuốn sách. Hai bàn chân nằm ở PeekPaws, phía trước bìa. */
export const PeekRabbit = (p: SVGProps<SVGSVGElement>) => {
  const body = { fill: fur.base, stroke: fur.edge, strokeWidth: 3 }
  return (
    <svg viewBox="0 0 160 170" aria-hidden {...p}>
      <g className="rabbit-ear">
        <path d="M46 88C28 62 24 14 42 7c19-6 31 40 30 76z" {...body} />
        <path d="M50 78C39 56 36 26 44 20c9-4 17 28 18 56z" fill={fur.ear} />
      </g>
      <path d="M114 88c18-26 22-74 4-81-19-6-31 40-30 76z" {...body} />
      <path d="M110 78c11-22 14-52 6-58-9-4-17 28-18 56z" fill={fur.ear} />
      <path d="M80 70c34 0 55 18 55 44v56H25v-56c0-26 21-44 55-44z" {...body} />
      <Face y={106} />
      {/* nhành ô rô cài tai */}
      <path d="M104 78c-3-14-16-12-22-20-3 7-10 7-10 14 6 1 6 7 12 8s13 2 20-2z" fill="#1f7a55" />
      <path d="M108 78c2-15 14-13 18-22 4 6 12 6 13 12-5 3-4 9-10 11s-14 2-21-1z" fill="#2f9468" />
      <circle cx="101" cy="81" r="6" fill="#d42c47" /><circle cx="112" cy="81" r="6" fill="#e8506a" /><circle cx="107" cy="72" r="6" fill="#d42c47" />
    </svg>
  )
}

export const PeekPaws = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 160 34" aria-hidden {...p}>
    <g fill="#fff" stroke="#e79aaa" strokeWidth="3" strokeLinecap="round">
      <path d="M20 4h28c5 0 7 24-14 24S15 4 20 4zM112 4h28c5 0 7 24-14 24s-19-24-14-24z" />
      <path d="M30 19v7M38 19v7M122 19v7M130 19v7" strokeWidth="2.500" />
    </g>
  </svg>
)
