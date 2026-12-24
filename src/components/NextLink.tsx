import { ArrowDown } from '@phosphor-icons/react'

export function NextLink({ to, children }: { to: string; children: string }) {
  return (
    <p className="mt-6 text-center sm:mt-20">
      <a href={`#${to}`} className="next-link">
        {children} <ArrowDown weight="bold" aria-hidden />
      </a>
    </p>
  )
}
