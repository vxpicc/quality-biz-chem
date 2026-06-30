'use client'

// Premium first-paint preloader. Covers the viewport on initial render, plays a
// short intro (logo + drawing route motif + count to 100), then lifts a curtain
// to reveal the page. Fires `qbc:loaded` when the curtain begins so the Hero
// starts its entrance in sync. Plays once per session; respects reduced-motion.
//
// Everything here is timer + CSS driven (no GSAP/rAF dependency), so a throttled
// background tab during load can never freeze the counter or trap the visitor
// behind the cover.

import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/ui/Logo'
import { site } from '@/lib/site'

const SESSION_KEY = 'qbc:preloaded'
const COUNT_MS = 1800 // count 0 → 100 over this long
const INTRO_MS = 2200 // total cover time before the curtain lifts
const LIFT_MS = 800 // curtain rise duration

// Route motif geometry — 4 nodes connected by a thin path that draws in.
const NODES = [
  { x: 30, y: 46 },
  { x: 150, y: 22 },
  { x: 270, y: 58 },
  { x: 390, y: 30 },
] as const
const ROUTE_PATH = `M ${NODES.map((n) => `${n.x} ${n.y}`).join(' L ')}`

export function Preloader() {
  // Decide synchronously on first render whether to show at all, so the overlay
  // is present on first paint (or skipped entirely) with no flash.
  const [active, setActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = window.sessionStorage.getItem(SESSION_KEY)
    return !reduced && !seen
  })
  const [leaving, setLeaving] = useState(false)

  const barRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const firedRef = useRef(false)

  // Fire the global ready event at most once.
  const fireLoaded = () => {
    if (firedRef.current) return
    firedRef.current = true
    window.dispatchEvent(new Event('qbc:loaded'))
  }

  useEffect(() => {
    const w = window as Window & { __lenis?: { stop: () => void; start: () => void } }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = window.sessionStorage.getItem(SESSION_KEY)

    // Reduced motion or already-played: skip everything, release the page now.
    if (reduced || seen) {
      fireLoaded()
      setActive(false)
      return
    }

    // Lock scroll while the intro plays.
    w.__lenis?.stop()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Timer-driven counter — elapsed-time based, so it always reaches 100 even
    // if the interval is throttled (it just updates less often).
    const t0 = performance.now()
    const tick = window.setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / COUNT_MS)
      const eased = 1 - Math.pow(1 - p, 3)
      const n = Math.round(eased * 100)
      if (countRef.current) countRef.current.textContent = String(n).padStart(2, '0')
      if (barRef.current) barRef.current.style.transform = `scaleX(${n / 100})`
      if (p >= 1) window.clearInterval(tick)
    }, 30)

    // Dismissal — independent of the counter, guarantees the page is released.
    let unmountTimer: ReturnType<typeof setTimeout>
    const liftTimer = setTimeout(() => {
      window.clearInterval(tick)
      if (countRef.current) countRef.current.textContent = '100'
      if (barRef.current) barRef.current.style.transform = 'scaleX(1)'
      window.sessionStorage.setItem(SESSION_KEY, '1')
      w.__lenis?.start()
      document.body.style.overflow = prevOverflow
      fireLoaded()
      setLeaving(true) // CSS curtain lift
      unmountTimer = setTimeout(() => setActive(false), LIFT_MS)
    }, INTRO_MS)

    return () => {
      window.clearInterval(tick)
      clearTimeout(liftTimer)
      clearTimeout(unmountTimer)
      w.__lenis?.start()
      document.body.style.overflow = prevOverflow
      fireLoaded()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!active) return null

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[100] overflow-hidden">
      {/* Curtain — a single rising panel that uncovers the page (CSS-driven). */}
      <div
        className={`absolute inset-0 bg-navy-950 transition-transform duration-[800ms] ease-[cubic-bezier(0.83,0,0.17,1)] ${
          leaving ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="absolute inset-0 bg-grid-navy opacity-40" />
        {/* subtle vignette for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_40%,transparent_45%,rgba(5,12,24,0.7)_100%)]" />

        {/* Centered intro content */}
        <div className="animate-fade-up absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <Logo light />

          <p className="mt-9 font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/70 sm:text-[11px]">
            {site.preloaderLine}
          </p>

          {/* Route motif — nodes connected by a self-drawing line (pure CSS) */}
          <svg
            viewBox="0 0 420 80"
            className="mt-9 h-16 w-[min(420px,82vw)]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d={ROUTE_PATH}
              className="route-draw"
              stroke="var(--gold-400)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {NODES.map((n, i) => (
              <circle
                key={`${n.x}-${n.y}`}
                cx={n.x}
                cy={n.y}
                r={i === 0 || i === NODES.length - 1 ? 4.5 : 3.2}
                fill={i === 0 || i === NODES.length - 1 ? 'var(--gold-400)' : 'var(--teal-400)'}
              />
            ))}
          </svg>

          {/* Count + thin progress bar */}
          <div className="mt-9 flex flex-col items-center gap-4">
            <div className="flex items-baseline gap-1.5 font-mono text-paper-100">
              <span ref={countRef} className="text-2xl font-light tabular-nums tracking-tight">
                00
              </span>
              <span className="text-sm text-paper-200/50">%</span>
            </div>
            <div className="h-px w-44 overflow-hidden bg-white/12">
              <div
                ref={barRef}
                className="h-full w-full origin-left bg-gold-400"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

        {/* Quiet footer mark */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-eyebrow text-paper-200/35">
          Est. {site.established} · Mumbai · India
        </div>
      </div>
    </div>
  )
}
