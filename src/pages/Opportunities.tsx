import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Badge, IconButton, Chip, Card } from '../components/ui'
import { Icon } from '../components/Icon'
import { Avatar } from '../components/ui'
import { opportunities, Stage } from '../data/mock'
import { cn } from '../lib/cn'

const stageColors: Record<Stage, { bg: string; fg: string; dot: string }> = {
  'Qualification': { bg: 'bg-success-50',  fg: 'text-success-600', dot: 'bg-success-500' },
  'Discovery':     { bg: 'bg-info-50',     fg: 'text-info-600',    dot: 'bg-info-500' },
  'Proposal':      { bg: 'bg-brand-50',    fg: 'text-brand-600',   dot: 'bg-brand-500' },
  'Negotiation':   { bg: 'bg-warning-50',  fg: 'text-warning-600', dot: 'bg-warning-500' },
  'Closed Won':    { bg: 'bg-success-50',  fg: 'text-success-600', dot: 'bg-success-500' },
  'Closed Lost':   { bg: 'bg-danger-50',   fg: 'text-danger-500',  dot: 'bg-danger-500' },
  'Review':        { bg: 'bg-[#EEE7FF]',   fg: 'text-[#6A3FDB]',   dot: 'bg-[#6A3FDB]' }
}

export default function Opportunities() {
  const nav = useNavigate()
  const [stageFilter, setStageFilter] = useState<Stage | 'All'>('All')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'list' | 'grid'>('list')

  const filtered = opportunities.filter(o =>
    (stageFilter === 'All' || o.stage === stageFilter) &&
    o.name.toLowerCase().includes(query.toLowerCase())
  )

  const stages = ['All', 'Qualification', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost']

  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Avatar name="James Carter" size={40} />
          <div>
            <div className="text-body-sm text-ink-400">Opportunities</div>
            <div className="flex items-center gap-2">
              <h1 className="text-h2 text-ink-900">Total Opportunities ({opportunities.length})</h1>
              <Icon name="expand_more" className="text-ink-400" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Icon name="search" size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search opportunities…"
              className="h-10 pl-10 pr-3 rounded-full bg-white hairline w-72 text-body-sm"
            />
          </div>
          <select value={stageFilter} onChange={e => setStageFilter(e.target.value as any)}
            className="h-10 rounded-full hairline bg-white px-4 text-body-sm font-medium">
            {stages.map(s => <option key={s}>{s}</option>)}
          </select>
          <div className="h-10 rounded-full hairline bg-white flex items-center p-1">
            <button onClick={() => setView('list')} className={cn('h-8 w-8 rounded-full flex items-center justify-center', view === 'list' ? 'bg-brand-50 text-brand-600' : 'text-ink-400')}>
              <Icon name="view_list" size={18} />
            </button>
            <button onClick={() => setView('grid')} className={cn('h-8 w-8 rounded-full flex items-center justify-center', view === 'grid' ? 'bg-brand-50 text-brand-600' : 'text-ink-400')}>
              <Icon name="grid_view" size={18} />
            </button>
            <button className={cn('h-8 w-8 rounded-full flex items-center justify-center', 'ring-1 ring-danger-500 text-danger-500 ml-1')}>
              <Icon name="view_kanban" size={18} />
            </button>
          </div>
          <IconButton name="tune" variant="outline" />
          <IconButton name="filter_list" variant="outline" />
          <Button icon="add" variant="danger">New Opportunity</Button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto scroll-thin pb-1">
        {stages.map(s => (
          <Chip key={s} active={stageFilter === s} onClick={() => setStageFilter(s as any)}>
            {s} {s !== 'All' && <span className="text-ink-400 ml-1">({opportunities.filter(o => o.stage === s).length})</span>}
          </Chip>
        ))}
      </div>

      {/* List */}
      <div className={cn('space-y-3', view === 'grid' && 'grid grid-cols-1 lg:grid-cols-2 gap-4 space-y-0')}>
        {filtered.map(o => {
          const st = stageColors[o.stage]
          return (
            <Card key={o.id} padded={false} className="hover:shadow-pop transition cursor-pointer group" onClick={() => nav(`/app/opportunities/${o.id}`)}>
              <div className="flex items-center justify-between px-5 pt-4">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-caption text-ink-400">#{o.id}</span>
                  <span className="text-ink-300">·</span>
                  <span className="font-semibold text-ink-900 truncate group-hover:text-brand-600 transition">{o.name}</span>
                  {o.riskLevel && (
                    <Badge tone={o.riskLevel === 'HIGH' ? 'danger' : 'warning'}>
                      <Icon name="warning" size={12} /> {o.riskLevel}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-caption text-ink-400">{o.daysToGo > 0 ? `${o.daysToGo} days to go` : 'Closed'}</span>
                  <IconButton name="star_outline" size="sm" />
                  <span className={cn('inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md text-caption font-semibold', st.bg, st.fg)}>
                    <span className={cn('h-1.5 w-1.5 rounded-full', st.dot)} />
                    {o.stage}
                  </span>
                </div>
              </div>
              <div className="px-5 py-4 grid grid-cols-2 md:grid-cols-6 gap-4 items-center">
                <Field icon="attach_money" label="Opportunity Value" value={`${o.value.toLocaleString()}`} strong />
                <Field icon="person" label="Account Contact" value={o.contact} />
                <Field icon="work" label="Service Type" value={o.service} />
                <Field icon="folder" label="Project Name" value={o.projectName} />
                <Field icon="account_tree" label={o.parentAccount ? 'Parent Account' : 'Child Account'} value={o.account} />
                <div>
                  <div className="text-caption text-ink-400 mb-1">Tags</div>
                  <div className="flex items-center gap-1 flex-wrap">
                    {o.tags.map((t, i) => <Badge key={i} tone={t.tone as any}>{t.label}</Badge>)}
                    {o.tags.length > 0 && <Badge tone="neutral">+{Math.max(1, o.tags.length)}</Badge>}
                  </div>
                </div>
              </div>
              {o.aiInsight && (
                <div className="ai-gradient hairline-t px-5 py-3 flex items-start gap-2 rounded-b-2xl">
                  <Icon name="auto_awesome" size={16} className="text-brand-500 mt-0.5" />
                  <span className="text-body-sm text-ink-700 flex-1"><span className="font-semibold">AI:</span> {o.aiInsight}</span>
                  <Button size="sm" variant="soft">Take action</Button>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function Field({ icon, label, value, strong }: { icon: string; label: string; value: string; strong?: boolean }) {
  return (
    <div className="min-w-0">
      <div className="text-caption text-ink-400 inline-flex items-center gap-1">
        <Icon name={icon} size={14} /> {label}
      </div>
      <div className={cn('truncate mt-0.5', strong ? 'text-body font-bold text-ink-900' : 'text-body-sm text-ink-700')}>{value}</div>
    </div>
  )
}
