'use client'

import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Counter } from '@/components/ui/Counter'
import { Marquee } from '@/components/ui/Marquee'
import { Icon, type IconName } from '@/components/ui/Icon'
import { WorldMap } from '@/components/WorldMap'
import { exportCapabilities, exportRegions } from '@/lib/highlights'

// Pair each honest capability with a fitting line icon (order matches data).
const CAPABILITY_ICONS: IconName[] = ['globe', 'truck', 'ship', 'shield-check']

export function GlobalExport() {
  return (
    <Section id="export" className="overflow-hidden bg-navy-950 py-24 text-paper-100 md:py-32">
      {/* subtle navy grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid-navy opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950 via-transparent to-navy-950" />

      <Container className="relative z-10">
        <SectionHeading
          dark
          eyebrow="Global Reach"
          title={
            <>
              A trusted presence in markets{' '}
              <span className="text-teal-400">across the world</span>.
            </>
          }
          intro="From our base in Mumbai we coordinate documentation, freight and compliance so that agrochemicals from recognized manufacturers arrive — on schedule and correctly labelled — wherever our buyers operate."
        />

        {/* ----- map (hero) + capability rail ----- */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* world map */}
          <Reveal className="lg:col-span-8" y={32}>
            <div className="card-shell-dark h-full">
              <div className="card-core-dark relative overflow-hidden px-4 py-6 sm:px-6 sm:py-8">
                <WorldMap />

                {/* legend */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/55">
                  <span className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-gold-400" />
                    Mumbai · Head Office
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-teal-400" />
                    Key export markets
                  </span>
                  <span className="hidden items-center gap-2 sm:flex">
                    <span className="inline-block h-px w-6 bg-gradient-to-r from-gold-400 to-teal-400" />
                    Active trade routes
                  </span>
                </div>

                {/* stat strip beneath the map */}
                <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4">
                  {[
                    { value: 8, suffix: '', label: 'Regions Served' },
                    { value: 55, suffix: '+', label: 'Products' },
                    { value: 16, suffix: '+', label: 'Years Exporting' },
                    { value: null as number | null, display: 'Global', label: 'Footprint' },
                  ].map((s) => (
                    <div key={s.label} className="bg-navy-900 px-4 py-5 text-center">
                      <div className="font-serif text-2xl font-light text-paper-100 sm:text-3xl">
                        {s.value === null ? (
                          s.display
                        ) : (
                          <Counter value={s.value} suffix={s.suffix} />
                        )}
                      </div>
                      <div className="mt-1.5 font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/55">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* capability cards */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            {exportCapabilities.map((cap, i) => (
              <Reveal key={cap.label} delay={i * 0.08} y={28}>
                <div className="card-shell-dark h-full">
                  <div className="card-core-dark flex h-full items-start gap-4 px-5 py-5">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-600/15 text-teal-400 ring-1 ring-teal-400/20">
                      <Icon name={CAPABILITY_ICONS[i] ?? 'globe'} size={20} strokeWidth={1.3} />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-light leading-tight text-paper-100">
                        {cap.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-paper-200/65">{cap.body}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ----- regional coverage chips ----- */}
        <Reveal className="mt-10" y={20}>
          <div className="flex flex-wrap gap-2.5">
            {exportRegions.map((r) => (
              <span
                key={r.name}
                className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-paper-200/75 backdrop-blur transition-colors duration-500 ease-lux hover:border-teal-400/40 hover:text-paper-100"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400/70" />
                <span className="font-medium">{r.name}</span>
                <span className="font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/40">
                  {r.markets.join(' · ')}
                </span>
              </span>
            ))}
          </div>
        </Reveal>
      </Container>

      {/* ----- region marquee ----- */}
      <Reveal className="mt-16 md:mt-20" y={0} blur={false}>
        <div className="border-y border-white/10 py-5">
          <Marquee>
            {exportRegions.map((r) => (
              <span key={r.name} className="flex items-center">
                <span className="font-mono text-[11px] uppercase tracking-eyebrow text-paper-200/45">
                  {r.name}
                </span>
                <span className="mx-8 inline-block h-1 w-1 rounded-full bg-gold-500/60" />
              </span>
            ))}
          </Marquee>
        </div>
      </Reveal>
    </Section>
  )
}
