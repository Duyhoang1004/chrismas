import type { ReactNode } from 'react'
import type { Photo } from '../content/story'
import { Fill } from './Fill'
import { PhotoFrame } from './PhotoFrame'

type Props = {
  photo: Photo
  /** Gợi ý hiện trong khung khi chưa có ảnh */
  label: string
  /** Khổ ảnh, ví dụ 'aspect-square' */
  shape: string
  className?: string
  /** Vật giữ ảnh: băng keo (mặc định) hoặc kẹp gỗ */
  pin?: ReactNode
}

/** Tấm ảnh in viền trắng. Ảnh không có dòng caption thì không có chú thích. */
export function Polaroid({ photo, label, shape, className = '', pin = <span className="tape" /> }: Props) {
  return (
    <figure className={`polaroid ${className}`}>
      {pin}
      <div className={shape}>
        <PhotoFrame photo={photo} label={label} />
      </div>
      {photo.caption !== undefined && (
        <figcaption><Fill value={photo.caption} label="Điền chú thích" /></figcaption>
      )}
    </figure>
  )
}
