'use client'

import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Icon, type IconName } from '@/components/ui/Icon'
import { specializations } from '@/lib/products'

const LUX = [0.32, 0.72, 0, 1] as const

type Accent = 'teal' | 'leaf' | 'gold' | 'navy'

interface SpecMeta {
  icon: IconName
  accent: Accent
  /** lg column span within the 6-col bento grid. */
  span: string
}

// Map each specialization (by title) to a sensible icon, accent + bento span.
// One wide lead card, the rest mixed — asymmetric, single column < lg.
const meta: Record<string, SpecMeta> = {
  'Technical Grade Products': { icon: 'beaker', accent: 'teal', span: 'lg:col-span-4' },
  'Custom Formulations': { icon: 'box', accent: 'gold', span: 'lg:col-span-2' },
  'Combination Products': { icon: 'shield-check', accent: 'leaf', span: 'lg:col-span-2' },
  'Spray Pumps': { icon: 'truck', accent: 'navy', span: 'lg:col-span-2' },
  'Packing Materials': { icon: 'ship', accent: 'gold', span: 'lg:col-span-2' },
  'Bio Products': { icon: 'sprout', accent: 'leaf', span: 'lg:col-span-4' },
}

const accentRing: Record<Accent, string> = {
  teal: 'text-teal-600 ring-teal-600/15 bg-teal-600/[0.06]',
  leaf: 'text-leaf-600 ring-leaf-600/15 bg-leaf-600/[0.06]',
  gold: 'text-gold-600 ring-gold-500/20 bg-gold-500/[0.08]',
  navy: 'text-navy-700 ring-navy-900/12 bg-navy-900/[0.05]',
}

const accentLine: Record<Accent, string> = {
  teal: 'bg-teal-600',
  leaf: 'bg-leaf-600',
  gold: 'bg-gold-500',
  navy: 'bg-navy-700',
}

const card = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: LUX } },
}

function SpecCard({
  title,
  body,
  index,
}: {
  title: string
  body: string
  index: number
}) {
  const m = meta[title] ?? { icon: 'box', accent: 'teal', span: 'lg:col-span-2' }

  return (
    <motion.article
      variants={card}
      className={`card-shell group relative transition-transform duration-500 ease-lux hover:-translate-y-1.5 ${m.span}`}
    >
      <div className="card-core relative flex h-full flex-col overflow-hidden p-8 md:p-9">
        {/* accent line — sweeps in on hover */}
        <span
          className={`absolute left-0 top-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-lux group-hover:scale-x-100 ${accentLine[m.accent]}`}
        />

        {/* thin-line icon in an accent circle */}
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-full ring-1 transition-transform duration-500 ease-lux group-hover:scale-105 ${accentRing[m.accent]}`}
        >
          <Icon name={m.icon} size={26} strokeWidth={1.3} />
        </span>

        <span className="mt-7 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500/70">
          {String(index + 1).padStart(2, '0')}
        </span>

        <h3 className="mt-3 font-serif text-2xl font-light leading-tight tracking-[-0.01em] text-navy-900">
          {title}
        </h3>

        <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-ink-500 text-pretty">
          {body}
        </p>
      </div>
    </motion.article>
  )
}

export function Specialization() {
  return (
    <Section id="specialization" className="overflow-hidden bg-paper-200 py-24 md:py-32">
      {/* faint engineering grid for corporate texture */}
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-50" />

      <Container className="relative">
        <SectionHeading
          eyebrow="We Specialize In"
          title={
            <>
              Beyond product — a <span className="text-teal-600">complete export solution</span>.
            </>
          }
          intro="From high-purity technical actives to custom formulations, packaging and application equipment, we deliver every layer of an agrochemical export programme — engineered to each buyer's market."
        />

        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
          className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-6"
        >
          {specializations.map((s, i) => (
            <SpecCard key={s.title} title={s.title} body={s.body} index={i} />
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}
