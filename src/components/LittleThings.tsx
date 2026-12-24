import {
  Coffee, Cookie, Heart, MoonStars, MusicNotes, Smiley, Snowflake, Star, type Icon,
} from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { story, type NoteIcon } from '../content/story'
import { useSeen } from '../lib/useSeen'
import { ChapterHeader } from './ChapterHeader'
import { Fill } from './Fill'
import { NextLink } from './NextLink'
import { Polaroid } from './Polaroid'

const icons: Record<NoteIcon, Icon> = {
  heart: Heart, coffee: Coffee, moon: MoonStars, smile: Smiley,
  cookie: Cookie, music: MusicNotes, snow: Snowflake, star: Star,
}

const hints = [
  'Người ấy hào hứng nhất khi nói về điều gì?',
  'Giọng nói lúc còn ngái ngủ',
  'Cách người ấy làm bạn bật cười',
  'Vẻ mặt lúc giả vờ giận dỗi',
  'Điều nhỏ xíu người ấy luôn nhớ',
  'Một thói quen chỉ hai người biết',
  'Bài hát người ấy hay ngân nga',
  'Điều làm một ngày thường vui hơn',
]

// Chỗ kẹp ảnh trên dây, để mỗi hàng trên điện thoại có một ảnh và một thiệp
const photoSpots = [2, 5, 6]
const peg = <span className="peg" />

export function LittleThings() {
  const { littleThings } = story
  const { ref, seen } = useSeen<HTMLUListElement>()

  const hung: ReactNode[] = littleThings.items.map((item, i) => {
    const NoteIcon = icons[item.icon]
    return (
      <div className="hung-card" data-tone={i % 4}>
        {peg}
        <NoteIcon size={30} weight="duotone" aria-hidden className="text-red" />
        <div>
          <Fill
            value={item.text}
            label="Điền một điều"
            hint={hints[i] ?? 'Một điều thật cụ thể về người ấy'}
          />
        </div>
      </div>
    )
  })
  littleThings.photos.forEach((photo, i) => {
    hung.splice(photoSpots[i] ?? hung.length, 0, (
      <Polaroid photo={photo} label="Ảnh dễ thương" shape="aspect-square" className="hung-photo" pin={peg} />
    ))
  })

  return (
    <section id="chapter-3" data-chapter="3" className="chapter chapter-grid" aria-labelledby="chapter-3-title">
      <div className="wrap">
        <ChapterHeader id="chapter-3-title" chapter={littleThings.chapter} heading={littleThings.heading} />
        <ul ref={ref} className="garland" data-seen={seen}>
          <Hook className="garland-portrait">
            <Polaroid photo={littleThings.portrait} label="Chân dung của người ấy" shape="aspect-[4/5]" className="hung-photo" pin={peg} />
          </Hook>
          {hung.map((thing, i) => <Hook key={i}>{thing}</Hook>)}
        </ul>
        <NextLink to="chapter-4">{littleThings.next}</NextLink>
      </div>
    </section>
  )
}

/** Một đoạn dây đèn, có thứ gì đó kẹp ở giữa */
function Hook({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <li className={className}>
      <svg className="garland-string" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
        <path d="M0 5Q50 63 100 5" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="bulb" />
      {children}
    </li>
  )
}
