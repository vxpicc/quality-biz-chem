'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SmartImage } from '@/components/ui/SmartImage'
import { Icon, type IconName } from '@/components/ui/Icon'
import { media } from '@/lib/media'
import { site } from '@/lib/site'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

const LUX = [0.32, 0.72, 0, 1] as const

/* ---------- key-point rows (left column) ---------- */
interface KeyPoint {
  icon: IconName
  title: string
  body: string
}

const keyPoints: KeyPoint[] = [
  {
    icon: 'shield-check',
    title: 'Sourced only from recognized manufacturers',
    body: 'Every consignment is procured through established, reputable producers — never grey-market supply.',
  },
  {
    icon: 'beaker',
    title: 'In-house quality assurance',
    body: 'Specification, documentation and pre-shipment checks are managed by our own quality team.',
  },
  {
    icon: 'ship',
    title: 'Deep export & registration expertise',
    body: 'Years of cross-border experience navigating documentation, compliance and on-time delivery.',
  },
  {
    icon: 'leaf',
    title: 'A genuine one-stop range',
    body: 'Insecticides, fungicides, herbicides, fumigants and intermediates — under a single trusted partner.',
  },
]

/* ---------- milestones (honest company history) ---------- */
interface Milestone {
  year: string
  label: string
}

const milestones: Milestone[] = [
  { year: '2010', label: 'Founded in Mumbai' },
  { year: '2023', label: 'International awards in Dubai & New Delhi' },
  { year: '2024', label: 'ISO 9001:2015 certified' },
  { year: '2025', label: 'ET MSME Top Exporter of the Year' },
  { year: 'Today', label: '55+ products exported worldwide' },
]

export function About() {
  return (
    <Section id="about" className="overflow-hidden bg-paper-100 py-24 md:py-32">
      {/* faint editorial grid behind the whole section */}
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-[0.55]" aria-hidden="true" />

      <Container className="relative">
        {/* ============== SPLIT SCREEN ============== */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* ---------- LEFT: narrative ---------- */}
          <div>
            <SectionHeading
              eyebrow="About Quality Biz Chem"
              title={
                <>
                  A one-stop partner for agrochemical supply,{' '}
                  <span className="text-teal-600">since 2010</span>.
                </>
              }
              intro="From our head office in Mumbai, we connect a global customer base to dependable agrochemical supply — backed by recognized manufacturers, in-house quality assurance and genuine export expertise."
            />

            <Reveal delay={0.05} className="mt-8 space-y-5">
              <p className="font-editorial text-xl italic leading-relaxed text-ink-700">
                Established in {site.established}, Quality Biz Chem has grown into a trusted bridge
                between India&rsquo;s agrochemical industry and buyers across the world.
              </p>
              <p className="text-base leading-relaxed text-ink-500 text-pretty">
                Operating from our head office in Kandivali (East), Mumbai, we serve a global
                customer base with a carefully curated portfolio. {site.supportingLine} Each
                product moves through our own quality-assurance process before it ships, so what
                arrives at port is exactly what was specified.
              </p>
              <p className="text-base leading-relaxed text-ink-500 text-pretty">
                Backed by deep export experience, we offer a true one-stop range across
                insecticides, fungicides, herbicides, fumigants and intermediates — making us the
                single, reliable point of contact our customers return to.
              </p>
            </Reveal>

            {/* key-point rows */}
            <div className="mt-10 space-y-px overflow-hidden rounded-3xl border border-ink-900/[0.07] bg-white/40">
              {keyPoints.map((k, i) => (
                <Reveal
                  key={k.title}
                  delay={0.08 + i * 0.06}
                  y={18}
                  className="group flex items-start gap-4 border-b border-ink-900/[0.06] bg-paper-100/40 px-5 py-4 last:border-b-0 transition-colors duration-500 ease-lux hover:bg-white/70"
                >
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf-700/10 text-leaf-700 transition-transform duration-500 ease-lux group-hover:scale-110">
                    <Icon name={k.icon} size={17} strokeWidth={1.4} />
                  </span>
                  <span>
                    <span className="block font-serif text-lg font-light leading-snug text-navy-900">
                      {k.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-500">
                      {k.body}
                    </span>
                  </span>
                </Reveal>
              ))}
            </div>

            {/* CTAs */}
            <Reveal delay={0.12} className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href="#products" variant="primary" icon="arrow-up-right">
                Explore Products
              </MagneticButton>
              <MagneticButton href="#contact" variant="ghost" icon="send">
                Talk to Our Team
              </MagneticButton>
            </Reveal>
          </div>

          {/* ---------- RIGHT: framed imagery + stat ---------- */}
          <Reveal delay={0.1} y={34} className="relative">
            {/* primary framed image (double-bezel) */}
            <div className="card-shell">
              <div className="card-core overflow-hidden">
                <SmartImage
                  src={media.images.aboutPrimary}
                  alt="Aerial view of cultivated agricultural farmland"
                  accent="leaf"
                  className="aspect-[4/5] w-full rounded-[inherit]"
                  imgClassName="transition-transform duration-[1.6s] ease-lux hover:scale-[1.04]"
                />
              </div>
            </div>

            {/* overlapping secondary image */}
            <div className="absolute -bottom-10 -left-6 hidden w-44 sm:block lg:-left-12 lg:w-52">
              <div className="card-shell">
                <div className="card-core overflow-hidden">
                  <SmartImage
                    src={media.images.aboutSecondary}
                    alt="Close detail of a healthy wheat crop"
                    accent="gold"
                    className="aspect-square w-full rounded-[inherit]"
                  />
                </div>
              </div>
            </div>

            {/* floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, ease: LUX, delay: 0.45 }}
              className="absolute -right-3 -top-6 w-40 lg:-right-8 lg:w-44"
            >
              <div className="card-shell shadow-lift">
                <div className="card-core px-5 py-4">
                  <div className="font-serif text-4xl font-light leading-none text-navy-900">
                    16<span className="text-teal-600">+</span>
                  </div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
                    Years of Export
                  </div>
                </div>
              </div>
            </motion.div>

            {/* secondary floating stat — products */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, ease: LUX, delay: 0.6 }}
              className="absolute -bottom-8 right-4 w-36 lg:right-8 lg:w-40"
            >
              <div className="card-shell shadow-lift">
                <div className="card-core px-5 py-4">
                  <div className="font-serif text-3xl font-light leading-none text-navy-900">
                    55<span className="text-leaf-700">+</span>
                  </div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
                    Products Exported
                  </div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* ============== TIMELINE ============== */}
        <Timeline />
      </Container>
    </Section>
  )
}

