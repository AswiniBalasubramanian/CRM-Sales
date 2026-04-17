import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '../lib/cn'
import { Icon } from './Icon'
import { Logo, AiBadge } from './Brand'
import { Avatar, IconButton } from './ui'
import { useAuth } from '../store/auth'
import { EverstageLauncher } from './EverstageLauncher'

export type NavItem = { to: string; icon: string; label: string }

const repNav: NavItem[] = [
  { to: '/app/home',          icon: 'home',            label: 'Home' },
  { to: '/app/pipeline',      icon: 'view_kanban',     label: 'Pipeline' },
  { to: '/app/opportunities', icon: 'workspaces',      label: 'Opportunities' },
  { to: '/app/contacts',      icon: 'group',           label: 'Contacts' },
  { to: '/app/quotations',    icon: 'request_quote',   label: 'Quotations' },
  { to: '/app/calls',         icon: 'call',            label: 'Calls' },
  { to: '/app/tasks',         icon: 'checklist',       label: 'Tasks' }
]

/* ---------- Shared narrow icon sidebar ---------- */
export function Sidebar({
  items = repNav,
  footer
}: {
  items?: NavItem[]
  footer?: React.ReactNode
}) {
  return (
    <aside className="w-[72px] shrink-0 bg-ink-900 text-white flex flex-col items-center py-4 gap-2 sticky top-0 h-screen">
      {/* Logo */}
      <div className="mb-4 p-1.5 rounded-2xl bg-white/5 ring-1 ring-white/10 shadow-inner">
        <Logo size={28} />
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-1.5 w-full px-2">
        {items.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => cn(
              'group relative h-11 flex items-center justify-center rounded-xl transition-all duration-150',
              isActive
                ? 'bg-white text-brand-600 shadow-pop'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            )}
            title={item.label}
          >
            {({ isActive }) => (
              <>
                {/* Active rail */}
                <span className={cn(
                  'absolute left-0 top-2 bottom-2 w-1 rounded-r-full transition-all',
                  isActive ? 'bg-brand-500 -translate-x-2 opacity-100' : 'opacity-0'
                )} />
                <Icon name={item.icon} size={22} variant="rounded" />
                {/* Tooltip */}
                <span className="pointer-events-none absolute left-full ml-2 hidden group-hover:block whitespace-nowrap bg-ink-800 text-white text-caption font-medium rounded-md px-2.5 py-1.5 shadow-pop z-10">
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer slot */}
      <div className="w-full px-2 flex flex-col items-center gap-2">
        {footer}
      </div>
    </aside>
  )
}

/* ---------- TopBar (shared) ---------- */
export function TopBar({ breadcrumb }: { breadcrumb?: React.ReactNode }) {
  const { user, logout } = useAuth()
  const loc = useLocation()
  const nav = useNavigate()
  const path = loc.pathname
  const pretty = path.split('/').filter(Boolean).slice(1).map(s => s.replace(/-/g, ' '))

  return (
    <header className="h-14 bg-white hairline-b sticky top-0 z-20 flex items-center justify-between px-6">
      <div className="text-body-sm text-ink-500 flex items-center gap-2">
        {breadcrumb || (
          pretty.length
            ? pretty.map((p, i) => (
                <span key={i} className={cn('capitalize', i === pretty.length - 1 && 'text-ink-900 font-semibold')}>
                  {i > 0 && <span className="mx-2 text-ink-300">/</span>}
                  {p}
                </span>
              ))
            : <span className="font-semibold text-ink-900">Home</span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <div className="relative hidden md:flex items-center">
          <Icon name="search" size={18} className="absolute left-3 text-ink-400" />
          <input
            placeholder="Search accounts, deals, calls…"
            className="h-9 w-72 pl-10 pr-3 rounded-full bg-surface-muted text-body-sm placeholder:text-ink-300 focus:ring-4 focus:ring-brand-100"
          />
        </div>
        <AiBadge />
        <IconButton name="notifications" />
        <IconButton name="help_outline" />
        <button
          className="flex items-center gap-2 pl-1 pr-3 h-9 rounded-full hover:bg-surface-subtle transition"
          onClick={() => nav('/app/profile')}
        >
          <Avatar name={user?.name || 'James'} size={28} />
          <span className="text-body-sm font-semibold text-ink-800">{user?.name?.split(' ')[0] || 'James'}</span>
          <Icon name="expand_more" size={18} className="text-ink-400" />
        </button>
        <IconButton name="logout" onClick={() => { logout(); nav('/') }} />
      </div>
    </header>
  )
}

/* ---------- Rep footer — avatar + grid launcher ---------- */
function RepFooter() {
  const { user } = useAuth()
  return (
    <>
      <button
        className="h-10 w-10 rounded-xl bg-white/5 ring-1 ring-white/10 flex items-center justify-center hover:bg-white/10 transition"
        title="Apps"
      >
        <Icon name="apps" size={20} variant="rounded" className="text-white/70" />
      </button>
      <div
        className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-400 to-cyan-400 flex items-center justify-center text-caption font-bold shadow-pop ring-2 ring-white/20"
        title={user?.name}
      >
        {user?.name?.split(' ').slice(0, 2).map(p => p[0]).join('') || 'JC'}
      </div>
    </>
  )
}

/* ---------- Rep shell ---------- */
export function AppShell({ children, breadcrumb }: { children: React.ReactNode; breadcrumb?: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-surface-muted">
      <Sidebar items={repNav} footer={<RepFooter />} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar breadcrumb={breadcrumb} />
        <main className="flex-1 overflow-y-auto scroll-thin">{children}</main>
      </div>
      {/* Floating Everstage Assistant — visible on every authenticated page */}
      <EverstageLauncher />
    </div>
  )
}
