'use client'

import { Icon } from '@/components/ui/Icon'
import { site } from '@/lib/site'

/**
 * Persistent utility strip pinned above the nav. Carries the export positioning
 * line (desktop) and the direct contact channels (always visible, all
 * viewports). Slim and muted so it stays present without competing with the nav.
 */
export function TopBar() {
  return (
    <div className="border-b border-white/5 bg-navy-950/95 text-paper-200/70 backdrop-blur-md">
      <div className="container-edge flex h-9 items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-eyebrow">
        {/* positioning line — desktop only */}
        <span className="hidden items-center gap-2 md:flex">
          <span className="inline-block h-1 w-1 rounded-full bg-gold-500" />
          Worldwide Agrochemical Export · Since {site.established}
        </span>

        {/* direct contact channels — always visible */}
        <span className="flex items-center gap-3 sm:gap-6">
          <a
            href={site.phoneHref}
            aria-label={`Call us at ${site.phone}`}
            className="inline-flex items-center gap-1.5 transition-colors duration-300 ease-lux hover:text-gold-400"
          >
            <Icon name="phone" size={12} strokeWidth={1.5} />
            <span className="tracking-normal">{site.phone}</span>
          </a>
          <span className="h-3 w-px bg-white/15" />
          <a
            href={site.emailHref}
            aria-label={`Email us at ${site.email}`}
            className="inline-flex items-center gap-1.5 normal-case tracking-normal transition-colors duration-300 ease-lux hover:text-gold-400"
          >
            <Icon name="mail" size={12} strokeWidth={1.5} />
            <span>{site.email}</span>
          </a>
        </span>
      </div>
    </div>
  )
}