/* ============================================================
   Milestone timeline — connecting line draws as it enters view
   (GSAP ScrollTrigger scrubs scaleX horizontally on md+, scaleY
   vertically on mobile). Nodes reveal staggered via framer.
   ============================================================ */
function Timeline() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const lineHRef = useRef<HTMLDivElement>(null)
  const lineVRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    if (prefersReducedMotion()) {
      if (lineHRef.current) lineHRef.current.style.transform = 'scaleX(1)'
      if (lineVRef.current) lineVRef.current.style.transform = 'scaleY(1)'
      return
    }

    const ctx = gsap.context(() => {
      const desktop = window.matchMedia('(min-width: 768px)').matches
      const target = desktop ? lineHRef.current : lineVRef.current
      const prop = desktop ? 'scaleX' : 'scaleY'
      if (!target) return

      gsap.fromTo(
        target,
        { [prop]: 0 },
        {
          [prop]: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top 78%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      )
    }, wrap)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrapRef} className="mt-24 md:mt-32">
      <Reveal>
        <div className="mb-12 flex items-end justify-between gap-6">
          <h3 className="h-section text-navy-900">
            A record of <span className="text-teal-600">measured growth</span>.
          </h3>
          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500 sm:block">
            {site.established} &mdash; Today
          </span>
        </div>
      </Reveal>

      <div className="relative">
        {/* ---- desktop: horizontal track ---- */}
        <div className="absolute left-0 right-0 top-[14px] hidden md:block">
          <div className="h-px w-full bg-ink-900/10" />
          <div
            ref={lineHRef}
            className="absolute left-0 top-0 h-px w-full origin-left bg-gradient-to-r from-teal-600 via-leaf-700 to-gold-500"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* ---- mobile: vertical track ---- */}
        <div className="absolute bottom-0 left-[14px] top-0 md:hidden">
          <div className="h-full w-px bg-ink-900/10" />
          <div
            ref={lineVRef}
            className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-teal-600 via-leaf-700 to-gold-500"
            style={{ transform: 'scaleY(0)' }}
          />
        </div>

        {/* ---- nodes ---- */}
        <ol className="relative grid gap-8 md:grid-cols-5 md:gap-5">
          {milestones.map((m, i) => (
            <Reveal
              key={m.year}
              delay={i * 0.1}
              y={22}
              className="relative pl-12 md:pl-0 md:pt-12"
            >
              {/* node dot */}
              <span className="absolute left-0 top-[6px] grid h-7 w-7 place-items-center rounded-full border border-ink-900/10 bg-paper-100 shadow-soft md:left-0 md:top-0">
                <span className="h-2 w-2 rounded-full bg-teal-600" />
              </span>

              <div className="card-shell">
                <div className="card-core px-5 py-5">
                  <div className="font-serif text-3xl font-light leading-none text-navy-900">
                    {m.year}
                  </div>
                  <div className="mt-3 text-sm leading-relaxed text-ink-500 text-pretty">
                    {m.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  )
}
