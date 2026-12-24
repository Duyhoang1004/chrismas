import { ImageSquare, WarningCircle } from '@phosphor-icons/react'
import { useState } from 'react'
import type { Photo } from '../content/story'

type Props = { photo: Photo; label: string; whole?: boolean }

/** Ảnh thật, hoặc khung "Điền ảnh" khi chưa có file. */
export function PhotoFrame({ photo, label, whole }: Props) {
  const [failed, setFailed] = useState(false)
  const src = photo.src.trim()

  if (!src || failed) {
    return (
      <span className="photo-empty" lang="vi">
        {failed ? <WarningCircle size={34} aria-hidden /> : <ImageSquare size={34} aria-hidden />}
        <strong>{failed ? 'Không tìm thấy ảnh' : 'Điền ảnh'}</strong>
        <span>{failed ? `Kiểm tra lại file ${src} trong public/photos` : label}</span>
      </span>
    )
  }
  return (
    <img
      src={`${import.meta.env.BASE_URL}photos/${encodeURIComponent(src)}`}
      alt={photo.alt || photo.caption || ''}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      style={{ objectPosition: photo.focus ?? '50% 30%' }}
      className={whole ? 'photo-whole' : 'photo-crop'}
    />
  )
}
