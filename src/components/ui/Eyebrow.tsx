import type { ReactNode } from 'react'

export function Eyebrow({
  children,
  dark = false,
  className = '',
}: {
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <span className={`eyebrow ${dark ? 'eyebrow-dark' : ''} ${className}`}>
      <span className="eyebrow-dot" />
      {children}
    </span>
  )
}
