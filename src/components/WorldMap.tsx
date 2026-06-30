'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { FeatureCollection, Geometry } from 'geojson'
import worldTopo from 'world-atlas/countries-110m.json'
import { exportOrigin, exportMarkets } from '@/lib/highlights'

const LUX = [0.32, 0.72, 0, 1] as const

// Equirectangular-free projection (Natural Earth) gives the premium, gently
// curved "annual report" world. The SAME projection places countries AND
// markers, so destinations always land exactly on their country.
const VB_W = 1000
const VB_H = 500

// Atlas country names for the markets we plot — used to tint the destination
// countries in the base map fill.
const HIGHLIGHT = new Set<string>([
  'India',
  'United States of America',
  'Brazil',
  'Mexico',
  'Germany',
  'Netherlands',
  'Nigeria',
  'Kenya',
  'South Africa',
  'United Arab Emirates',
  'Saudi Arabia',
  'Vietnam',
  'Indonesia',
  'China',
  'Australia',
])

type XY = [number, number]

/** Quadratic flight-path arc, bowed northward in proportion to its span. */
function arcPath([x1, y1]: XY, [x2, y2]: XY): string {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2
  const dist = Math.hypot(x2 - x1, y2 - y1)
  const lift = Math.min(170, 50 + dist * 0.3)
  return `M ${x1} ${y1} Q ${mx} ${my - lift} ${x2} ${y2}`
}

