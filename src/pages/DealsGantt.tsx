import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Badge, Button, Avatar, Chip } from '../components/ui'
import { Icon } from '../components/Icon'
import { cn } from '../lib/cn'
import { managerDeals, STAGES, Stage, ManagerDeal, DealHealth } from '../data/manager'

const STAGE_COLOR: Record<Stage, string> = {
  'Discovery':   'bg-ink-300',
  'Qualified':   'bg-info-500',
  'Proposal':    'bg-brand-400',
  'Negotiation': 'bg-brand-600',
  'Closed Won':  'bg-success-500'
}

const healthMeta: Record<DealHealth, { label: string; tone: 'danger' | 'warning' | 'success' | 'brand'; dot: string }> = {
  'critical':  { label: 'Critical',     tone: 'danger',  dot: 'bg-danger-500' },
  'at-risk':   { label: 'At Risk',      tone: 'warning', dot: 'bg-warning-500' },
  'closing':   { label: 'Closing Soon', tone: 'brand',   dot: 'bg-brand-500' },
  'healthy':   { label: 'Healthy',      tone: 'success', dot: 'bg-success-500' }
}

type FilterKey = 'all' | 'risk' | 'action' | 'closing' | 'healthy'
const FILTERS: Array<{ key: FilterKey; label: string; icon?: string }> = [
  { key: 'all',     label: 'All deals',     icon: 'view_timeline' },
  { key: 'risk',    label: 'Risk',          icon: 'warning_amber' },
  { key: 'action',  label: 'Action needed', icon: 'bolt' },
  { key: 'closing', label: 'Closing soon',  icon: 'event' },
  { key: 'healthy', label: 'Healthy',       icon: 'check_circle' }
]

function DealRow({ deal, maxDays }: { deal: ManagerDeal; maxDays: number }) {
  const nav = useNavigate()
  const meta = healthMeta[deal.health]

  return (
    <div
      className="group grid grid-cols-[320px_1fr_160px] gap-3 items-center py-3 px-3 rounded-xl hover:bg-surface-subtle transition cursor-pointer"
      onClick={() => nav(`/app/manager/deals/${deal.id}`)}
    >
      {/* Deal + owner */}
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-ink-900 truncate">{deal.name}</span>
          {deal.tags.map(t => (
            <Badge
              key={t}
              tone={t === 'Risk' ? 'danger' : t === 'Action Needed' ? 'warning' : t === 'Closing Soon' ? 'brand' : 'success'}
            >
              {t}
            </Badge>
          ))}
        </div>
        <div className="text-caption text-ink-400 mt-0.5 truncate">
          {deal.account} · {deal.valueLabel} · Close {deal.closeDate}
        </div>
        <div className="mt-1.5 flex items-center gap-1.5">
          <Avatar name={deal.owner} size={20} />
          <span className="text-caption text-ink-500">{deal.owner}</span>
        </div>
      </div>

      {/* Gantt bar */}
      <div className="relative h-10 rounded-lg bg-ink-50 ring-1 ring-ink-100 overflow-hidden">
        {/* tick lines */}
        <div className="absolute inset-0 grid grid-cols-5">
          {[0,1,2,3,4].map(i => <div key={i} className="border-r border-ink-100/70 last:border-r-0" />)}
        </div>
        {/* segments */}
        {deal.timeline.map((seg, i) => {
          const left = (seg.startDay / maxDays) * 100
          const width = ((seg.endDay - seg.startDay) / maxDays) * 100
          const isCurrent = seg.stage === deal.currentStage
          return (
            <div
              key={i}
              className={cn(
                'absolute top-1 bottom-1 flex items-center px-2 text-caption text-white font-semibold truncate',
                STAGE_COLOR[seg.stage],
                isCurrent && 'ring-2 ring-offset-1 ring-offset-white',
                isCurrent && (deal.health === 'critical' ? 'ring-danger-500' : deal.health === 'at-risk' ? 'ring-warning-500' : 'ring-brand-500')
              )}
              style={{ left: `${left}%`, width: `${Math.max(width, 3)}%` }}
              title={`${seg.stage}: day ${seg.startDay}–${seg.endDay}`}
            >
              <span className="truncate">{seg.stage}</span>
            </div>
          )
        })}
        {/* today marker (approx current stage end) */}
        {deal.timeline.length > 0 && (
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-ink-900/80"
            style={{ left: `${(deal.timeline[deal.timeline.length - 1].endDay / maxDays) * 100}%` }}
          />
        )}
      </div>

      {/* Health + score */}
      <div className="flex items-center justify-end gap-2">
        <Badge tone={meta.tone}>
          <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot)} />
          {meta.label}
        </Badge>
        {typeof deal.riskScore === 'number' && (
          <span className={cn('text-caption font-bold', meta.tone === 'danger' ? 'text-danger-600' : meta.tone === 'warning' ? 'text-warning-600' : 'text-ink-400')}>
            {deal.riskScore}
          </span>
        )}
        <Icon name="chevron_right" size={18} className="text-ink-400 group-hover:text-ink-700" />
      </div>
    </div>
  )
}

