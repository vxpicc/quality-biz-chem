'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { Icon } from '@/components/ui/Icon'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { ProductModal } from '@/components/ProductModal'
import { accentSolid, media } from '@/lib/media'
import {
  categories,
  getProductsByCategory,
  type CategoryId,
  type Product,
} from '@/lib/products'

const LUX = [0.32, 0.72, 0, 1] as const

/* ----------------------------------------------------------------
   Single catalogue card — extracted so the staggered reveal item
   stays a clean child (no hooks inside the .map of the grid).
   ---------------------------------------------------------------- */
function ProductCard({
  product,
  accentColor,
  onSelect,
}: {
  product: Product
  accentColor: string
  onSelect: (p: Product) => void
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(product)}
      variants={{
        hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
        show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: LUX } },
      }}
      className="card-shell group block w-full text-left transition-transform duration-500 ease-lux hover:-translate-y-1"
    >
      <div className="card-core relative h-full overflow-hidden p-6 md:p-7">
        {/* accent line that grows on hover */}
        <span
          className="absolute left-0 top-0 h-full w-1 origin-top scale-y-[0.18] transition-transform duration-500 ease-lux group-hover:scale-y-100"
          style={{ backgroundColor: accentColor }}
        />

        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-400">
            {product.chemClass}
          </span>
        </div>

        <h4 className="mt-4 font-serif text-xl font-light leading-snug tracking-[-0.01em] text-navy-900">
          {product.name}
        </h4>

        <p className="mt-2.5 text-sm leading-relaxed text-pretty text-ink-500">{product.use}.</p>

        {/* details affordance, revealed on hover */}
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-eyebrow text-navy-900 opacity-0 transition-all duration-500 ease-lux group-hover:opacity-100">
          View details
          <span className="transition-transform duration-500 ease-lux group-hover:translate-x-0.5">
            <Icon name="arrow-up-right" size={13} />
          </span>
        </span>
      </div>
    </motion.button>
  )
}

/* ----------------------------------------------------------------
   Placeholder card for categories with no live catalogue yet
   (rodenticide, surfactants) — never fabricates SKUs.
   ---------------------------------------------------------------- */
