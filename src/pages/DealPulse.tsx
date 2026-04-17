import { useNavigate } from 'react-router-dom'
import { Card, Badge, Button, Avatar } from '../components/ui'
import { Icon } from '../components/Icon'
import { cn } from '../lib/cn'
import { forecast, worryDeals, coachingSignals } from '../data/manager'
import { AiBadge } from '../components/Brand'
import { useState } from 'react'

/* ---------- Stat card ---------- */
function ForecastStat({
  label, value, sublabel, icon, emphasized = false, deltaTone
}: {
  label: string; value: string; sublabel?: React.ReactNode; icon?: string
  emphasized?: boolean; deltaTone?: 'danger' | 'success' | 'neutral'
}) {
  return (
    <Card className={cn(
      'flex flex-col gap-1.5 transition',
      emphasized && 'ring-2 ring-brand-500 shadow-pop'
    )}>
      <div className="flex items-center gap-1.5 text-body-sm text-ink-500">
        {icon && <Icon name={icon} size={16} className={emphasized ? 'text-brand-500' : 'text-ink-400'} />}
        <span>{label}</span>
      </div>
      <div className="text-h1 font-bold text-ink-900 tracking-tight leading-none">{value}</div>
      {sublabel && (
        <div className={cn(
          'text-caption',
          deltaTone === 'danger' && 'text-danger-600',
          deltaTone === 'success' && 'text-success-600',
          (!deltaTone || deltaTone === 'neutral') && 'text-ink-400'
        )}>
          {sublabel}
        </div>
      )}
    </Card>
  )
}

/* ---------- Pipeline bar ---------- */
function StackBar({ data }: { data: typeof forecast.pipelineByStage }) {
  const max = Math.max(...data.map(d => d.healthy + d.atRisk + d.critical), 1)
  return (
    <div className="flex-1 flex items-end gap-6 pt-4 pb-1">
      {data.map(col => {
        const total = col.healthy + col.atRisk + col.critical
        const h = (n: number) => `${(n / max) * 160}px`
        return (
          <div key={col.stage} className="flex-1 flex flex-col items-center gap-2 min-w-0">
            <div className="w-full flex flex-col items-stretch justify-end h-[170px]">
              {col.critical > 0 && <div className="w-full rounded-t-md bg-danger-500" style={{ height: h(col.critical) }} />}
              {col.atRisk > 0 && <div className={cn('w-full bg-warning-500', col.critical === 0 && 'rounded-t-md')} style={{ height: h(col.atRisk) }} />}
              {col.healthy > 0 && <div className={cn('w-full bg-success-500', col.critical === 0 && col.atRisk === 0 && 'rounded-t-md')} style={{ height: h(col.healthy) }} />}
              {total === 0 && <div className="w-full h-1 bg-ink-100 rounded" />}
            </div>
            <div className="text-body-sm text-ink-600 font-medium text-center">{col.stage}</div>
          </div>
        )
      })}
    </div>
  )
}

function Axis() {
  return (
    <div className="absolute left-0 top-4 h-[170px] w-8 flex flex-col justify-between text-caption text-ink-300">
      {['8', '6', '4', '2', '0'].map(n => <span key={n}>{n}</span>)}
    </div>
  )
}

