import type { CSSProperties } from 'react'

/* Ba kiểu bông tuyết sáu cánh. Mỗi kiểu chỉ vẽ một cánh rồi xoay đủ vòng. */
const arms = [
  'M0 0V-44M0-16l-10-9M0-16l10-9M0-29l-9-8M0-29l9-8',
  'M0 0V-42M0-14l-13-7M0-14l13-7M0-26l-8-5M0-26l8-5M-6-38l6-6 6 6',
  'M0-12V-44M0-12l-7-12L0-34l7-10M0-12l7-12L0-34l-7-10',
]

type Props = { kind?: number; className?: string; style?: CSSProperties }

export function Snowflake({ kind = 0, className, style }: Props) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={style} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path key={deg} d={arms[kind % arms.length]} transform={`rotate(${deg})`} />
        ))}
        {kind % arms.length === 2 && <circle r="6" fill="currentColor" stroke="none" />}
      </g>
    </svg>
  )
}
