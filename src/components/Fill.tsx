import { PencilSimple } from '@phosphor-icons/react'

type Props = {
  value: string
  /** Chữ hiện trong ô vàng khi chưa có nội dung */
  label: string
  /** Gợi ý nên viết gì */
  hint?: string
  /** Nội dung nhiều đoạn, cách nhau bằng một dòng trống */
  paragraphs?: boolean
}

/** Hiện nội dung nếu đã điền, nếu chưa thì hiện ô vàng nhắc điền. */
export function Fill({ value, label, hint, paragraphs }: Props) {
  const text = value.trim()

  if (text && paragraphs) {
    return text.split(/\n\s*\n/).map((part, i) => <p key={i}>{part.trim()}</p>)
  }
  if (text) return text

  if (!hint) {
    return <mark className="fill" lang="vi">{label}</mark>
  }
  return (
    <mark className="fill fill-block" lang="vi">
      <strong>
        <PencilSimple weight="bold" aria-hidden /> {label}
      </strong>
      <span>{hint}</span>
    </mark>
  )
}
