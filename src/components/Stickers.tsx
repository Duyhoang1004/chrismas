import type { SVGProps } from 'react'

/* Sticker vẽ riêng cho trang, cùng bảng màu. Viền trắng do class .sticker tạo ra. */
type P = SVGProps<SVGSVGElement>
const base = (p: P) => ({ 'aria-hidden': true, ...p, className: `sticker ${p.className ?? ''}` })

export const Star = (p: P) => (
  <svg viewBox="0 0 64 64" {...base(p)}>
    <path d="M32 7c2 0 3 2 4 4l5 11 12 1c4 1 5 4 2 7l-9 8 3 12c1 4-2 6-5 4l-12-6-11 7c-3 2-6-1-5-4l3-13-10-8c-3-3-1-6 2-6l12-2 5-11c1-2 2-4 4-4z" fill="#FFC94D" />
    <path d="M25 31v2M39 30v2M28 38c2 3 6 3 8 0" stroke="#4A2C2A" strokeWidth="2.500" strokeLinecap="round" fill="none" />
  </svg>
)

export const Holly = (p: P) => (
  <svg viewBox="0 0 96 72" {...base(p)}>
    <path d="M46 40C38 20 26 26 20 14c-3 8-12 6-14 12 6 3 3 10 9 13 6 2 6 9 13 8s10-5 18-7z" fill="#1F7A55" />
    <path d="M50 40c6-21 19-16 24-29 4 8 13 5 16 11-6 4-2 10-8 14-6 3-5 10-12 9s-12-3-20-5z" fill="#2F9468" />
    <path d="M44 38C34 34 26 30 16 24M52 38c10-5 18-10 27-18" stroke="#FFF8EF" strokeWidth="1.800" fill="none" strokeLinecap="round" opacity=".7" />
    <circle cx="41" cy="47" r="8" fill="#D42C47" /><circle cx="56" cy="47" r="8" fill="#B72039" /><circle cx="49" cy="58" r="8" fill="#E8506A" />
  </svg>
)

/** Nơ buộc quanh cuốn sách */
export const Bow = (p: P) => (
  <svg viewBox="0 0 160 100" aria-hidden {...p}>
    <path d="M74 44C62 60 50 78 38 94l17-4 9 9c5-17 11-34 19-49zM86 44c12 16 24 34 36 50l-17-4-9 9c-5-17-11-34-19-49z" fill="#165C40" />
    <path d="M78 40C58 8 22 0 12 14 3 27 8 54 22 62c16 8 42-6 56-22z" fill="#1F8A5E" />
    <path d="M82 40c20-32 56-40 66-26 9 13 4 40-10 48-16 8-42-6-56-22z" fill="#1F8A5E" />
    <path d="M74 40C58 27 40 22 26 28c-4 9 0 19 6 24 15 3 31-4 42-12zM86 40c16-13 34-18 48-12 4 9 0 19-6 24-15 3-31-4-42-12z" fill="none" stroke="#0E4A32" strokeOpacity=".45" strokeWidth="2.500" />
    <path d="M69 28c7-4 15-4 22 0 4 8 4 18 0 26-7 4-15 4-22 0-4-8-4-18 0-26z" fill="#35A877" />
  </svg>
)

/** Mũi tên vẽ tay nối ảnh với câu chuyện */
export const DoodleArrow = (p: P) => (
  <svg viewBox="0 0 90 50" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d="M85 9C64 2 47 10 47 21c0 9 13 9 12 0C57 7 27 15 8 38M9 24c0 6-1 10-2 15 6-2 10-2 15-2" />
  </svg>
)
