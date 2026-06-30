'use client'

import { useState } from 'react'
import { accentGradients } from '@/lib/media'
import type { Accent } from '@/lib/products'
import { Icon } from './Icon'

/**
 * Image that degrades to an accent gradient if the source fails — so a slow or
 * blocked CDN never leaves a broken hole in the layout.
 */
export function SmartImage({
  src,
  alt,
  accent = 'navy',
  className = '',
  imgClassName = '',
  eager = false,
}: {
  src: string
  alt: string
  accent?: Accent
  className?: string
  imgClassName?: string
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`relative overflow-hidden bg-navy-800 ${className}`}
      style={failed ? { backgroundImage: accentGradients[accent] } : undefined}
    >
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-paper-100/30">
          <Icon name="leaf" size={44} />
        </div>
      )}
    </div>
  )
}
