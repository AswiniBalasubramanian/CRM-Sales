import { useNavigate } from 'react-router-dom'
import { Card, Button, Badge, ProgressBar, IconButton, Avatar } from '../components/ui'
import { Icon } from '../components/Icon'
import { AiBadge } from '../components/Brand'
import { useAuth } from '../store/auth'
import { forecast, worryDeals, coachingSignals, managerDeals } from '../data/manager'
import { cn } from '../lib/cn'

/* Same StatCard shape as rep Dashboard — only labels/values change */
function StatCard({ icon, label, value, delta, tone = 'neutral' }: {
  icon: string; label: string; value: string; delta?: string
  tone?: 'neutral' | 'brand' | 'warning' | 'danger' | 'success'
}) {
  const toneMap = {
    neutral: 'text-ink-400',
    brand:   'text-brand-500',
    warning: 'text-warning-600',
    danger:  'text-danger-500',
    success: 'text-success-600'
  } as const
  return (
    <Card className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-body-sm text-ink-500">{label}</span>
        <Icon name={icon} size={18} className={toneMap[tone]} />
      </div>
      <div className="text-h2 font-bold text-ink-900 tracking-tight">{value}</div>
      {delta && (
        <div className={cn('text-caption',
          tone === 'danger' ? 'text-danger-500' :
          tone === 'warning' ? 'text-warning-600' :
          'text-success-600'
        )}>
          {delta}
        </div>
      )}
    </Card>
  )
}

function RiskCard({ deal }: { deal: typeof worryDeals[0] }) {
  const nav = useNavigate()
  const isCrit = deal.health === 'Critical'
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl hairline bg-surface-muted">
      <span className={cn('mt-1 h-2 w-2 rounded-full', isCrit ? 'bg-danger-500' : 'bg-warning-500')} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-ink-900 text-body-sm">{deal.name}</span>
          <Badge tone={isCrit ? 'danger' : 'warning'}>{deal.health}</Badge>
          <span className="text-caption text-ink-400">· {deal.owner} · {deal.amount}</span>
        </div>
        <p className="text-body-sm text-ink-500 mt-1">{deal.reason}</p>
        <div className="flex items-center gap-2 mt-2">
          <Button size="sm" variant="outline" icon="forum" onClick={() => nav(`/app/manager/coach/${deal.id}`)}>Coach rep</Button>
          <Button size="sm" variant="ghost" iconRight="arrow_forward" onClick={() => nav(`/app/manager/deals/${deal.id}`)}>View deal</Button>
        </div>
      </div>
      <button className="text-ink-300 hover:text-ink-500"><Icon name="close" size={16} /></button>
    </div>
  )
}

