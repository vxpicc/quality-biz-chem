import Image from 'next/image'

/**
 * Brand mark. The official logo (drop into /public/logo.png) sits on a clean
 * ivory plate so its light background reads crisply on the dark navy chrome.
 * The wordmark stays as legible type since the logo's own lettering is too
 * small to read at chrome scale.
 */
export function Logo({
  light = false,
  showText = true,
  className = '',
}: {
  light?: boolean
  showText?: boolean
  className?: string
}) {
  const wordmark = light ? 'text-paper-100' : 'text-navy-900'
  const accent = light ? 'text-teal-400' : 'text-teal-600'
  const sub = light ? 'text-paper-200/55' : 'text-ink-500'

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-paper-100 p-1 shadow-soft ring-1 ring-white/20">
        <Image
          src="/logo.png"
          alt="Quality Biz Chem India Pvt. Ltd. logo"
          width={48}
          height={48}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      {showText && (
        <span className="leading-none">
          <span className={`block font-serif text-[1.05rem] font-semibold tracking-tight ${wordmark}`}>
            Quality <span className={accent}>Biz</span> Chem
          </span>
          <span className={`mt-1 block font-mono text-[8px] uppercase tracking-eyebrow ${sub}`}>
            India Pvt. Ltd.
          </span>
        </span>
      )}
    </span>
  )
}
