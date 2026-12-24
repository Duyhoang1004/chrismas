import type { CSSProperties } from 'react'
import { Snowflake } from './Snowflake'

// Vị trí tính theo công thức cố định: trông ngẫu nhiên mà không đổi mỗi lần tải.
// [vị trí ngang %, cỡ px, số giây rơi, lệch nhịp]
const dots = Array.from({ length: 36 }, (_, i) => [
  (i * 38.2 + 3) % 100, 5 + ((i * 7) % 7), 13 + ((i * 5) % 10), (i * 11) % 23,
])
const crystals = Array.from({ length: 12 }, (_, i) => [
  (i * 61.8 + 6) % 97, 16 + ((i * 5) % 14), 19 + ((i * 3) % 8), (i * 7) % 26,
])

const vars = ([left, size, time, delay]: number[]) =>
  ({ '--x': `${left}%`, '--s': `${size}px`, '--t': `${time}s`, '--d': `-${delay}s` }) as CSSProperties

export function Snow() {
  return (
    <div className="snow" aria-hidden>
      {dots.map((f) => <i key={f[0]} style={vars(f)} />)}
      {crystals.map((f, i) => <Snowflake key={f[0]} kind={i} style={vars(f)} />)}
    </div>
  )
}
