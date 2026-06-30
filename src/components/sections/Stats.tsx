'use client'

import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Counter } from '@/components/ui/Counter'
import { stats, type Stat } from '@/lib/highlights'

/**
 * Stats — a compact dark "By the Numbers" band.
 * Four figures sit in a row, divided by hairlines, each one a large
 * serif numeral (animated Counter where we have a number, or a static
 * display word like "Global") over a mono label and a quiet sub line.
 */

function StatBlock({ stat }: { stat: Stat }) {
  return (
    <div className="px-2 py-2 text-center sm:px-6 sm:text-left">
      {stat.value !== null ? (
        <Counter
          value={stat.value}
          prefix={stat.prefix}
          suffix={stat.suffix}
          className="block font-serif text-5xl font-light leading-none tracking-tight text-paper-100 md:text-6xl"
        />
      ) : (
        <span className="block font-serif text-5xl font-light leading-none tracking-tight text-paper-100 md:text-6xl">
          {stat.display}
        </span>
      )}

      <span className="mt-5 block font-mono text-[10px] uppercase tracking-eyebrow text-teal-400">
        {stat.label}
      </span>

      <span className="mt-2 block text-sm leading-relaxed text-paper-100/60">{stat.sub}</span>
    </div>
  )
}

export function Stats() {
  return (
    <Section className="relative overflow-hidden bg-navy-950 py-24 text-paper-100 md:py-32">
      {/* engraved navy grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid-navy opacity-40" />

      <Container className="relative z-10">
        <Reveal className="flex justify-center">
          <span className="eyebrow eyebrow-dark">
            <span className="eyebrow-dot" />
            By the Numbers
          </span>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-y-12 md:mt-16 md:grid-cols-4 md:gap-y-0">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.1}
              className={[
                'border-white/10',
                // hairline dividers between columns / rows
                i % 2 === 1 ? 'border-l' : '',
                'md:border-l',
                i === 0 ? 'md:border-l-0' : '',
                i >= 2 ? 'border-t md:border-t-0' : '',
              ].join(' ')}
            >
              <StatBlock stat={stat} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
