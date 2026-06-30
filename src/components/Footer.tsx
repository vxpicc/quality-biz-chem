'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Icon, type IconName } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'
import { site, navItems } from '@/lib/site'
import { liveCategories } from '@/lib/products'

const LUX = [0.32, 0.72, 0, 1] as const

const socials: { name: IconName; label: string; href: string }[] = [
  { name: 'linkedin', label: 'LinkedIn', href: '#' },
  { name: 'facebook', label: 'Facebook', href: '#' },
  { name: 'instagram', label: 'Instagram', href: '#' },
  { name: 'twitter', label: 'Twitter / X', href: '#' },
]

const trustChips = ['ISO 9001:2015', 'ET MSME Top Exporter 2025']

const addressLines = [
  site.address.line1,
  site.address.line2,
  site.address.line3,
  site.address.landmark,
]

/** Newsletter sign-up with a client-side confirmation stub. */
function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
  }

  return (
    <div className="card-shell-dark">
      <div className="card-core-dark p-6">
        <h3 className="font-mono text-[10px] uppercase tracking-eyebrow text-gold-400">
          Market Briefing
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-paper-200/65">
          Periodic notes on our catalogue, registrations and export reach — to your inbox.
        </p>

        {done ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUX }}
            className="mt-6 flex items-center gap-3 rounded-2xl border border-teal-400/30 bg-teal-400/[0.06] px-4 py-3.5"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-400/15 text-teal-400">
              <Icon name="check" size={15} strokeWidth={1.6} />
            </span>
            <p className="text-sm text-paper-100">
              Subscribed. We will be in touch.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm text-paper-100 placeholder:text-paper-200/35 outline-none transition-colors duration-500 ease-lux focus:border-gold-400/60 focus:bg-white/[0.06]"
            />
            <MagneticButton type="submit" variant="gold" icon="send" className="shrink-0">
              Subscribe
            </MagneticButton>
          </form>
        )}
      </div>
    </div>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-paper-100">
      {/* subtle structural grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-navy opacity-30" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <Container className="relative z-10 py-24 md:py-32">
        {/* ----- top region ----- */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand + social + newsletter */}
          <Reveal className="lg:col-span-5">
            <Logo light showText />

            <p className="mt-7 max-w-sm text-sm leading-relaxed text-paper-200/60">
              {site.supportingLine}
            </p>

            {/* social icon buttons */}
            <div className="mt-8 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.label}
                  className="group grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper-200/70 transition-all duration-500 ease-lux hover:border-gold-400/60 hover:text-gold-400"
                >
                  <Icon name={s.name} size={16} strokeWidth={1.4} />
                </a>
              ))}
            </div>

            <div className="mt-10 max-w-md">
              <Newsletter />
            </div>
          </Reveal>

          {/* Quick links */}
          <Reveal delay={0.05} className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/45">
              Navigate
            </h3>
            <ul className="mt-6 space-y-3.5">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="link-underline text-sm text-paper-200/75 transition-colors duration-300 hover:text-paper-100"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Products */}
          <Reveal delay={0.1} className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/45">
              Products
            </h3>
            <ul className="mt-6 space-y-3.5">
              {liveCategories.map((c) => (
                <li key={c.id}>
                  <a
                    href="#products"
                    className="link-underline text-sm text-paper-200/75 transition-colors duration-300 hover:text-paper-100"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.15} className="lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/45">
              Head Office
            </h3>

            <address className="mt-6 flex gap-3 not-italic">
              <span className="mt-0.5 shrink-0 text-teal-400">
                <Icon name="map-pin" size={16} strokeWidth={1.4} />
              </span>
              <span className="text-sm leading-relaxed text-paper-200/70">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </address>

            <div className="mt-6 space-y-3">
              <a
                href={site.phoneHref}
                className="group flex items-center gap-3 text-sm text-paper-200/75 transition-colors duration-300 hover:text-paper-100"
              >
                <span className="shrink-0 text-teal-400">
                  <Icon name="phone" size={15} strokeWidth={1.4} />
                </span>
                <span className="link-underline">{site.phone}</span>
              </a>
              <a
                href={site.emailHref}
                className="group flex items-center gap-3 text-sm text-paper-200/75 transition-colors duration-300 hover:text-paper-100"
              >
                <span className="shrink-0 text-teal-400">
                  <Icon name="mail" size={15} strokeWidth={1.4} />
                </span>
                <span className="link-underline">{site.email}</span>
              </a>
            </div>

            {/* trust chips */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {trustChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-paper-200/65"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ----- bottom bar ----- */}
        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-paper-200/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-eyebrow text-[10px] text-paper-200/40">
            Designed &amp; engineered as a premium corporate rebuild.
          </p>
        </div>
      </Container>
    </footer>
  )
}
