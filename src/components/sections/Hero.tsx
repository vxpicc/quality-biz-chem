'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SmartImage } from '@/components/ui/SmartImage'
import { Icon, type IconName } from '@/components/ui/Icon'
import { media } from '@/lib/media'
import { site } from '@/lib/site'

const LUX = [0.32, 0.72, 0, 1] as const

interface FloatCfg {
  name: IconName
  x: string
  y: string
  depth: number
  size: number
}

const float: FloatCfg[] = [
  { name: 'leaf', x: '8%', y: '24%', depth: 26, size: 30 },
  { name: 'sprout', x: '86%', y: '30%', depth: 40, size: 34 },
  { name: 'beaker', x: '14%', y: '72%', depth: 34, size: 28 },
  { name: 'globe', x: '90%', y: '68%', depth: 20, size: 32 },
]

function FloatingIcon({
  cfg,
  sx,
  sy,
  started,
}: {
  cfg: FloatCfg
  sx: ReturnType<typeof useSpring>
  sy: ReturnType<typeof useSpring>
  started: boolean
}) {
  const tx = useTransform(sx, (v) => v * -cfg.depth)
  const ty = useTransform(sy, (v) => v * -cfg.depth)
  return (
    <motion.div
      className="pointer-events-none absolute hidden text-teal-400/30 lg:block"
      style={{ left: cfg.x, top: cfg.y, x: tx, y: ty }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={started ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.2, ease: LUX, delay: 0.8 }}
    >
      <span className="animate-float block" style={{ animationDelay: `${cfg.depth * 40}ms` }}>
        <Icon name={cfg.name} size={cfg.size} strokeWidth={1.1} />
      </span>
    </motion.div>
  )
}

export function Hero() {
  const [started, setStarted] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  // mouse-depth parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })

  useEffect(() => {
    const start = () => setStarted(true)
    window.addEventListener('qbc:loaded', start)
    const t = setTimeout(start, 2700) // fallback if preloader event is missed
    return () => {
      window.removeEventListener('qbc:loaded', start)
      clearTimeout(t)
    }
  }, [])

  const onMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window
    mx.set((e.clientX / innerWidth - 0.5) * 2)
    my.set((e.clientY / innerHeight - 0.5) * 2)
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: LUX } },
  }

  const heroStats = [
    { v: '2010', l: 'Established' },
    { v: '55+', l: 'Products' },
    { v: 'Global', l: 'Export Reach' },
  ]

  return (
    <Section id="home" className="min-h-[100dvh] overflow-hidden bg-navy-950 text-paper-100">
      {/* ----- background ----- */}
      <div className="absolute inset-0" onMouseMove={onMove}>
        <SmartImage
          src={media.hero.poster}
          alt="Aerial view of a tractor working cultivated farmland"
          accent="leaf"
          eager
          className="absolute inset-0 h-full w-full"
        />
        {!videoFailed && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={media.hero.poster}
            onError={() => setVideoFailed(true)}
          >
            {media.hero.videos.map((v) => (
              <source key={v} src={v} type="video/mp4" />
            ))}
          </video>
        )}
        {/* cinematic dark gradient for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/55 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/30 to-transparent" />
        <div className="absolute inset-0 bg-grid-navy opacity-40" />
      </div>

      {/* ----- floating agricultural icons ----- */}
      {float.map((f) => (
        <FloatingIcon key={f.name} cfg={f} sx={sx} sy={sy} started={started} />
      ))}

      {/* ----- content (left-anchored editorial column) ----- */}
      <Container className="relative z-10 flex min-h-[100dvh] flex-col items-start justify-center pb-28 pt-36">
        <motion.div variants={container} initial="hidden" animate={started ? 'show' : 'hidden'} className="max-w-2xl">
          <motion.div variants={item}>
            <span className="eyebrow eyebrow-dark">
              <span className="eyebrow-dot" />
              Est. {site.established} · Mumbai, India · Worldwide Export
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 h-display text-[clamp(2.6rem,7vw,5.5rem)] text-paper-100"
          >
            Quality Biz Chem
            <span className="block text-teal-400">India Pvt. Ltd.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl font-editorial text-xl italic leading-relaxed text-paper-200/85 sm:text-2xl"
          >
            {site.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-paper-200/65">
            A trusted international supplier of insecticides, fungicides, herbicides, fumigants and
            intermediates — sourced only from recognized manufacturers and delivered to buyers across
            the globe.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="#products" variant="gold" icon="arrow-up-right">
              Explore Products
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost-light" icon="send">
              Request a Quote
            </MagneticButton>
          </motion.div>

          {/* animated statistics */}
          <motion.div
            variants={item}
            className="mt-14 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-8"
          >
            {heroStats.map((s) => (
              <div key={s.l}>
                <div className="font-serif text-3xl font-light text-paper-100">{s.v}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-eyebrow text-paper-200/55">
                  {s.l}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to explore"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-paper-200/60 transition-colors hover:text-paper-100"
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span className="font-mono text-[9px] uppercase tracking-eyebrow">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/25 pt-1.5">
          <span className="h-1.5 w-1 animate-float rounded-full bg-teal-400" />
        </span>
      </motion.a>
    </Section>
  )
}
