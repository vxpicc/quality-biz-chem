'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Lightbox } from '@/components/ui/Lightbox'
import { SmartImage } from '@/components/ui/SmartImage'
import { Icon, type IconName } from '@/components/ui/Icon'
import { awards, achievementsBanner, type Award } from '@/lib/awards'

const LUX = [0.32, 0.72, 0, 1] as const

/** Map an award's `kind` to the matching line icon. */
const kindIcon: Record<Award['kind'], IconName> = {
  trophy: 'trophy',
  certificate: 'certificate',
  medal: 'medal',
  globe: 'globe',
}

/**
 * A single framed achievement card: real photo with hover-zoom, opening the
 * full citation in a lightbox. Extracted so motion props stay out of .map().
 */
function AchievementCard({
  award,
  index,
  onOpen,
}: {
  award: Award
  index: number
  onOpen: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`View achievement: ${award.title}`}
      className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-100"
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: LUX, delay: index * 0.08 }}
    >
      <div className="card-shell h-full transition-all duration-700 ease-lux group-hover:-translate-y-1.5 group-hover:shadow-lift">
        <div className="card-core overflow-hidden">
          {/* framed photo with hover zoom */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-t-[calc(2rem-0.375rem)] bg-navy-900">
            <SmartImage
              src={award.image}
              alt={`${award.title} — ${award.org}`}
              accent={award.accent}
              className="absolute inset-0 h-full w-full"
              imgClassName="object-contain transition-transform duration-[900ms] ease-lux group-hover:scale-[1.06]"
            />
            {/* soft top vignette + gold frame */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold-500/25" />
            {/* year badge */}
            <span className="absolute right-4 top-4 rounded-full bg-navy-950/70 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-gold-300 backdrop-blur">
              {award.year}
            </span>
          </div>

          {/* caption */}
          <div className="flex flex-col p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-gold-500/40 bg-gold-500/[0.07] text-gold-600">
                <Icon name={kindIcon[award.kind]} size={15} strokeWidth={1.4} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
                {award.org}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-xl font-light leading-snug tracking-[-0.01em] text-navy-900 text-balance">
              {award.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ink-500 text-pretty">{award.teaser}</p>

            <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-eyebrow text-navy-900">
              View Achievement
              <span className="grid h-7 w-7 place-items-center rounded-full border border-ink-900/15 transition-all duration-500 ease-lux group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-navy-900">
                <Icon name="arrow-up-right" size={13} />
              </span>
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  )
}

export function Achievements() {
  const [active, setActive] = useState<Award | null>(null)

  return (
    <Section id="achievements" className="overflow-hidden bg-paper-100 py-24 md:py-32">
      {/* faint engraved field behind the whole cabinet */}
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-[0.55]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <Container className="relative">
        {/* banner lead */}
        <Reveal>
          <p className="font-editorial text-xl italic leading-relaxed text-gold-600 sm:text-2xl">
            {achievementsBanner}
          </p>
        </Reveal>

        <SectionHeading
          className="mt-5"
          eyebrow="Achievements & Certifications"
          title={
            <>
              Recognition that reflects our <span className="text-gold-600">standards</span>.
            </>
          }
          intro="Four honours we are most proud of — a national export award, an internationally recognised quality certification, and international recognition for our directors. Select any to read the full citation."
        />

        {/* framed gallery */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-4">
          {awards.map((award, i) => (
            <AchievementCard
              key={`${award.year}-${award.title}`}
              award={award}
              index={i}
              onOpen={() => setActive(award)}
            />
          ))}
        </div>
      </Container>

      {/* full citation + photo */}
      <Lightbox open={active !== null} onClose={() => setActive(null)}>
        {active && (
          <div className="card-shell">
            <div
              data-lenis-prevent
              className="card-core max-h-[85vh] overflow-y-auto overflow-x-hidden"
            >
              <div className="grid md:grid-cols-2">
                {/* photo */}
                <div className="relative min-h-[16rem] overflow-hidden rounded-t-[calc(2rem-0.375rem)] bg-navy-900 md:rounded-l-[calc(2rem-0.375rem)] md:rounded-tr-none">
                  <SmartImage
                    src={active.image}
                    alt={`${active.title} — ${active.org}`}
                    accent={active.accent}
                    eager
                    className="absolute inset-0 h-full w-full"
                    imgClassName="object-contain p-4"
                  />
                  <div className="pointer-events-none absolute inset-4 rounded-xl border border-gold-500/25" />
                </div>

                {/* citation */}
                <div className="relative overflow-hidden p-8 sm:p-10">
                  <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-50" />
                  <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(182,138,62,0.16),transparent_70%)]" />

                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <motion.span
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.6, ease: LUX, delay: 0.1 }}
                        className="grid h-12 w-12 place-items-center rounded-full border border-gold-500/45 bg-gold-500/[0.08] text-gold-600 shadow-soft"
                      >
                        <Icon name={kindIcon[active.kind]} size={22} strokeWidth={1.3} />
                      </motion.span>
                      <span className="font-serif text-4xl font-light leading-none text-navy-900/90">
                        {active.year}
                      </span>
                    </div>

                    <p className="mt-6 font-mono text-[10px] uppercase tracking-eyebrow text-gold-600">
                      {active.org}
                    </p>

                    <h3 className="mt-3 font-serif text-2xl font-light leading-tight tracking-[-0.015em] text-navy-900 text-balance sm:text-3xl">
                      {active.title}
                    </h3>

                    <div className="mt-5 flex w-20 items-center gap-2">
                      <span className="h-px flex-1 bg-ink-900/10" />
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                    </div>

                    <p className="mt-5 text-[15px] leading-relaxed text-ink-700 text-pretty">
                      {active.detail}
                    </p>

                    {active.recipient && (
                      <div className="mt-7 border-t border-ink-900/10 pt-5">
                        <p className="font-mono text-[9px] uppercase tracking-eyebrow text-gold-600">
                          Awarded to
                        </p>
                        <p className="mt-2 font-editorial text-lg italic text-navy-900">
                          {active.recipient}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Lightbox>
    </Section>
  )
}
