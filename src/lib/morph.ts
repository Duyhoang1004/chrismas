import { prefersReducedMotion } from './scroll'

/**
 * Cho một tấm ảnh "bay" từ chỗ này sang chỗ khác (View Transitions).
 * Trình duyệt không hỗ trợ hoặc người xem tắt chuyển động thì đổi ngay.
 */
export function morph(
  from: HTMLElement | null | undefined,
  update: () => void,
  to: () => HTMLElement | null | undefined,
) {
  if (!from || !document.startViewTransition || prefersReducedMotion()) {
    update()
    return
  }
  from.style.viewTransitionName = 'photo'
  const transition = document.startViewTransition(() => {
    from.style.viewTransitionName = ''
    update()
    to()?.style.setProperty('view-transition-name', 'photo')
  })
  transition.ready.catch(() => {}) // bấm quá nhanh thì bỏ qua hiệu ứng, nội dung vẫn đúng
  transition.finished.finally(() => to()?.style.removeProperty('view-transition-name'))
}
