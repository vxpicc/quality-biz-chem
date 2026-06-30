'use client'

import { accentSolid } from '@/lib/media'
import { categories, type Product } from '@/lib/products'
import { Lightbox } from '@/components/ui/Lightbox'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Icon } from '@/components/ui/Icon'

/**
 * Detail dialog for a single catalogue product. Driven by `Products` — opens
 * when a card is clicked, closes via overlay/escape/close (handled by Lightbox)
 * or by acting on a CTA. Premium double-bezel card on a dark cinematic scrim.
 */
export function ProductModal({
  product,
  onClose,
}: {
  product: Product | null
  onClose: () => void
}) {
  // Resolve the owning category (for label + accent) while a product is set.
  const category = product ? categories.find((c) => c.id === product.category) : undefined
  const accent = category?.accent ?? 'teal'
  const accentColor = accentSolid[accent]

  const meta = product
    ? [
        { label: 'Category', value: category?.name ?? '—' },
        { label: 'Class', value: product.chemClass },
        { label: 'Status', value: 'Export-ready' },
      ]
    : []

  return (
    <Lightbox open={!!product} onClose={onClose}>
      {product && (
        <div className="card-shell">
          <div className="card-core relative overflow-hidden p-8 sm:p-10 md:p-12">
            {/* accent wash + grid texture */}
            <span
              className="pointer-events-none absolute inset-x-0 top-0 h-1"
              style={{ backgroundColor: accentColor }}
            />
            <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-50" />

            <div className="relative">
              {/* category badge */}
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-eyebrow"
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
                {category?.name ?? 'Product'}
              </span>

              {/* name */}
              <h3 className="mt-6 font-serif text-3xl font-light leading-[1.05] tracking-[-0.015em] text-navy-900 sm:text-4xl">
                {product.name}
              </h3>

              {/* chemical class */}
              <p className="mt-3 font-mono text-[11px] uppercase tracking-eyebrow text-ink-500">
                {product.chemClass}
              </p>

              {/* use line */}
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-ink-700">
                {product.use}.
              </p>

              {/* supply note */}
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-500">
                Supplied as technical grade, or as a custom formulation on request — in export-grade
                packing sourced only from recognized manufacturers.
              </p>

              {/* meta row */}
              <dl className="mt-9 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink-900/10 bg-ink-900/10 sm:grid-cols-3">
                {meta.map((m) => (
                  <div key={m.label} className="bg-paper-100 px-5 py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-400">
                      {m.label}
                    </dt>
                    <dd className="mt-1.5 font-serif text-base font-light leading-snug text-navy-900">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton href="#contact" variant="gold" icon="send" onClick={onClose}>
                  Request a Quote
                </MagneticButton>
                <button
                  type="button"
                  className="btn-ghost"
                  aria-label="Product specifications available on request"
                >
                  <span>Specs on request</span>
                  <span className="btn-icon bg-ink-900/[0.06] text-ink-900">
                    <Icon name="download" size={15} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Lightbox>
  )
}
