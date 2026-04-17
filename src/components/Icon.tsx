import { cn } from '../lib/cn'

type Variant = 'filled' | 'outlined' | 'rounded'

export function Icon({
  name,
  size = 20,
  variant = 'outlined',
  className
}: { name: string; size?: number; variant?: Variant; className?: string }) {
  const cls = variant === 'filled' ? 'mi' : variant === 'rounded' ? 'msr' : 'mio'
  return (
    <span
      className={cn(cls, 'leading-none align-middle select-none', className)}
      style={{ fontSize: size, width: size, height: size }}
      aria-hidden
    >
      {name}
    </span>
  )
}