function ComingSoonCard({ accentColor }: { accentColor: string }) {
  return (
    <div className="card-shell">
      <div className="card-core relative overflow-hidden p-10 text-center md:p-14">
        <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-50" />
        <div className="relative mx-auto max-w-md">
          <span
            className="mx-auto grid h-14 w-14 place-items-center rounded-full"
            style={{ backgroundColor: `${accentColor}14`, color: accentColor }}
          >
            <Icon name="box" size={26} strokeWidth={1.2} />
          </span>
          <h4 className="mt-6 font-serif text-2xl font-light tracking-[-0.01em] text-navy-900">
            Catalogue coming soon
          </h4>
          <p className="mt-3 text-base leading-relaxed text-pretty text-ink-500">
            This range is supplied to order from recognized manufacturers. Enquire for current
            availability, grades and specifications.
          </p>
          <div className="mt-7 flex justify-center">
            <MagneticButton href="#contact" variant="primary" icon="send">
              Enquire
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Products() {
  const [activeId, setActiveId] = useState<CategoryId>('insecticides')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeId)!,
    [activeId],
  )
  const accentColor = accentSolid[activeCategory.accent]

  // Products for the active category only (never all 55 at once), filtered by search.
  const products = useMemo(() => {
    if (!activeCategory.available) return []
    const base = getProductsByCategory(activeId)
    const q = query.trim().toLowerCase()
    if (!q) return base
    return base.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.chemClass.toLowerCase().includes(q),
    )
  }, [activeId, query, activeCategory.available])

  const selectTab = (id: CategoryId) => {
    setActiveId(id)
    setQuery('')
  }

  const grid = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
  }

  return (
    <Section id="products" className="bg-paper-100 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-40" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Our Products"
          title={
            <>
              55 agrochemical products across{' '}
              <span className="text-teal-600">five core verticals</span>.
            </>
          }
          intro="From knockdown insecticides to systemic fungicides, selective herbicides, fumigants and synthesis intermediates — a disciplined catalogue, sourced only from recognized manufacturers and packed for export worldwide."
        />

        {/* ----- category tab bar (horizontally scrollable on mobile) ----- */}
        <div className="mt-12 -mx-6 overflow-x-auto px-6 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-center gap-2 border-b border-ink-900/10 pb-3">
            {categories.map((c) => {
              const isActive = c.id === activeId
              const count = c.available ? getProductsByCategory(c.id).length : 0
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => selectTab(c.id)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ease-lux ${
                    isActive
                      ? 'text-navy-900'
                      : 'text-ink-500 hover:text-navy-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="product-tab-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-soft ring-1 ring-ink-900/[0.06]"
                      transition={{ duration: 0.4, ease: LUX }}
                    />
                  )}
                  <span className="relative inline-flex items-center gap-2">
                    {c.name}
                    <span
                      className={`font-mono text-[10px] tracking-eyebrow ${
                        isActive ? 'text-ink-400' : 'text-ink-400/70'
                      }`}
                    >
                      {c.available ? String(count).padStart(2, '0') : '—'}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ----- active category content ----- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: LUX }}
            className="mt-10"
          >
            {/* category banner */}
            <div className="card-shell">
              <div className="card-core grid items-stretch gap-0 overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                <div className="relative min-h-[200px] md:min-h-[280px]">
                  <SmartImage
                    src={media.categoryImages[activeId]}
                    alt={`${activeCategory.name} — Quality Biz Chem`}
                    accent={activeCategory.accent}
                    className="absolute inset-0 h-full w-full"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/10 to-transparent md:bg-gradient-to-r" />
                </div>

                <div className="flex flex-col justify-center p-8 md:p-12">
                  <span
                    className="inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-eyebrow"
                    style={{
                      color: accentColor,
                      borderColor: `${accentColor}33`,
                      backgroundColor: `${accentColor}0f`,
                    }}
                  >
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                    {activeCategory.short}
                  </span>
                  <h3 className="mt-5 font-serif text-3xl font-light tracking-[-0.015em] text-navy-900 md:text-4xl">
                    {activeCategory.name}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-ink-500">
                    {activeCategory.intro}
                  </p>
                </div>
              </div>
            </div>

            {activeCategory.available ? (
              <>
                {/* search bar */}
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative w-full sm:max-w-sm">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400">
                      <Icon name="search" size={18} />
                    </span>
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={`Search ${activeCategory.name.toLowerCase()} by name or class…`}
                      aria-label={`Search ${activeCategory.name}`}
                      className="w-full rounded-full border border-ink-900/12 bg-white/70 py-3 pl-11 pr-4 text-sm text-navy-900 shadow-soft outline-none transition-colors duration-300 ease-lux placeholder:text-ink-400 focus:border-ink-900/30"
                    />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-400">
                    {products.length} {products.length === 1 ? 'product' : 'products'}
                  </p>
                </div>

                {/* product grid */}
                {products.length > 0 ? (
                  <motion.div
                    key={`${activeId}-${query}`}
                    variants={grid}
                    initial="hidden"
                    animate="show"
                    className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {products.map((p) => (
                      <ProductCard
                        key={p.slug}
                        product={p}
                        accentColor={accentColor}
                        onSelect={setSelected}
                      />
                    ))}
                  </motion.div>
                ) : (
                  <div className="mt-10 rounded-3xl border border-dashed border-ink-900/15 py-16 text-center">
                    <p className="font-serif text-xl font-light text-navy-900">No matches found</p>
                    <p className="mt-2 text-sm text-ink-500">
                      No {activeCategory.name.toLowerCase()} match “{query}”. Try a different term.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-10">
                <ComingSoonCard accentColor={accentColor} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>

      {/* product detail modal */}
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