export default function DealsGantt() {
  const [filter, setFilter] = useState<FilterKey>('all')

  const filtered = useMemo(() => {
    switch (filter) {
      case 'risk':    return managerDeals.filter(d => d.tags.includes('Risk'))
      case 'action':  return managerDeals.filter(d => d.tags.includes('Action Needed'))
      case 'closing': return managerDeals.filter(d => d.tags.includes('Closing Soon'))
      case 'healthy': return managerDeals.filter(d => d.health === 'healthy')
      default:        return managerDeals
    }
  }, [filter])

  const maxDays = Math.max(...managerDeals.map(d => d.totalDays), 90)
  const counts = {
    all: managerDeals.length,
    risk: managerDeals.filter(d => d.tags.includes('Risk')).length,
    action: managerDeals.filter(d => d.tags.includes('Action Needed')).length,
    closing: managerDeals.filter(d => d.tags.includes('Closing Soon')).length,
    healthy: managerDeals.filter(d => d.health === 'healthy').length
  }

  return (
    <div className="p-8 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-h1 text-ink-900 flex items-center gap-3">
            <span className="h-9 w-9 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center">
              <Icon name="track_changes" size={20} />
            </span>
            Deal Control Tower
          </h1>
          <p className="text-body-sm text-ink-400 mt-1">Stage progression across every active deal · Real-time decision intelligence</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon="filter_list">Filters</Button>
          <Button variant="outline" icon="download">Export</Button>
        </div>
      </div>

      {/* Top KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
        <Card className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-danger-50 text-danger-600 flex items-center justify-center">
            <Icon name="warning_amber" size={20} />
          </span>
          <div>
            <div className="text-h2 font-bold text-ink-900 leading-none">{counts.risk}</div>
            <div className="text-caption text-ink-500 mt-1">Deals at Risk</div>
          </div>
          <span className="ml-auto h-2 w-2 rounded-full bg-danger-500" />
        </Card>
        <Card className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-warning-50 text-warning-600 flex items-center justify-center">
            <Icon name="trending_down" size={20} />
          </span>
          <div>
            <div className="text-h2 font-bold text-ink-900 leading-none">{counts.action}</div>
            <div className="text-caption text-ink-500 mt-1">Action Needed</div>
          </div>
          <span className="ml-auto h-2 w-2 rounded-full bg-warning-500" />
        </Card>
        <Card className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center">
            <Icon name="event_available" size={20} />
          </span>
          <div>
            <div className="text-h2 font-bold text-ink-900 leading-none">{counts.closing}</div>
            <div className="text-caption text-ink-500 mt-1">Closing Soon</div>
          </div>
          <span className="ml-auto h-2 w-2 rounded-full bg-brand-500" />
        </Card>
        <Card className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-success-50 text-success-600 flex items-center justify-center">
            <Icon name="check_circle" size={20} />
          </span>
          <div>
            <div className="text-h2 font-bold text-ink-900 leading-none">{counts.healthy}</div>
            <div className="text-caption text-ink-500 mt-1">Healthy</div>
          </div>
          <span className="ml-auto h-2 w-2 rounded-full bg-success-500" />
        </Card>
      </div>

      {/* Filter chips */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        {FILTERS.map(f => (
          <Chip key={f.key} icon={f.icon} active={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}
          </Chip>
        ))}
      </div>

      {/* Gantt */}
      <Card padded={false} className="overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-[320px_1fr_160px] gap-3 items-center px-5 py-3 bg-surface-muted hairline-b text-caption uppercase tracking-wider text-ink-400 font-semibold">
          <div>Deal · Owner</div>
          <div className="relative">
            <div className="grid grid-cols-5 text-center">
              {['Discovery', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won'].map(s => (
                <span key={s} className="text-ink-500">{s}</span>
              ))}
            </div>
          </div>
          <div className="text-right">Health</div>
        </div>

        {/* Rows */}
        <div className="px-2 py-2 divide-y divide-ink-50">
          {filtered.map(d => (
            <DealRow key={d.id} deal={d} maxDays={maxDays} />
          ))}
          {filtered.length === 0 && (
            <div className="p-8 text-center text-ink-400">No deals match this filter.</div>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 px-5 py-3 hairline-t bg-surface-muted text-caption text-ink-500">
          <span className="font-semibold uppercase tracking-wider text-ink-400">Legend</span>
          {(STAGES).map(s => (
            <span key={s} className="inline-flex items-center gap-1.5">
              <span className={cn('h-2.5 w-2.5 rounded-sm', STAGE_COLOR[s])} />
              {s}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5">
            <span className="h-3 w-[2px] bg-ink-900" /> Today / current stage edge
          </span>
        </div>
      </Card>
    </div>
  )
}
