/* Dải len đan kiểu áo len Giáng Sinh. Mỗi ký tự là một mũi đan:
   r đỏ, g xanh, p hồng, y vàng, dấu chấm là len nền. */
const rabbit = ['.rr...rr.', '.rr...rr.', '.rr...rr.', '.rr...rr.', '.rrrrrrr.', 'rrrrrrrrr', 'rr.rrr.rr', 'rrrrrrrrr', 'rrrr.rrrr', '.rrrrrrr.']
const tree = ['....y....', '....g....', '...ggg...', '..ggggg..', '...ggg...', '..ggggg..', '.ggggggg.', '..ggggg..', 'ggggggggg', '....r....']
const heart = ['.......', '.......', '.pp.pp.', 'ppppppp', 'ppppppp', 'ppppppp', '.ppppp.', '..ppp..', '...p...', '.......']

const motifs = rabbit.map((_, i) => [rabbit[i], heart[i], tree[i], heart[i]].join('..') + '..')
const width = motifs[0].length
const repeat = (s: string) => s.repeat(width).slice(0, width)

const rows = [
  repeat('g'), repeat('rr..'), repeat('.'),
  ...motifs,
  repeat('.'), repeat('rr..'), repeat('g'),
]
const colors: Record<string, string> = { '.': '#fff3e2', r: '#d42c47', g: '#1f7a55', p: '#ff7d95', y: '#f5b52e' }

/** Gộp mọi mũi đan cùng màu thành một path hình chữ V */
const stitches = Object.entries(colors).map(([key, fill]) => ({
  fill,
  d: rows
    .flatMap((row, y) => [...row].map((c, x) => (c === key ? `M${x + 0.04} ${y}l.46.36.46-.36v.72l-.46.4-.46-.4z` : '')))
    .join(''),
}))

export function KnitBand({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg className={`knit-band ${className}`} viewBox={`0 0 ${width * 8} ${rows.length + 0.4}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <pattern id={id} width={width} height={rows.length + 1} patternUnits="userSpaceOnUse">
        <path d={`M0 0h${width}v${rows.length + 1}H0z`} fill="#f3d3bd" />
        {stitches.map((s) => <path key={s.fill} d={s.d} fill={s.fill} />)}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}
