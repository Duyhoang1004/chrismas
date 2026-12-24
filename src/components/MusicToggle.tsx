import { MusicNotes, Pause } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import { story } from '../content/story'

/** Chỉ hiện khi đã điền musicSrc. Nhạc chỉ phát sau khi bấm. */
export function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const { musicSrc, labels } = story

  if (!musicSrc) return null

  function toggle() {
    const el = audio.current
    if (!el) return
    if (el.paused) el.play().catch(() => setPlaying(false))
    else el.pause()
  }

  return (
    <>
      <audio
        ref={audio}
        src={`${import.meta.env.BASE_URL}${encodeURI(musicSrc)}`}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="music" aria-label={playing ? labels.pause : labels.play} onClick={toggle}>
        {playing ? <Pause weight="fill" aria-hidden /> : <MusicNotes weight="fill" aria-hidden />}
        {!playing && <span>{labels.play}</span>}
      </button>
    </>
  )
}
