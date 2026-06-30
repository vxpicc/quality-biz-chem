'use client'

import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Icon } from '@/components/ui/Icon'
import { features, type Feature } from '@/lib/highlights'

// Per-accent palette so each card carries its own tinted identity while
// staying inside the corporate token system (no neon, no glow).
interface AccentTokens {
  /** icon circle tint */
  tint: string
  /** icon glyph colour */
  glyph: string
  /** top hairline that animates in on hover */
  line: string
  /** ring colour revealed on hover */
  ring: string
  /** index numeral colour */
  index: string
}

const ACCENT: Record<Feature['accent'], AccentTokens> = {
  teal: {
    tint: 'bg-teal-600/10',
    glyph: 'text-teal-600',
    line: 'bg-teal-600',
    ring: 'group-hover:ring-teal-600/25',
    index: 'text-teal-600/40',
  },
  leaf: {
    tint: 'bg-leaf-600/10',
    glyph: 'text-leaf-600',
    line: 'bg-leaf-600',
    ring: 'group-hover:ring-leaf-600/25',
    index: 'text-leaf-600/40',
  },
  gold: {
    tint: 'bg-gold-500/12',
    glyph: 'text-gold-600',
    line: 'bg-gold-500',
    ring: 'group-hover:ring-gold-500/30',
    index: 'text-gold-500/45',
  },
  navy: {
    tint: 'bg-navy-900/[0.07]',
    glyph: 'text-navy-800',
    line: 'bg-navy-900',
    ring: 'group-hover:ring-navy-900/20',
    index: 'text-navy-900/30',
  },
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const accent = ACCENT[feature.accent]
  const numeral = String(index + 1).padStart(2, '0')

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div className="card-shell group h-full transition-[transform,box-shadow] duration-500 ease-lux hover:-translate-y-1.5 hover:shadow-lift">
        <div
          className={`card-core relative h-full overflow-hidden p-8 ring-1 ring-ink-900/[0.04] transition-[box-shadow] duration-500 ease-lux ${accent.ring}`}
        >
          {/* accent top-line — scales in from the left on hover */}
          <span
            className={`absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-lux group-hover:scale-x-100 ${accent.line}`}
          />

          {/* icon circle + index numeral */}
          <div className="flex items-start justify-between">
            <span
              className={`flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-500 ease-lux group-hover:scale-105 ${accent.tint} ${accent.glyph}`}
            >
              <Icon name={feature.icon} size={30} strokeWidth={1.2} />
            </span>
            <span
              className={`font-mono text-2xl font-light leading-none tracking-tight ${accent.index}`}
            >
              {numeral}
            </span>
          </div>

          <h3 className="mt-8 font-serif text-xl font-light leading-tight tracking-[-0.01em] text-navy-900">
            {feature.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-ink-500 text-pretty">{feature.body}</p>
        </div>
      </div>
    </Reveal>
  )
}

export function WhyChooseUs() {
  return (
    <Section id="why-choose-us" className="bg-paper-100 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-60" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              Four reasons buyers across the world{' '}
              <span className="text-teal-600">rely on us</span>.
            </>
          }
          intro="From sourcing and quality control to packaging and delivery, every step is handled with the diligence international buyers expect — built on sixteen years of dependable export experience."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2 md:gap-7 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
