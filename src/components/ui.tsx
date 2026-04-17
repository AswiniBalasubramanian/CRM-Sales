import React from 'react'
import { cn } from '../lib/cn'
import { Icon } from './Icon'

/* ---------- Button ---------- */
type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline' | 'soft'
type BtnSize = 'sm' | 'md' | 'lg'

export function Button({
  children, variant = 'primary', size = 'md', icon, iconRight, className, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: BtnVariant; size?: BtnSize; icon?: string; iconRight?: string
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-150 active:scale-[.98] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap'
  const sizes: Record<BtnSize, string> = {
    sm: 'h-8 px-3 text-body-sm',
    md: 'h-10 px-5 text-body',
    lg: 'h-12 px-6 text-body'
  }
  const variants: Record<BtnVariant, string> = {
    primary:   'bg-brand-500 text-white hover:bg-brand-600 shadow-card',
    secondary: 'bg-ink-900 text-white hover:bg-ink-800',
    ghost:     'text-ink-700 hover:bg-surface-subtle',
    danger:    'bg-danger-500 text-white hover:bg-danger-600',
    outline:   'hairline bg-white text-ink-800 hover:bg-surface-subtle',
    soft:      'bg-brand-50 text-brand-600 hover:bg-brand-100'
  }
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 16 : 18} />}
    </button>
  )
}

/* ---------- IconButton ---------- */
export function IconButton({
  name, size = 'md', variant = 'ghost', className, ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  name: string; size?: 'sm' | 'md' | 'lg'; variant?: 'ghost' | 'outline' | 'filled' | 'soft'
}) {
  const dims = { sm: 'h-8 w-8', md: 'h-9 w-9', lg: 'h-11 w-11' }[size]
  const variants = {
    ghost:   'text-ink-500 hover:bg-surface-subtle hover:text-ink-800',
    outline: 'hairline bg-white text-ink-700 hover:bg-surface-subtle',
    filled:  'bg-ink-900 text-white hover:bg-ink-800',
    soft:    'bg-brand-50 text-brand-600 hover:bg-brand-100'
  }[variant]
  return (
    <button className={cn('inline-flex items-center justify-center rounded-full transition-colors', dims, variants, className)} {...rest}>
      <Icon name={name} size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18} />
    </button>
  )
}

