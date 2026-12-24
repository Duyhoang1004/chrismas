import { useEffect } from 'react'

/** Chương nào ra khỏi màn hình thì tạm dừng tuyết và các chuyển động lặp, cho máy đỡ nóng */
export function usePauseOffscreen() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ;(entry.target as HTMLElement).dataset.live = String(entry.isIntersecting)
        }
      },
      { rootMargin: '-1px 0px' }, // chạm mép màn hình chưa tính là đang xem
    )
    document.querySelectorAll('main > section').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
