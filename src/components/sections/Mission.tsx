'use client'

import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Icon, type IconName } from '@/components/ui/Icon'
import { SmartImage } from '@/components/ui/SmartImage'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { media } from '@/lib/media'
import { site } from '@/lib/site'

const LUX = [0.32, 0.72, 0, 1] as const

interface Pillar {
  icon: IconName
  label: string
  line: string
}

// Mission pillars — honest, drawn from the company brief.
const pillars: Pillar[] = [
  { icon: 'sprout', label: 'Help farmers thrive', line: 'Putting growers first in everything we supply.' },
  { icon: 'leaf', label: 'Improve crop yield', line: 'Inputs that help every acre produce more.' },
  { icon: 'shield', label: 'Protect crops', line: 'Guarding harvests from pests and disease.' },
  { icon: 'check', label: 'Raise produce quality', line: 'Healthier crops that command better value.' },
  { icon: 'shield-check', label: 'Reduce losses', line: 'Cutting avoidable agricultural waste season after season.' },
  { icon: 'box', label: 'Competitive pricing', line: 'Fair, transparent value across every order.' },
  { icon: 'headset', label: 'Long-term relationships', line: 'Partnerships built to last well beyond a sale.' },
]

function PillarCard({ pillar, index }: { pillar: Pillar; index: number }) {
  return (
    <motion.div
      className="card-shell-dark group h-full"
      initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: LUX, delay: index * 0.08 }}
    >
      <div className="card-core-dark flex h-full flex-col gap-4 p-7 transition-[background-color,box-shadow] duration-500 ease-lux group-hover:bg-navy-700 group-hover:ring-white/15">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-teal-400 transition-colors duration-500 ease-lux group-hover:border-teal-400/40 group-hover:bg-teal-400/[0.08]">
          <Icon name={pillar.icon} size={22} strokeWidth={1.3} />
        </span>
        <div>
          <h3 className="font-serif text-xl font-light leading-snug tracking-tight text-paper-100">
            {pillar.label}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-paper-200/60">{pillar.line}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function Mission() {
  return (
    <Section id="mission" className="overflow-hidden bg-navy-950 py-24 text-paper-100 md:py-32">
      {/* ----- faint background image under a heavy navy gradient ----- */}
      <div className="absolute inset-0">
        <SmartImage
          src={media.images.mission}
          alt="Rows of cultivated crops stretching to the horizon"
          accent="navy"
          className="absolute inset-0 h-full w-full opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-950/85 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-navy-950/90" />
        <div className="absolute inset-0 bg-grid-navy opacity-40" />
      </div>

      <Container className="relative z-10">
        {/* ----- pull-quote ----- */}
        <Reveal className="mx-auto max-w-4xl text-center">
          <Eyebrow dark>Our Mission</Eyebrow>

          <span className="mt-10 inline-flex text-gold-500/90">
            <Icon name="quote" size={52} strokeWidth={1.1} />
          </span>

          <blockquote className="mt-6 h-display text-[clamp(2.2rem,6vw,4.6rem)] text-balance text-paper-100">
            {site.motto}
          </blockquote>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-paper-200/65">
            {site.supportingLine} Everything we do is measured against a single standard — the lasting
            success of the customers and growers we serve.
          </p>
        </Reveal>

        {/* ----- mission pillars ----- */}
        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.label} pillar={pillar} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
