import { useEffect, useState } from 'react'
import { story } from '../content/story'

const total = 5

/**
 * Dải ruy băng đánh dấu trang: đang ở chương mấy.
 * Trên điện thoại, nó thả xuống lúc sang chương mới rồi rút lên, để không che ảnh và chữ.
 */
export function Bookmark() {
  const [chapter, setChapter] = useState(0)
  const [tucked, setTucked] = useState(false)

  useEffect(() => {
    // Chương nào đang nằm ngang giữa màn hình thì là chương hiện tại
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setChapter(Number((entry.target as HTMLElement).dataset.chapter ?? 0))
          }
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('main > section').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setTucked(false)
    const timer = window.setTimeout(() => setTucked(true), 2200)
    return () => window.clearTimeout(timer)
  }, [chapter])

  return (
    <p className="bookmark" data-shown={chapter > 0} data-tucked={tucked} aria-hidden={chapter === 0}>
      <span className="sr-only">{story.labels.progress} </span>
      {Math.max(chapter, 1)}/{total}
    </p>
  )
}
