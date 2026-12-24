type Props = { id: string; chapter: string; heading: string; center?: boolean }

export function ChapterHeader({ id, chapter, heading, center }: Props) {
  return (
    <header className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="font-hand text-2xl text-pine">{chapter}</p>
      <h2 id={id} tabIndex={-1} className="mt-1 font-display text-[2rem] leading-[1.15] text-balance text-red outline-none sm:text-5xl">
        {heading}
      </h2>
    </header>
  )
}
