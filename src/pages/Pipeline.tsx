import { Card, Badge, Button, Avatar } from '../components/ui'
import { Icon } from '../components/Icon'
import { opportunities, Stage } from '../data/mock'
import { cn } from '../lib/cn'

const STAGES: Stage[] = ['Qualification', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won']

const stageColor: Record<Stage, string> = {
  'Qualification': 'bg-success-50',
  'Discovery':     'bg-info-50',
  'Proposal':      'bg-brand-50',
  'Negotiation':   'bg-warning-50',
  'Closed Won':    'bg-success-50',
  'Closed Lost':   'bg-danger-50',
  'Review':        'bg-[#EEE7FF]'
}

export default function Pipeline() {
  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-h2 text-ink-900">Pipeline</h1>
          <p className="text-body-sm text-ink-500 mt-1">Drag deals between stages. Everstage re-scores risk after every move.</p>
        </div>
        <Button icon="add">New opportunity</Button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scroll-thin">
        {STAGES.map(s => {
          const deals = opportunities.filter(o => o.stage === s)
          const total = deals.reduce((sum, d) => sum + d.value, 0)
          return (
            <div key={s} className="w-[320px] shrink-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={cn('h-2 w-2 rounded-full', s === 'Qualification' ? 'bg-success-500' : s === 'Discovery' ? 'bg-info-500' : s === 'Proposal' ? 'bg-brand-500' : s === 'Negotiation' ? 'bg-warning-500' : 'bg-success-500')} />
                  <h3 className="text-body font-bold text-ink-900">{s}</h3>
                  <Badge tone="neutral">{deals.length}</Badge>
                </div>
                <span className="text-caption text-ink-500 font-semibold">${(total / 1000).toFixed(0)}K</span>
              </div>
              <div className={cn('rounded-2xl p-2 space-y-2 min-h-[400px]', stageColor[s])}>
                {deals.map(d => (
                  <Card key={d.id} className="cursor-grab active:cursor-grabbing hover:shadow-pop">
                    <div className="flex items-start justify-between">
                      <div className="min-w-0">
                        <div className="text-caption text-ink-400">#{d.id}</div>
                        <div className="font-semibold text-ink-900 truncate">{d.name}</div>
                      </div>
                      {d.riskLevel && <Badge tone={d.riskLevel === 'HIGH' ? 'danger' : 'warning'}><Icon name="warning" size={12} /></Badge>}
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-body font-bold text-ink-900">${d.value.toLocaleString()}</span>
                      <Avatar name={d.owner} size={24} />
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-caption text-ink-400">
                      <Icon name="schedule" size={12} />
                      {d.daysToGo > 0 ? `${d.daysToGo} days` : 'Closed'}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