export function WorldMap() {
  const [hovered, setHovered] = useState<string | null>(null)

  const { countries, originXY, markets, arcs } = useMemo(() => {
    const fc = feature(
      worldTopo,
      worldTopo.objects.countries,
    ) as unknown as FeatureCollection<Geometry, { name?: string }>

    const feats = fc.features.filter((f) => f.properties?.name !== 'Antarctica')

    const projection = geoNaturalEarth1().fitSize(
      [VB_W, VB_H],
      { type: 'FeatureCollection', features: feats } as FeatureCollection,
    )
    const pathGen = geoPath(projection)

    const countries = feats.map((f, i) => ({
      key: `${f.properties?.name ?? 'c'}-${i}`,
      name: f.properties?.name ?? '',
      d: pathGen(f) ?? '',
      on: HIGHLIGHT.has(f.properties?.name ?? ''),
    }))

    const project = (lng: number, lat: number): XY =>
      (projection([lng, lat]) ?? [0, 0]) as XY

    const originXY = project(exportOrigin.lng, exportOrigin.lat)
    const markets = exportMarkets.map((m) => ({ ...m, xy: project(m.lng, m.lat) }))
    const arcs = markets.map((m) => ({ id: m.id, d: arcPath(originXY, m.xy) }))

    return { countries, originXY, markets, arcs }
  }, [])

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      width="100%"
      role="img"
      aria-label="World map of Quality Biz Chem India's export reach, with routes radiating from Mumbai to key markets across North America, Latin America, Europe, Africa, the Middle East, Southeast Asia, East Asia and Oceania."
      className="h-auto w-full overflow-visible"
      onMouseLeave={() => setHovered(null)}
    >
      <defs>
        <linearGradient id="routeGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--gold-400)" />
          <stop offset="50%" stopColor="var(--teal-400)" />
          <stop offset="100%" stopColor="var(--teal-400)" />
        </linearGradient>
        <radialGradient id="originHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--gold-400)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--gold-400)" stopOpacity="0" />
        </radialGradient>
        <filter id="dotGlow" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ---- base map: countries ---- */}
      <g>
        {countries.map((c) => (
          <path
            key={c.key}
            d={c.d}
            className="transition-colors duration-500 ease-lux"
            fill={c.on ? 'rgba(63,176,172,0.18)' : 'rgba(255,255,255,0.045)'}
            stroke={c.on ? 'rgba(63,176,172,0.45)' : 'rgba(255,255,255,0.10)'}
            strokeWidth={0.5}
          />
        ))}
      </g>

      {/* ---- export routes ---- */}
      {arcs.map((r, i) => {
        const delay = 0.2 + i * 0.12
        return (
          <g key={r.id}>
            <path d={r.d} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={0.8} />
            <motion.path
              d={r.d}
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth={hovered === r.id ? 2.2 : 1.3}
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{
                pathLength: { duration: 1.4, ease: LUX, delay },
                opacity: { duration: 0.4, delay },
                strokeWidth: { duration: 0.3 },
              }}
            />
            <motion.circle
              r={2.2}
              fill="var(--gold-400)"
              filter="url(#dotGlow)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: [0, 1, 1, 0] }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{
                duration: 2.8,
                ease: 'linear',
                delay: delay + 0.8,
                repeat: Infinity,
                repeatDelay: 2.2,
              }}
            >
              <animateMotion
                dur="2.8s"
                begin={`${delay + 0.8}s`}
                repeatCount="indefinite"
                path={r.d}
              />
            </motion.circle>
          </g>
        )
      })}

      {/* ---- destination markers ---- */}
      {markets.map((m, i) => {
        const [x, y] = m.xy
        const active = hovered === m.id
        const flip = x > VB_W * 0.8 // anchor label left near the right edge
        return (
          <motion.g
            key={m.id}
            tabIndex={0}
            role="button"
            aria-label={`${m.country} — ${m.region}, key export market`}
            className="cursor-pointer focus:outline-none"
            onMouseEnter={() => setHovered(m.id)}
            onFocus={() => setHovered(m.id)}
            onBlur={() => setHovered((h) => (h === m.id ? null : h))}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5, ease: LUX, delay: 0.5 + i * 0.07 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          >
            {/* generous invisible hit area */}
            <circle cx={x} cy={y} r={12} fill="transparent" />
            <circle
              cx={x}
              cy={y}
              r={active ? 9 : 6}
              fill="var(--teal-400)"
              opacity={0.18}
              className="transition-all duration-300 ease-lux"
            />
            <circle cx={x} cy={y} r={active ? 3.6 : 2.8} fill="var(--teal-400)" filter="url(#dotGlow)" />

            {/* always-on country label */}
            <text
              x={flip ? x - 9 : x + 9}
              y={y + 3}
              textAnchor={flip ? 'end' : 'start'}
              className="select-none font-mono uppercase transition-all duration-300"
              fill={active ? 'rgba(245,243,236,0.95)' : 'rgba(245,243,236,0.62)'}
              style={{ fontSize: '10px', letterSpacing: '0.12em' }}
            >
              {m.country}
            </text>

            {/* region sub-label on hover/focus */}
            {active && (
              <text
                x={flip ? x - 9 : x + 9}
                y={y + 15}
                textAnchor={flip ? 'end' : 'start'}
                className="select-none font-mono uppercase"
                fill="var(--gold-400)"
                style={{ fontSize: '7.5px', letterSpacing: '0.18em' }}
              >
                {m.region}
              </text>
            )}
          </motion.g>
        )
      })}

      {/* ---- origin: Mumbai ---- */}
      <g style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <circle cx={originXY[0]} cy={originXY[1]} r={30} fill="url(#originHalo)" />
        <circle
          cx={originXY[0]}
          cy={originXY[1]}
          r={8}
          fill="none"
          stroke="var(--gold-400)"
          strokeWidth={1.3}
          className="animate-pulse-ring"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
        <circle cx={originXY[0]} cy={originXY[1]} r={4} fill="var(--gold-400)" filter="url(#dotGlow)" />
        <text
          x={originXY[0] - 11}
          y={originXY[1] - 11}
          textAnchor="end"
          className="select-none font-mono uppercase"
          fill="var(--gold-300)"
          style={{ fontSize: '11px', letterSpacing: '0.14em' }}
        >
          Mumbai · HQ
        </text>
      </g>
    </svg>
  )
}
