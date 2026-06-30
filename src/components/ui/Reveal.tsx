'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const LUX = [0.32, 0.72, 0, 1] as const

/**
 * Scroll-entry reveal: gentle fade-up (+ optional blur), GPU-only transform/opacity.
 * Used everywhere so reveals feel consistent across the page.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  blur = true,
  once = true,
  duration = 0.85,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  blur?: boolean
  once?: boolean
  duration?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: blur ? 'blur(10px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-10% 0px -10% 0px' }}
      transition={{ duration, ease: LUX, delay }}
    >
      {children}
    </motion.div>
  )
}