export default function ManagerHome() {
  const { user } = useAuth()
  const nav = useNavigate()

  const healthy = managerDeals.filter(d => d.health === 'healthy').length
  const atRisk  = managerDeals.filter(d => d.health === 'at-risk').length
  const critical = managerDeals.filter(d => d.health === 'critical').length

  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      {/* Welcome — identical pattern to rep Dashboard */}
      <section className="flex items-end justify-between gap-6 mb-6">
        <div>
          <h1 className="text-h1 text-ink-900">
            Welcome back, <span className="text-gradient-brand">{user?.name?.split(' ')[0] || 'Vikram'}!</span>
          </h1>
          <p className="text-body text-ink-500 mt-1">Your team. One view. aïs keeps the forecast honest.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon="view_timeline" onClick={() => nav('/app/manager/deals')}>Deal Control Tower</Button>
          <Button icon="insights" onClick={() => nav('/app/manager/deal-pulse')}>Forecast & Risk</Button>
        </div>
      </section>

      {/* AI summary banner — manager context */}
      <Card className="ai-gradient hairline p-5 relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-white shadow-card flex items-center justify-center shrink-0">
            <Icon name="auto_awesome" size={24} className="text-[#4B1FD6]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-ink-900">
                Your Q2 forecast is <span className="text-danger-600 font-bold">₹168K below rep submission</span>
              </span>
              <Badge tone="warning">AI-adjusted</Badge>
            </div>
            <p className="text-body-sm text-ink-500 mt-0.5">
              aïs expects 12% lower close rate on late-stage deals · <span className="font-semibold text-ink-800">3 deals</span> need your attention today
            </p>
          </div>
          <Button variant="soft" iconRight="arrow_forward" onClick={() => nav('/app/manager/deal-pulse')}>Open Deal Pulse</Button>
        </div>
      </Card>

      {/* KPIs — same grid as rep, manager labels */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard icon="flag"           label="Q2 Target"          value={forecast.quarterTarget} delta="60-person org"           tone="brand"   />
        <StatCard icon="auto_awesome"   label="AI-Adjusted Forecast" value={forecast.aiAdjusted}  delta={forecast.deltaLabel}     tone="danger"  />
        <StatCard icon="badge"          label="Rep-Submitted"      value={forecast.repSubmitted} delta="Aggregated from team"    tone="neutral" />
        <StatCard icon="warning_amber"  label="At-Risk Deals"      value={`${atRisk + critical}`} delta={`${critical} critical`} tone="warning" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
        {/* AI Risks — now "Deals That Worry Us" */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Icon name="shield" size={18} className="text-warning-600" />
              <h3 className="text-h3 text-ink-900">Deals That Worry Us</h3>
              <Badge tone="warning">{worryDeals.length}</Badge>
            </div>
            <button className="text-caption text-brand-600 font-semibold hover:underline" onClick={() => nav('/app/manager/deal-pulse')}>
              See all team risks →
            </button>
          </div>
          <div className="space-y-3">
            {worryDeals.map(d => <RiskCard key={d.name} deal={d} />)}
          </div>
        </Card>

        {/* Today's priority + pipeline health */}
        <div className="space-y-5">
          <Card padded={false} className="bg-dark-card text-white overflow-hidden relative">
            <div className="absolute inset-0 opacity-50" style={{
              background: 'radial-gradient(circle at 30% 20%, #6A3FDB 0%, transparent 50%), radial-gradient(circle at 80% 80%, #3300FF 0%, transparent 50%)'
            }} />
            <div className="relative p-6">
              <div className="text-caption text-white/60">Today's priority</div>
              <p className="font-semibold text-white text-body mt-2">Coach Sara on NovaTech — champion dark 21 days, CaptivateIQ in the deal.</p>
              <Button variant="primary" icon="forum" className="mt-4" onClick={() => nav('/app/manager/coach/MGR-AIW-004')}>
                Coach rep
              </Button>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-h3 text-ink-900">Pipeline health</h3>
              <IconButton name="more_horiz" />
            </div>
            <div className="space-y-3 text-body-sm">
              <div>
                <div className="flex justify-between mb-1"><span className="text-ink-600">Healthy</span><span className="font-semibold">{healthy}</span></div>
                <ProgressBar value={(healthy / managerDeals.length) * 100} tone="success" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span className="text-ink-600">At risk</span><span className="font-semibold">{atRisk}</span></div>
                <ProgressBar value={(atRisk / managerDeals.length) * 100} tone="warning" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span className="text-ink-600">Critical</span><span className="font-semibold">{critical}</span></div>
                <ProgressBar value={(critical / managerDeals.length) * 100} tone="danger" />
              </div>
            </div>
            <div className="text-caption text-ink-400 mt-4">{managerDeals.length} active deals across the team</div>
          </Card>
        </div>
      </div>

      {/* Coaching signals row */}
      <Card className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AiBadge />
            <h3 className="text-h3 text-ink-900">Coaching Signals</h3>
            <Badge tone="brand">{coachingSignals.length}</Badge>
          </div>
          <Button variant="ghost" iconRight="arrow_forward" size="sm" onClick={() => nav('/app/manager/deal-pulse')}>View all</Button>
        </div>

        <div className="divide-y divide-ink-100">
          {coachingSignals.map(c => (
            <div key={c.name} className="py-3 flex items-center gap-3">
              <Avatar name={c.name} size={36} />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-ink-900">{c.name}</div>
                <div className="text-body-sm text-ink-500">{c.note}</div>
              </div>
              <span className={cn(
                'text-caption font-bold uppercase tracking-wider',
                c.level === 'HIGH' ? 'text-danger-600' :
                c.level === 'MEDIUM' ? 'text-warning-600' :
                'text-ink-400'
              )}>
                {c.level} RISK
              </span>
              <Button variant="outline" size="sm" iconRight="arrow_forward" onClick={() => nav('/app/manager/deals')}>View deals</Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Bottom commission-drivers mirror (manager: top movers in forecast) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6 mb-8">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-h3 text-ink-900">Closing soon · next 30 days</h3>
            <Button variant="ghost" iconRight="arrow_forward" size="sm" onClick={() => nav('/app/manager/deals')}>Open deals</Button>
          </div>
          <div className="space-y-2">
            {managerDeals.filter(d => d.health === 'closing' || d.health === 'healthy').map(d => (
              <div key={d.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-subtle transition cursor-pointer" onClick={() => nav(`/app/manager/deals/${d.id}`)}>
                <Avatar name={d.owner} size={28} />
                <div className="flex-1 min-w-0">
                  <div className="text-body-sm font-semibold text-ink-900 truncate">{d.name}</div>
                  <div className="text-caption text-ink-400">{d.account} · {d.owner} · Close {d.closeDate}</div>
                </div>
                <span className="text-body-sm font-semibold text-ink-900">{d.valueLabel}</span>
                <Badge tone={d.health === 'closing' ? 'brand' : 'success'}>{d.health === 'closing' ? 'Closing' : 'Healthy'}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-h3 text-ink-900">Top movers this week</h3>
            <Icon name="bolt" size={18} className="text-warning-500" />
          </div>
          <div className="space-y-3">
            {[
              { rank: 1, name: 'Pinnacle Health',       amount: '₹245K', delta: '+₹45K',  status: 'Closing' },
              { rank: 2, name: 'Meridian Technologies', amount: '₹285K', delta: '−₹40K',  status: 'At risk' },
              { rank: 3, name: 'NovaTech Solutions',    amount: '₹120K', delta: '−₹30K',  status: 'Critical' }
            ].map(d => (
              <div key={d.rank} className="flex items-center gap-3">
                <span className="h-7 w-7 rounded-full bg-ink-100 text-ink-700 font-bold flex items-center justify-center text-caption">{d.rank}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-body-sm font-semibold text-ink-900 truncate">{d.name}</div>
                  <div className="text-caption text-ink-400">{d.amount} · {d.delta}</div>
                </div>
                <Badge tone={d.status === 'Closing' ? 'brand' : d.status === 'Critical' ? 'danger' : 'warning'}>{d.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