export default function DealPulse() {
  const nav = useNavigate()
  const [worryTab, setWorryTab] = useState<'all' | 'disagree'>('all')

  const visibleWorry = worryTab === 'all'
    ? worryDeals
    : worryDeals.filter(d => 'aiDisagrees' in d && d.aiDisagrees)

  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-h1 text-ink-900">Forecast Overview — {forecast.quarter}</h1>
          <p className="text-body-sm text-ink-400 mt-1">
            Manager view · 60-person sales org · Last updated 30 min ago
          </p>
        </div>
        <Button variant="outline" icon="filter_list">Filters</Button>
      </div>

      {/* 3 stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ForecastStat
          label="Quarter Target"
          value={forecast.quarterTarget}
          icon="flag"
          sublabel={<span>{forecast.quarter} quota</span>}
        />
        <ForecastStat
          label="AI-Adjusted Forecast"
          value={forecast.aiAdjusted}
          icon="auto_awesome"
          emphasized
          deltaTone="danger"
          sublabel={<span className="inline-flex items-center gap-1"><Icon name="trending_down" size={14} /> {forecast.deltaLabel}</span>}
        />
        <ForecastStat
          label="Rep-Submitted Forecast"
          value={forecast.repSubmitted}
          icon="badge"
          sublabel={<span>Aggregated from team</span>}
        />
      </div>

      {/* Why AI lower alert */}
      <div className="mt-5 p-4 rounded-2xl hairline bg-warning-50 flex items-start gap-3">
        <Icon name="info" size={20} className="text-warning-600 mt-0.5 shrink-0" />
        <div>
          <div className="font-semibold text-ink-900">{forecast.alertTitle}</div>
          <div className="text-body-sm text-ink-600 mt-0.5">{forecast.alertBody}</div>
        </div>
      </div>

      {/* Pipeline + stage summary */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 mt-5">
        <Card>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Icon name="bar_chart" size={18} className="text-brand-500" />
              <h3 className="text-h3 text-ink-900">Pipeline Health by Stage</h3>
            </div>
            <div className="flex items-center gap-3 text-caption">
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-success-500" /> Healthy</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-warning-500" /> At Risk</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-danger-500" /> Critical</span>
            </div>
          </div>
          <div className="relative pl-10 h-[230px]">
            <Axis />
            <StackBar data={forecast.pipelineByStage} />
          </div>
        </Card>

        <Card>
          <h3 className="text-h3 text-ink-900 mb-3">Stage Summary</h3>
          <div className="space-y-3">
            {forecast.pipelineByStage.map(s => (
              <div key={s.stage} className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-ink-900 text-body-sm">{s.stage}</div>
                  <div className="text-caption text-ink-400">{s.deals} deals · {s.value}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  {s.critical > 0 && <Badge tone="danger">{s.critical} crit</Badge>}
                  {s.atRisk > 0 && <Badge tone="warning">{s.atRisk} risk</Badge>}
                  {s.critical === 0 && s.atRisk === 0 && <Badge tone="success">All healthy</Badge>}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-xl bg-warning-50 hairline flex items-start gap-2">
            <Icon name="warning_amber" size={16} className="text-warning-600 mt-0.5" />
            <p className="text-body-sm text-ink-700">
              If at-risk deals slip, team loses <span className="font-semibold">{forecast.atRiskCommissionPct}%</span> of projected commission
            </p>
          </div>
        </Card>
      </div>

      {/* Deals that worry us */}
      <Card className="mt-5">
        <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Icon name="warning_amber" size={18} className="text-warning-600" />
            <h3 className="text-h3 text-ink-900">Deals That Worry Us</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWorryTab('all')}
              className={cn('h-9 px-3 rounded-full text-body-sm font-semibold', worryTab === 'all' ? 'bg-brand-500 text-white' : 'hairline bg-white text-ink-700')}
            >
              All at-risk
            </button>
            <button
              onClick={() => setWorryTab('disagree')}
              className={cn('h-9 px-3 rounded-full text-body-sm font-semibold inline-flex items-center gap-1.5', worryTab === 'disagree' ? 'bg-brand-500 text-white' : 'hairline bg-white text-ink-700')}
            >
              <Icon name="auto_awesome" size={14} /> AI disagrees with rep stage
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-body-sm">
            <thead>
              <tr className="text-left text-caption text-ink-400 uppercase tracking-wider border-b hairline-b">
                <th className="py-3 pr-3 font-semibold">Deal</th>
                <th className="py-3 pr-3 font-semibold">Owner</th>
                <th className="py-3 pr-3 font-semibold">Stage</th>
                <th className="py-3 pr-3 font-semibold">Amount</th>
                <th className="py-3 pr-3 font-semibold">Health</th>
                <th className="py-3 pr-3 font-semibold">AI Reason</th>
                <th className="py-3 pr-3 font-semibold">Last Activity</th>
              </tr>
            </thead>
            <tbody>
              {visibleWorry.map(d => (
                <tr
                  key={d.name}
                  className="border-b hairline-b hover:bg-surface-subtle cursor-pointer transition"
                  onClick={() => nav(`/app/manager/deals/${d.id}`)}
                >
                  <td className="py-4 pr-3">
                    <div className="font-semibold text-ink-900">{d.name}</div>
                    {'aiDisagrees' in d && d.aiDisagrees && (
                      <div className="inline-flex items-center gap-1 text-caption text-brand-600 font-semibold mt-0.5">
                        <Icon name="auto_awesome" size={12} /> AI disagrees
                      </div>
                    )}
                  </td>
                  <td className="py-4 pr-3">
                    <div className="inline-flex items-center gap-2">
                      <Avatar name={d.owner} size={26} />
                      <span className="text-ink-800">{d.owner}</span>
                    </div>
                  </td>
                  <td className="py-4 pr-3">
                    <div className="font-medium text-ink-800">{d.stage}</div>
                    {d.repStage && <div className="text-caption text-warning-600 mt-0.5">Rep: {d.repStage}</div>}
                  </td>
                  <td className="py-4 pr-3 font-semibold text-ink-900">{d.amount}</td>
                  <td className="py-4 pr-3">
                    <div className="inline-flex items-center gap-2">
                      <Badge tone={d.health === 'Critical' ? 'danger' : 'warning'}>
                        <span className={cn('h-1.5 w-1.5 rounded-full', d.health === 'Critical' ? 'bg-danger-500' : 'bg-warning-500')} />
                        {d.health}
                      </Badge>
                      <span className="text-caption text-ink-400 font-semibold">{d.score}</span>
                      <span className="inline-flex items-center gap-1 text-caption text-brand-600 font-semibold">
                        <Icon name="auto_awesome" size={12} /> Why?
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-3 text-ink-600 max-w-[280px]">{d.reason}</td>
                  <td className="py-4 pr-3 text-ink-400">{d.last}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Coaching signals */}
      <Card className="mt-5 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="groups" size={18} className="text-brand-500" />
          <h3 className="text-h3 text-ink-900">Coaching Signals</h3>
          <AiBadge />
        </div>

        <div className="space-y-2">
          {coachingSignals.map(c => (
            <div
              key={c.name}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl hairline',
                c.level === 'HIGH' ? 'bg-danger-50' : c.level === 'MEDIUM' ? 'bg-warning-50' : 'bg-surface-muted'
              )}
            >
              <Avatar name={c.name} size={36} />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-ink-900">{c.name}</div>
                <div className="text-body-sm text-ink-500">{c.note}</div>
              </div>
              <div className={cn(
                'text-caption font-bold uppercase tracking-wider',
                c.level === 'HIGH' ? 'text-danger-600' : c.level === 'MEDIUM' ? 'text-warning-600' : 'text-ink-400'
              )}>
                {c.level} RISK
              </div>
              <Button
                variant="outline"
                size="sm"
                iconRight="arrow_forward"
                onClick={() => nav('/app/manager/deals')}
              >
                View deals
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
