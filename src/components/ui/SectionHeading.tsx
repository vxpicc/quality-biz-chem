import type { ReactNode } from 'react'
import { Eyebrow } from './Eyebrow'
import { Reveal } from './Reveal'

/** Standardised eyebrow + heading + intro block used at the top of every section. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  dark = false,
  className = '',
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  dark?: boolean
  className?: string
}) {
  return (
    <Reveal
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={`mt-6 h-section text-balance ${dark ? 'text-paper-100' : 'text-navy-900'}`}>
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-lg leading-relaxed text-pretty ${
            dark ? 'text-paper-200/70' : 'text-ink-500'
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  )
}
