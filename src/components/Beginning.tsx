import { story } from '../content/story'
import { useSeen } from '../lib/useSeen'
import { ChapterHeader } from './ChapterHeader'
import { Fill } from './Fill'
import { NextLink } from './NextLink'
import { Polaroid } from './Polaroid'
import { DoodleArrow, Holly } from './Stickers'

export function Beginning() {
  const { firstMemory: m } = story
  const { ref, seen } = useSeen<HTMLDivElement>()
  const brief = !m.text.trim() // không có câu chuyện thì ảnh lên lớn hơn, chữ gom về một chỗ

  return (
    <section id="chapter-1" data-chapter="1" className="chapter" aria-labelledby="chapter-1-title">
      <div className="wrap">
        <div className="diary" data-brief={brief}>
          {/* điện thoại: tiêu đề, ảnh, rồi chữ; máy tính: chữ bên trái, ảnh bên phải */}
          <div className="max-lg:contents">
            <ChapterHeader id="chapter-1-title" chapter={m.chapter} heading={m.heading} />
            <div className={`diary-text ${brief ? 'max-lg:order-1' : 'max-lg:order-3'}`}>
              <h3 className={`font-extrabold ${brief ? 'text-lg lg:text-2xl' : 'text-lg'}`}>
                <Fill value={m.title} label="Điền tên kỷ niệm đầu tiên" />
              </h3>
              {!brief && <Fill value={m.text} label="Điền nội dung" paragraphs />}
            </div>
          </div>

          <div ref={ref} data-seen={seen} className="first-photos max-lg:order-2">
            <Polaroid photo={m.photo} label="Ảnh ngày quay lại" shape={brief ? 'aspect-[3/4]' : 'aspect-[4/5]'} className="stick" />
            <p className="date-tag"><Fill value={m.date} label="Điền ngày" /></p>
            <div className="first-note">
              <p className="font-hand text-[1.35rem] leading-tight sm:text-2xl">{m.note}</p>
              <DoodleArrow className="w-12 -rotate-[28deg]" />
            </div>
            <Polaroid photo={m.smallPhoto} label="Ảnh nhỏ" shape="aspect-[3/4]" className="first-small stick" />
            <Holly className="first-holly" />
          </div>
        </div>
        <NextLink to="chapter-2">{m.next}</NextLink>
      </div>
    </section>
  )
}