/* ---------- Input ---------- */
export function Input({
  icon, className, wrapperClassName, ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { icon?: string; wrapperClassName?: string }) {
  return (
    <div className={cn('relative flex items-center', wrapperClassName)}>
      {icon && <Icon name={icon} size={18} className="absolute left-3 text-ink-400 pointer-events-none" />}
      <input
        className={cn(
          'w-full h-10 rounded-xl hairline bg-white px-3 text-body text-ink-800 placeholder:text-ink-300',
          'focus:border-brand-500 focus:ring-4 focus:ring-brand-100 transition',
          icon && 'pl-10',
          className
        )}
        {...rest}
      />
    </div>
  )
}

/* ---------- Card ---------- */
export function Card({ children, className, padded = true, ...rest }: React.HTMLAttributes<HTMLDivElement> & { padded?: boolean }) {
  return (
    <div
      className={cn('bg-white rounded-2xl shadow-card hairline', padded && 'p-5', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

/* ---------- Badge ---------- */
type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'violet' | 'cyan' | 'pink'
export function Badge({ children, tone = 'neutral', soft = true, className }: { children: React.ReactNode; tone?: Tone; soft?: boolean; className?: string }) {
  const tones: Record<Tone, string> = soft ? {
    neutral: 'bg-ink-100 text-ink-700',
    brand:   'bg-brand-50 text-brand-600',
    success: 'bg-success-50 text-success-600',
    warning: 'bg-warning-50 text-warning-600',
    danger:  'bg-danger-50 text-danger-600',
    info:    'bg-info-50 text-info-600',
    violet:  'bg-[#EEE7FF] text-[#6A3FDB]',
    cyan:    'bg-[#E0F7FC] text-cyan-500',
    pink:    'bg-[#FFE7F1] text-[#D6336C]'
  } : {
    neutral: 'bg-ink-700 text-white',
    brand:   'bg-brand-500 text-white',
    success: 'bg-success-500 text-white',
    warning: 'bg-warning-500 text-white',
    danger:  'bg-danger-500 text-white',
    info:    'bg-info-500 text-white',
    violet:  'bg-[#6A3FDB] text-white',
    cyan:    'bg-cyan-500 text-white',
    pink:    'bg-[#D6336C] text-white'
  }
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 h-6 rounded-md text-caption font-semibold', tones[tone], className)}>
      {children}
    </span>
  )
}

/* ---------- Avatar ---------- */
const avatarColors = [
  'bg-[#FFB020] text-white',
  'bg-[#9256F0] text-white',
  'bg-[#0F62FE] text-white',
  'bg-[#F5425A] text-white',
  'bg-[#1DB767] text-white',
  'bg-[#1ABBE2] text-white',
  'bg-[#E05D5D] text-white',
  'bg-[#6A3FDB] text-white'
]

export function Avatar({ name, src, size = 32, className }: { name: string; src?: string; size?: number; className?: string }) {
  const initials = name.split(' ').slice(0, 2).map(n => n[0]?.toUpperCase()).join('')
  const colorIdx = Math.abs(name.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % avatarColors.length
  return (
    <span
      className={cn('inline-flex items-center justify-center rounded-full font-semibold shrink-0 overflow-hidden',
        !src && avatarColors[colorIdx], className)}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}
    >
      {src ? <img src={src} alt={name} className="h-full w-full object-cover" /> : initials}
    </span>
  )
}

/* ---------- Tabs ---------- */
export function Tabs({ items, active, onChange, className, underline = true }: {
  items: { key: string; label: string; count?: number }[]
  active: string
  onChange: (k: string) => void
  className?: string
  underline?: boolean
}) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {items.map(t => {
        const isActive = t.key === active
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={cn(
              'relative h-10 px-4 text-body-sm font-medium transition-colors rounded-lg',
              isActive ? 'text-brand-600' : 'text-ink-500 hover:text-ink-800'
            )}
          >
            {t.label}
            {t.count !== undefined && <span className={cn('ml-1.5', isActive ? 'text-brand-600' : 'text-ink-400')}>({t.count})</span>}
            {underline && isActive && <span className="absolute left-2 right-2 bottom-0 h-0.5 rounded-full bg-brand-500" />}
          </button>
        )
      })}
    </div>
  )
}

/* ---------- Chip / SelectChip ---------- */
export function Chip({ children, active, onClick, icon, className }: {
  children: React.ReactNode
  active?: boolean
  onClick?: () => void
  icon?: string
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-body-sm font-medium transition',
        active
          ? 'bg-brand-50 text-brand-600 ring-1 ring-brand-200'
          : 'hairline bg-white text-ink-600 hover:bg-surface-subtle',
        className
      )}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  )
}

/* ---------- Progress ---------- */
export function ProgressBar({ value, tone = 'brand', className }: { value: number; tone?: 'brand' | 'success' | 'warning' | 'danger'; className?: string }) {
  const bg = { brand: 'bg-brand-500', success: 'bg-success-500', warning: 'bg-warning-500', danger: 'bg-danger-500' }[tone]
  return (
    <div className={cn('h-1.5 w-full bg-ink-100 rounded-full overflow-hidden', className)}>
      <div className={cn('h-full rounded-full transition-all', bg)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

/* ---------- Section Header ---------- */
export function SectionHeader({ title, subtitle, action, className }: {
  title: React.ReactNode; subtitle?: React.ReactNode; action?: React.ReactNode; className?: string
}) {
  return (
    <div className={cn('flex items-start justify-between gap-4 mb-4', className)}>
      <div>
        <h2 className="text-h2 text-ink-900">{title}</h2>
        {subtitle && <p className="text-body-sm text-ink-400 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

/* ---------- Empty State ---------- */
export function Empty({ icon = 'inbox', title, body }: { icon?: string; title: string; body?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <div className="h-14 w-14 rounded-full bg-surface-subtle flex items-center justify-center text-ink-300 mb-3">
        <Icon name={icon} size={28} />
      </div>
      <div className="text-body font-semibold text-ink-800">{title}</div>
      {body && <div className="text-body-sm text-ink-400 mt-1 max-w-xs">{body}</div>}
    </div>
  )
}
