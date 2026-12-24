import { useEffect, useRef, type MouseEvent } from 'react'
import { story } from '../content/story'
import { prefersReducedMotion, scrollToId } from '../lib/scroll'
import { Fill } from './Fill'
import { KnitBand } from './KnitBand'
import { CarrotRabbit, GiftRabbit, PeekPaws, PeekRabbit } from './Rabbits'
import { Snow } from './Snow'
import { Bow, Star } from './Stickers'
import { WinterScene } from './WinterScene'

type Props = { open: boolean; onOpen: () => void }

export function Cover({ open, onOpen }: Props) {
  const { cover, labels } = story
  const inside = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const wasOpen = useRef(false)
  const autoTurn = useRef<AbortController>(null)

  // Mở sách thì đọc trang đề tặng, đóng lại thì về tên sách (cho bàn phím và VoiceOver)
  useEffect(() => {
    if (open) inside.current?.focus({ preventScroll: true })
    else if (wasOpen.current) title.current?.focus({ preventScroll: true })
    wasOpen.current = open
  }, [open])

  useEffect(() => () => autoTurn.current?.abort(), [])

  function openBook(event: MouseEvent) {
    onOpen()
    // Dùng bàn phím hoặc đã tắt chuyển động: để người xem tự sang chương 1
    if (event.detail === 0 || prefersReducedMotion()) return

    // Đủ lâu để đọc lời đề tặng rồi mới lật sang chương 1.
    // Người xem chạm hay cuộn trước thì thôi, không giành quyền điều khiển.
    const stop = new AbortController()
    autoTurn.current = stop
    const timer = window.setTimeout(() => {
      stop.abort()
      scrollToId('chapter-1')
    }, 3600)
    stop.signal.addEventListener('abort', () => window.clearTimeout(timer))
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true })
    }
  }

  return (
    <section id="cover" className="cover" aria-labelledby="cover-title">
      <WinterScene />
      <Snow />

      <div className="stage" data-open={open}>
        <PeekRabbit className="peek" />
        <div className="book" data-open={open}>
          <div ref={inside} tabIndex={-1} className="book-inside" inert={!open}>
            <Star className="w-14 -rotate-12" />
            <p className="font-hand text-3xl leading-snug text-cocoa">
              <span className="block">
                {labels.insideFor} <Fill value={story.recipientName} label="Điền tên" />,
              </span>
              <span className="block text-balance">
                {labels.insideFrom} <Fill value={story.senderName} label="Điền tên bạn" />
              </span>
            </p>
            <a href="#chapter-1" className="next-link relative z-1 mb-14">{labels.next}</a>
            <KnitBand id="knit-inside" className="bottom-0" />
          </div>

          <div className="book-cover" inert={open}>
            <div className="book-front">
              <KnitBand id="knit-top" className="top-0" />
              <KnitBand id="knit-bottom" className="bottom-0" />
              <span className="book-corner top-0" />
              <span className="book-corner bottom-0 -scale-y-100" />
              <span className="book-spine" />
              <div className="book-label">
                <Bow className="book-bow" />
                <p className="font-hand text-xl text-pine sm:text-2xl">{cover.eyebrow}</p>
                <h1 ref={title} id="cover-title" lang={cover.titleLang} tabIndex={-1} className="outline-none font-display text-[clamp(2rem,8.8vw,3.1rem)] leading-[1.08] text-balance text-red">
                  {cover.title}
                </h1>
                <p lang={cover.titleLang} className="text-[0.95rem] leading-relaxed text-balance text-cocoa sm:text-base">{cover.subtitle}</p>
                <p className="font-hand text-xl leading-tight text-balance text-cocoa sm:text-2xl">
                  {cover.dedication}{' '}
                  <span className="whitespace-nowrap"><Fill value={story.recipientName} label="Điền tên" /></span>
                </p>
                <button type="button" className="btn" onClick={openBook}>{cover.button}</button>
              </div>
            </div>
            <div className="book-back" />
          </div>
        </div>

        <PeekPaws className="paws" />
        <GiftRabbit className="rabbit rabbit-left" />
        <CarrotRabbit className="rabbit rabbit-right" />
      </div>
    </section>
  )
}
