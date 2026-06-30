'use client'

import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Icon } from '@/components/ui/Icon'
import { SmartImage } from '@/components/ui/SmartImage'
import { directors, type Director } from '@/lib/directors'

const LUX = [0.32, 0.72, 0, 1] as const

/** Render a bio with its key phrases emphasised in the brand accent. */
function renderBio(bio: string, highlights: string[]) {
  if (!highlights.length) return bio
  const sorted = [...highlights].sort((a, b) => b.length - a.length)
  const escaped = sorted.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')
  return bio.split(re).map((part, i) =>
    sorted.some((h) => h.toLowerCase() === part.toLowerCase()) ? (
      <strong key={i} className="font-semibold text-teal-400">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

/** Monogram avatar: serif initials inside a gold/teal gradient ring (photo fallback). */
function DirectorAvatar({ director }: { director: Director }) {
  if (director.photo) {
    return (
      <div className="rounded-full bg-gradient-to-br from-gold-400 via-teal-600 to-navy-700 p-[2px]">
        <SmartImage
          src={director.photo}
          alt={director.name}
          accent="navy"
          className="h-24 w-24 rounded-full sm:h-28 sm:w-28"
          imgClassName="rounded-full"
        />
      </div>
    )
  }

  return (
    <div className="rounded-full bg-gradient-to-br from-gold-400 via-teal-600 to-navy-700 p-[2px] shadow-soft">
      <div className="grid h-24 w-24 place-items-center rounded-full bg-navy-900 sm:h-28 sm:w-28">
        <span className="font-serif text-3xl font-light tracking-tight text-paper-100 sm:text-4xl">
          {director.initials}
        </span>
      </div>
    </div>
  )
}

/** A single luxurious dark double-bezel profile card. */
function DirectorCard({ director, index }: { director: Director; index: number }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.55, ease: LUX }}
        className="card-shell-dark group h-full transition-shadow duration-500 ease-lux hover:shadow-lift"
      >
        <div className="card-core-dark flex h-full flex-col gap-8 p-8 sm:p-10 lg:p-12">
          {/* ---- header: avatar + identity ---- */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <DirectorAvatar director={director} />
            <div>
              <h3 className="font-serif text-2xl font-light tracking-tight text-paper-100 sm:text-3xl">
                {director.name}
              </h3>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-eyebrow text-teal-400">
                {director.role} · {director.experience}
              </p>
            </div>
          </div>

          <div className="hairline border-t border-white/10" />

          {/* ---- biography ---- */}
          <p className="text-base leading-relaxed text-paper-200/70 text-pretty">
            {renderBio(director.bio, director.highlights)}
          </p>

          {/* ---- expertise chips ---- */}
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/45">
              Areas of Expertise
            </p>
            <ul className="flex flex-wrap gap-2">
              {director.expertise.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-paper-200/75 transition-colors duration-500 ease-lux group-hover:border-white/25"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* ---- contact rows ---- */}
          <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-7">
            <a
              href={director.emailHref}
              className="group/row flex items-center gap-3 text-sm text-paper-200/75 transition-colors duration-500 ease-lux hover:text-gold-400"
            >
              <span className="text-paper-200/45 transition-colors duration-500 ease-lux group-hover/row:text-gold-400">
                <Icon name="mail" size={17} />
              </span>
              <span className="link-underline">{director.email}</span>
            </a>
            <a
              href={director.phoneHref}
              className="group/row flex items-center gap-3 text-sm text-paper-200/75 transition-colors duration-500 ease-lux hover:text-gold-400"
            >
              <span className="text-paper-200/45 transition-colors duration-500 ease-lux group-hover/row:text-gold-400">
                <Icon name="phone" size={17} />
              </span>
              <span className="link-underline">{director.phone}</span>
            </a>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export function BoardOfDirectors() {
  return (
    <Section id="board" className="overflow-hidden bg-navy-900 py-24 text-paper-100 md:py-32">
      {/* subtle navy grid texture */}
      <div className="pointer-events-none absolute inset-0 bg-grid-navy opacity-40" />

      <Container className="relative z-10">
        <SectionHeading
          dark
          eyebrow="Board of Directors"
          title={
            <>
              Led by decades of <span className="text-teal-400">agrochemical expertise</span>.
            </>
          }
          intro="The leadership behind Quality Biz Chem brings together generations of hands-on experience across global sales, quality control, regulatory registration and worldwide logistics — the foundation of every shipment we promise."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:mt-20 lg:grid-cols-2 lg:gap-10">
          {directors.map((director, i) => (
            <DirectorCard key={director.name} director={director} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  )
}
