import { cn } from '../lib/cn'

/* ---------- Logo — violet spiral mark ----------
 * Bright violet rounded-square with an orbital / spiral glyph.
 */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={cn(className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="aisBrand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0"   stopColor="#6A3FDB" />
          <stop offset="0.6" stopColor="#4B1FD6" />
          <stop offset="1"   stopColor="#3300FF" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#aisBrand)" />
      {/* Orbital ring with gap */}
      <path
        d="M22.5 9.5 A 8 8 0 1 1 9.5 22.5"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Inner core dot */}
      <circle cx="22.2" cy="9.8" r="1.9" fill="white" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Logo size={28} />
      <span className="text-[22px] font-bold tracking-tight">
        <span className="text-gradient-brand">aïs</span>
        <span className="text-ink-900"> CRM</span>
      </span>
    </div>
  )
}

export function AiBadge({ className }: { className?: string }) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-semibold',
      'ai-border text-gradient-brand',
      className
    )}>
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
        <defs>
          <linearGradient id="aibg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6A3FDB" />
            <stop offset="1" stopColor="#3300FF" />
          </linearGradient>
        </defs>
        <path d="M6 1 L7.2 4.8 L11 6 L7.2 7.2 L6 11 L4.8 7.2 L1 6 L4.8 4.8 Z" fill="url(#aibg)" />
      </svg>
      aïs AI
    </span>
  )
}
