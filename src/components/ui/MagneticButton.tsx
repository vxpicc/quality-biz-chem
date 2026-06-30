'use client'

import { useRef, type MouseEvent, type ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

type Variant = 'primary' | 'gold' | 'ghost' | 'ghost-light'

const iconWrapClass: Record<Variant, string> = {
  primary: 'bg-white/10 text-paper-100',
  gold: 'bg-navy-900/10 text-navy-900',
  ghost: 'bg-ink-900/[0.06] text-ink-900',
  'ghost-light': 'bg-white/10 text-paper-100',
}

interface Props {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: Variant
  icon?: IconName | null
  className?: string
  type?: 'button' | 'submit'
  strength?: number
  newTab?: boolean
}

/**
 * Magnetic CTA with the "button-in-button" trailing icon. Follows the pointer
 * with a heavy ease, presses on active, and the nested icon shifts diagonally.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  icon = 'arrow-up-right',
  className = '',
  type = 'button',
  strength = 0.35,
  newTab = false,
}: Props) {
  const ref = useRef<HTMLElement | null>(null)

  const onMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)'
  }

  const cls = `group btn-${variant} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className={`btn-icon ${iconWrapClass[variant]}`}>
          <Icon name={icon} size={15} />
        </span>
      )}
    </>
  )

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className={cls}
        {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={cls}
    >
      {content}
    </button>
  )
}
