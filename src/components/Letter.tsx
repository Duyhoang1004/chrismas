import { Heart } from '@phosphor-icons/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { story } from '../content/story'
import { prefersReducedMotion } from '../lib/scroll'
import { ChapterHeader } from './ChapterHeader'
import { Fill } from './Fill'
import { NextLink } from './NextLink'
import { Polaroid } from './Polaroid'
import { PeekRabbit } from './Rabbits'

const FLAP = 300 // ms: nắp phong bì đã bật quá nửa thì thư bắt đầu trượt ra

export function Letter() {
  const { letter, labels } = story
  const [open, setOpen] = useState(false)
  const clip = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLElement>(null)
  const envelope = useRef<HTMLDivElement>(null)

  // Bố cục đổi một lần duy nhất, sau đó phong bì trượt xuống còn lá thư lộ dần
  // theo cùng một nhịp, nên hai thứ luôn dính nhau và không giật trên điện thoại.
  // Phải trượt riêng từng mảnh phong bì: trượt cả khối thì lá thư sẽ nằm đè lên túi thư.
  useLayoutEffect(() => {
    if (!open) return
    sheet.current?.focus({ preventScroll: true })
    if (prefersReducedMotion() || !envelope.current || !clip.current) return

    const travel = envelope.current.offsetTop
    const timing: KeyframeAnimationOptions = {
      delay: FLAP,
      duration: Math.min(1200, 700 + travel * 0.4),
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
      fill: 'backwards',
    }
    for (const piece of envelope.current.querySelectorAll('[data-slides]')) {
      piece.animate([{ translate: `0 ${-travel}px` }, { translate: '0 0' }], timing)
    }
    clip.current.animate([{ clipPath: `inset(0 0 ${travel}px)` }, { clipPath: 'inset(0)' }], timing)
  }, [open])

  return (
    <section id="chapter-4" data-chapter="4" className="chapter chapter-letter" aria-labelledby="chapter-4-title">
      <div className="wrap">
        <ChapterHeader id="chapter-4-title" chapter={letter.chapter} heading={letter.heading} center />

        <div className="mail" data-open={open}>
          <PeekRabbit className="mail-rabbit" />
          <div ref={clip} className="mail-sheet-clip" inert={!open}>
            <div>
              <article ref={sheet} tabIndex={-1} className="mail-sheet">
                <p className="font-display text-2xl text-balance text-red max-sm:text-[1.35rem]">
                  <Fill value={letter.greeting} label="Điền lời mở đầu" />
                </p>
                <div className="mail-text">
                  <Fill
                    value={letter.text}
                    label="Điền nội dung thư"
                    hint="Khoảng 100 đến 220 từ. Có thể viết theo thứ tự: điều bạn biết ơn, một lúc không hoàn hảo mà hai người đã cùng vượt qua, và điều bạn mong cho Giáng Sinh này."
                    paragraphs
                  />
                </div>
                <div className="mail-sign">
                  <p className="font-hand text-3xl text-pine">
                    <Fill value={letter.signature} label="Điền chữ ký" />
                  </p>
                  <Polaroid photo={letter.photo} label="Ảnh của bạn" shape="aspect-square" />
                </div>
              </article>
            </div>
          </div>

          <div ref={envelope} className="envelope">
            <div className="envelope-back" data-slides />
            <div className="envelope-flap" data-slides />
            <div className="envelope-front" data-slides />
            <button
              type="button"
              className="seal"
              aria-label={labels.openLetter}
              disabled={open}
              onClick={() => setOpen(true)}
            >
              <Heart size={34} weight="fill" aria-hidden />
            </button>
          </div>
        </div>

        <p className="mt-6 text-center font-hand text-2xl text-cocoa" hidden={open}>{letter.hint}</p>
        {open && <NextLink to="chapter-5">{letter.next}</NextLink>}
      </div>
    </section>
  )
}
