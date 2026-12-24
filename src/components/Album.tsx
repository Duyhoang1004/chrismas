import { ArrowLeft, ArrowRight, HandTap, X } from '@phosphor-icons/react'
import { useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { story, type AlbumPage } from '../content/story'
import { morph } from '../lib/morph'
import { useSeen } from '../lib/useSeen'
import { ChapterHeader } from './ChapterHeader'
import { Fill } from './Fill'
import { NextLink } from './NextLink'
import { PhotoFrame } from './PhotoFrame'
import { Star } from './Stickers'

// Khi xem lớn, ảnh của mọi chủ đề nối thành một dãy để lật tới lật lui
const all = story.album.pages.flatMap((page) =>
  page.photos.map((photo) => ({ photo, theme: page.title })),
)

export function Album() {
  const { album, labels } = story
  const dialog = useRef<HTMLDialogElement>(null)
  const small = useRef<(HTMLElement | null)[]>([])
  const big = useRef<HTMLElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const touchX = useRef(0)
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0) // -1 lùi, 1 tới, 0 vừa mở
  const shown = all[current]

  function show(index: number) {
    morph(
      small.current[index],
      () => {
        flushSync(() => {
          setCurrent(index)
          setDirection(0)
        })
        dialog.current?.showModal()
        closeButton.current?.focus()
      },
      () => big.current,
    )
  }

  function close() {
    if (!dialog.current?.open) return
    // đã lật sang chủ đề khác thì đưa trang tới đúng tấm ảnh đang xem
    small.current[current]?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    morph(
      big.current,
      () => {
        dialog.current?.close()
        small.current[current]?.querySelector('button')?.focus({ preventScroll: true })
      },
      () => small.current[current],
    )
  }

  function turn(step: number) {
    setDirection(step)
    setCurrent((i) => (i + step + all.length) % all.length)
  }

  let first = 0 // số thứ tự ảnh đầu tiên của từng trang trong dãy chung
  return (
    <section id="chapter-2" data-chapter="2" className="chapter chapter-pink" aria-labelledby="chapter-2-title">
      <div className="wrap">
        <div className="relative">
          <ChapterHeader id="chapter-2-title" chapter={album.chapter} heading={album.heading} center />
          <Star className="absolute top-0 right-0 hidden w-16 rotate-12 md:block lg:right-[12%]" />
        </div>
        <p className="tap-hint">
          <HandTap size={24} aria-hidden /> {album.hint}
        </p>

        <div className="album">
          {album.pages.map((page) => {
            const start = first
            first += page.photos.length
            return (
              <Page
                key={page.id}
                page={page}
                onOpen={(i) => show(start + i)}
                register={(i, el) => { small.current[start + i] = el }}
              />
            )
          })}
        </div>
        <NextLink to="chapter-3">{album.next}</NextLink>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={shown ? `${shown.theme}, ${shown.photo.caption || shown.photo.alt}` : labels.openPhoto}
        onCancel={(e) => {
          e.preventDefault() // phím Escape: đóng kèm hiệu ứng ảnh bay về chỗ cũ
          close()
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') turn(-1)
          if (e.key === 'ArrowRight') turn(1)
        }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(moved) > 60) turn(moved < 0 ? 1 : -1)
        }}
      >
        {shown && (
          <figure
            key={current}
            ref={big}
            className="polaroid"
            data-turned={direction !== 0}
            style={{ '--from': `${direction * 28}px` } as CSSProperties}
          >
            <div className="lightbox-photo">
              <PhotoFrame photo={shown.photo} label={shown.theme} whole />
            </div>
            <figcaption aria-live="polite">
              <span className="block text-xl text-pine">{shown.theme}</span>
              {shown.photo.caption !== undefined && (
                <Fill value={shown.photo.caption} label="Điền chú thích" />
              )}
              {shown.photo.longStory !== undefined && (
                <div className="lightbox-story">
                  <Fill
                    value={shown.photo.longStory}
                    label="Điền câu chuyện của ảnh"
                    hint="Không bắt buộc. Xóa dòng longStory của ảnh này nếu bạn không cần."
                    paragraphs
                  />
                </div>
              )}
            </figcaption>
          </figure>
        )}
        <div className="lightbox-bar">
          <button type="button" className="round-btn" aria-label={labels.previousPhoto} onClick={() => turn(-1)}>
            <ArrowLeft weight="bold" aria-hidden />
          </button>
          <button ref={closeButton} type="button" className="btn" onClick={close}>
            <X weight="bold" aria-hidden /> {labels.close}
          </button>
          <button type="button" className="round-btn" aria-label={labels.nextPhoto} onClick={() => turn(1)}>
            <ArrowRight weight="bold" aria-hidden />
          </button>
        </div>
      </dialog>
    </section>
  )
}

type PageProps = {
  page: AlbumPage
  onOpen: (index: number) => void
  register: (index: number, el: HTMLElement | null) => void
}

/** Một trang album: nhãn chủ đề và các ảnh. Cách xếp riêng từng chủ đề nằm ở index.css */
function Page({ page, onOpen, register }: PageProps) {
  const { ref, seen } = useSeen<HTMLDivElement>()
  const title = `album-${page.id}`

  return (
    <section className="album-page" data-page={page.id} aria-labelledby={title}>
      <h3 id={title} className="theme-flag">{page.title}</h3>
      <div ref={ref} className="album-photos" data-seen={seen}>
        {page.photos.map((photo, i) => (
          <figure key={i} ref={(el) => register(i, el)} className="polaroid stick">
            <span className="tape" />
            <button
              type="button"
              className="photo-button"
              aria-label={`${story.labels.openPhoto}: ${photo.caption || photo.alt || `${page.title} ${i + 1}`}`}
              onClick={() => onOpen(i)}
            >
              <PhotoFrame photo={photo} label={`Ảnh ${page.title}`} />
            </button>
            {photo.caption !== undefined && (
              <figcaption><Fill value={photo.caption} label="Điền chú thích" /></figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  )
}
