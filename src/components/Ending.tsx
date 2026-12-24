import { ArrowUp, Heart } from '@phosphor-icons/react'
import { useState, type CSSProperties } from 'react'
import { story } from '../content/story'
import { ChapterHeader } from './ChapterHeader'
import { Fill } from './Fill'
import { Snow } from './Snow'
import { SnowCouple } from './SnowCouple'

// Những trái tim nhỏ bay lên khi bấm: [lệch ngang rem, cỡ rem, trễ ms]
const hearts = [[-4.6, 1.3, 120], [-2.8, 1.8, 0], [-1.1, 1.1, 260], [0.6, 1.6, 80], [2.4, 1.2, 320], [4.2, 1.7, 180]]

export function Ending({ onReplay }: { onReplay: () => void }) {
  const { ending, labels } = story
  const [taps, setTaps] = useState(0)
  const found = taps > 0

  return (
    <section id="chapter-5" data-chapter="5" className="ending" aria-labelledby="chapter-5-title">
      <Snow />
      <div className="wrap relative">
        <div className="wish-card">
          <ChapterHeader id="chapter-5-title" chapter={ending.chapter} heading={ending.heading} center />
          <div className="mx-auto mt-6 max-w-[56ch] space-y-4 text-lg leading-relaxed text-pretty max-sm:text-balance">
            <p>{ending.text}</p>
            <p>{ending.wish}</p>
          </div>
          <p className="mt-7 font-hand text-[1.7rem] leading-tight text-balance text-red sm:text-3xl">
            {ending.finalBefore} <Fill value={story.recipientNickname} label="Điền tên thân mật" />.
            <strong className="block text-[2.4rem] leading-tight font-normal sm:mt-1 sm:text-5xl">{ending.finalAfter}</strong>
          </p>
        </div>
      </div>

      <div className="snow-scene" data-found={found}>
        <SnowCouple />
        <button type="button" className="scene-heart" aria-label={labels.heart} onClick={() => setTaps(taps + 1)}>
          <Heart weight="fill" aria-hidden />
        </button>
        {found && (
          <span key={taps} className="hearts" aria-hidden>
            {hearts.map(([x, size, delay]) => (
              <Heart
                key={x}
                weight="fill"
                style={{ '--x': `${x}rem`, fontSize: `${size}rem`, animationDelay: `${delay}ms` } as CSSProperties}
              />
            ))}
          </span>
        )}
        <p className="scene-note" aria-live="polite">{found ? ending.secret : ending.hint}</p>
      </div>

      <div className="snow-ground">
        <button type="button" className="btn" onClick={onReplay}>
          <ArrowUp weight="bold" aria-hidden /> {ending.replay}
        </button>
      </div>
    </section>
  )
}
