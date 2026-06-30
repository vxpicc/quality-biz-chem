import type { ReactNode } from 'react'

export function Section({
  id,
  className = '',
  children,
}: {
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`relative scroll-mt-28 ${className}`}>
      {children}
    </section>
  )
}
