import type { CSSProperties } from 'react'
import { Snowflake } from './Snowflake'

/* [vị trí ngang, cỡ, độ dài dây, kiểu, chỉ hiện trên màn hình rộng] */
const hanging = [
  ['5%', '4.6rem', '9rem', 0, true], ['15%', '6.5rem', '13rem', 1, true], ['25%', '3.6rem', '7.5rem', 2, true],
  ['71%', '4rem', '8rem', 2, true], ['80%', '6.8rem', '11.5rem', 0, true], ['91%', '4.6rem', '15rem', 1, true],
  ['5%', '2.7rem', '3.2rem', 1, false], ['27%', '2.1rem', '3.6rem', 0, false], ['86%', '2.3rem', '3.3rem', 2, false],
] as const

type TreeProps = { x: number; y: number; s: number; dark?: boolean }

function Pine({ x, y, s, dark }: TreeProps) {
  const leaf = dark ? '#1f7a55' : '#2f9468'
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-9-24H9V4H-9z" fill="#96593c" />
      <path d="M0-190c12 28 28 46 48 60-8 4-14 5-20 5 13 21 28 34 46 46-9 5-17 6-24 6 11 19 25 32 42 42-52 20-132 20-184 0 17-10 31-23 42-42-7 0-15-1-24-6 18-12 33-25 46-46-6 0-12-1-20-5 20-14 36-32 48-60z" fill={leaf} />
      <path d="M0-190c12 28 28 46 48 60-14 6-20-6-30 0-8 5-12-4-20-1-12 5-24 8-46 1 20-14 36-32 48-60zM28-125c13 21 28 34 46 46-16 8-22-6-34-2-10 4-14-5-24-2-6 2-8-18 12-42zM50-73c11 19 25 32 42 42-20 8-30-4-42 0-10 3-14-4-22-2-8 0 0-26 22-40z" fill="#fff" />
      <circle cx="-22" cy="-92" r="7" fill="#ffc94d" /><circle cx="14" cy="-74" r="7" fill="#ff7d95" />
      <circle cx="-46" cy="-46" r="7" fill="#ff7d95" /><circle cx="-6" cy="-40" r="7" fill="#ffc94d" />
    </g>
  )
}

/** Đồi tuyết và rừng thông phía sau cuốn sách */
export function WinterScene() {
  return (
    <>
      <svg className="lights" aria-hidden>
        <pattern id="lights" width="200" height="80" patternUnits="userSpaceOnUse">
          <path d="M0 6Q100 74 200 6" fill="none" stroke="#165c40" strokeWidth="3" />
          {[[0, 6, '#ffc94d'], [50, 32, '#d42c47'], [100, 40, '#fff'], [150, 32, '#2f9468'], [200, 6, '#ffc94d']].map(([x, y, c]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M-7 8c0 16 4 22 7 24 3-2 7-8 7-24z" fill={String(c)} />
              <path d="M-6-1H6V9H-6z" fill="#165c40" />
            </g>
          ))}
        </pattern>
        <rect width="100%" height="80" fill="url(#lights)" />
      </svg>
      {hanging.map(([x, s, drop, kind, wide], i) => (
        <span
          key={i}
          className={`hanging ${wide ? 'max-lg:hidden' : 'lg:hidden'}`}
          style={{ '--x': x, '--s': s, '--drop': drop, '--d': `-${i * 1.3}s` } as CSSProperties}
        >
          <Snowflake kind={kind} />
        </span>
      ))}
      <svg className="hills" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden>
        {/* tuyết ngả dần sang màu giấy của chương 1 */}
        <linearGradient id="snow-front" x2="0" y2="1">
          <stop offset=".3" stopColor="#fff" />
          <stop offset="1" stopColor="#fff8ef" />
        </linearGradient>
        <path d="M0 190c220-90 430-60 640-10s560-120 960 10v230H0z" fill="#ffdbe2" />
        <Pine x={90} y={238} s={1.05} dark /><Pine x={420} y={214} s={0.72} />
        <Pine x={1210} y={196} s={0.78} /><Pine x={1500} y={230} s={1.15} dark />
        <path d="M0 250c260-80 520-20 800-14s540-70 800 6v178H0z" fill="#fff0f2" />
        <Pine x={235} y={290} s={1.35} /><Pine x={1375} y={288} s={1.2} />
        <path d="M0 320c300-70 560-30 820-24s520-50 780 10v114H0z" fill="url(#snow-front)" />
      </svg>
    </>
  )
}
