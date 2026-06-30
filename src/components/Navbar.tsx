'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TopBar } from '@/components/TopBar'
import { Logo } from '@/components/ui/Logo'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Icon } from '@/components/ui/Icon'
import { navItems, site } from '@/lib/site'

const LUX = [0.32, 0.72, 0, 1] as const

// Minimal shape of the Lenis instance we exposed on window in the provider.
interface LenisLike {
  scrollTo: (target: string | number | HTMLElement) => void
}
declare global {
  interface Window {
    __lenis?: LenisLike
  }
}

/**
 * Smooth-scroll to an in-page anchor via Lenis when available, otherwise fall
 * back to native scrollIntoView. Shared by the desktop pill + mobile overlay.
 */
function scrollToAnchor(href: string) {
  const lenis = window.__lenis
  if (lenis) lenis.scrollTo(href)
  else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')

  // Cheap passive scroll listener — only flips a boolean past the threshold.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Scroll-spy: highlight the nav link for the section crossing mid-viewport.
  useEffect(() => {
    const els = navItems
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)
    if (!els.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    scrollToAnchor(href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[65]">
      {/* utility strip — persistent across scroll, all viewports */}
      <TopBar />

      {/* ----- floating glass nav island ----- */}
      <div className="container-edge">
        <nav
          className={`mx-auto flex w-max max-w-full items-center gap-6 rounded-full border backdrop-blur-xl transition-all duration-700 ease-lux ${
            scrolled
              ? 'mt-2 border-white/10 bg-navy-900/90 px-4 py-2 shadow-soft lg:px-5'
              : 'mt-3 border-white/10 bg-navy-950/40 px-5 py-3 lg:px-6'
          }`}
        >
          {/* brand mark */}
          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            aria-label={`${site.brand} — back to top`}
            className="shrink-0"
          >
            <Logo light showText className="[&_.font-mono]:hidden md:[&_.font-mono]:block" />
          </a>

          {/* center links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((nav) => {
              const isActive = activeId === nav.href.slice(1)
              return (
                <li key={nav.href}>
                  <a
                    href={nav.href}
                    onClick={(e) => handleNav(e, nav.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`link-underline font-mono text-[11px] uppercase tracking-eyebrow transition-colors duration-500 ease-lux ${
                      isActive
                        ? 'text-gold-400 [&::after]:origin-left [&::after]:scale-x-100'
                        : 'text-paper-200/75 hover:text-gold-400'
                    }`}
                  >
                    {nav.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* desktop CTA */}
          <div className="hidden lg:block">
            <MagneticButton href="#contact" variant="gold" icon="arrow-up-right" strength={0.25}>
              Enquire Now
            </MagneticButton>
          </div>

          {/* mobile hamburger → X morph */}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-paper-100 transition-colors duration-500 ease-lux hover:border-white/30 lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-all duration-500 ease-lux ${
                  open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-px w-full -translate-y-1/2 bg-current transition-all duration-300 ease-lux ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-px w-full bg-current transition-all duration-500 ease-lux ${
                  open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
                }`}
              />
            </span>
          </button>
        </nav>
      </div>

      {/* ----- full-screen mobile overlay ----- */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: LUX }}
            className="fixed inset-0 z-[80] flex flex-col bg-navy-950/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="absolute inset-0 bg-grid-navy opacity-40" />

            <div className="relative flex flex-1 flex-col px-7 pb-12 pt-28">
              {/* primary links */}
              <nav className="flex flex-1 flex-col justify-center gap-1">
                {navItems.map((nav, i) => (
                  <motion.a
                    key={nav.href}
                    href={nav.href}
                    onClick={(e) => handleNav(e, nav.href)}
                    initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.6, ease: LUX, delay: 0.1 + i * 0.07 }}
                    className="group flex items-baseline gap-4 py-2.5"
                  >
                    <span className="font-mono text-[10px] tracking-eyebrow text-gold-500/70">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-4xl font-light tracking-tight text-paper-100 transition-colors duration-500 ease-lux group-hover:text-teal-400">
                      {nav.label}
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* CTA + contact footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: LUX, delay: 0.1 + navItems.length * 0.07 }}
                className="mt-8 border-t border-white/10 pt-8"
              >
                <MagneticButton
                  href="#contact"
                  variant="gold"
                  icon="arrow-up-right"
                  className="w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  Enquire Now
                </MagneticButton>

                <div className="mt-7 flex flex-col gap-3 font-mono text-[11px] uppercase tracking-eyebrow text-paper-200/65">
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-3 transition-colors duration-500 ease-lux hover:text-gold-400"
                  >
                    <Icon name="phone" size={15} strokeWidth={1.4} />
                    {site.phone}
                  </a>
                  <a
                    href={site.emailHref}
                    className="inline-flex items-center gap-3 normal-case tracking-normal transition-colors duration-500 ease-lux hover:text-gold-400"
                  >
                    <Icon name="mail" size={15} strokeWidth={1.4} />
                    {site.email}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
