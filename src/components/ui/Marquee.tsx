import type { ReactNode } from 'react'

/** CSS marquee — children are duplicated and the track translates -50%. */
export function Marquee({
  children,
  className = '',
  reverse = false,
}: {
  children: ReactNode
  className?: string
  reverse?: boolean
}) {
  return (
    <div className={`flex w-full overflow-hidden ${className}`}>
      <div
        className="flex shrink-0 animate-marquee items-center"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
