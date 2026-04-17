import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Button, Badge, ProgressBar, Chip, IconButton } from '../components/ui'
import { Icon } from '../components/Icon'
import { AiBadge } from '../components/Brand'
import { Avatar } from '../components/ui'
import { useAuth } from '../store/auth'
import { crmSuggestions, opportunities, pendingCallSummaries, tasks } from '../data/mock'
import { cn } from '../lib/cn'
import { AskEverstageButton } from '../components/EverstageLauncher'

function StatCard({ icon, label, value, delta, tone = 'neutral' }: { icon: string; label: string; value: string; delta?: string; tone?: 'neutral' | 'brand' | 'warning' | 'danger' | 'success' }) {
  const toneMap = {
    neutral: 'text-ink-400',
    brand:   'text-brand-500',
    warning: 'text-warning-600',
    danger:  'text-danger-500',
    success: 'text-success-600'
  }
  return (
    <Card className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-body-sm text-ink-500">{label}</span>
        <Icon name={icon} size={18} className={toneMap[tone]} />
      </div>
      <div className="text-h2 font-bold text-ink-900 tracking-tight">{value}</div>
      {delta && <div className={cn('text-caption', tone === 'danger' ? 'text-danger-500' : tone === 'warning' ? 'text-warning-600' : 'text-success-600')}>{delta}</div>}
    </Card>
  )
}

function AiCallSummaryCard() {
  const nav = useNavigate()
  const first = pendingCallSummaries[0]
  return (
    <Card className="ai-gradient hairline p-5 relative overflow-hidden">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-2xl bg-white shadow-card flex items-center justify-center shrink-0">
          <svg width="24" height="24" viewBox="0 0 24 24"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0F62FE"/><stop offset="1" stopColor="#1ABBE2"/></linearGradient></defs><path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" fill="url(#sg)"/></svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-ink-900">New call summary ready — {first.account}</span>
            <Badge tone="brand">New</Badge>
          </div>
          <p className="text-body-sm text-ink-500 mt-0.5">
            Everstage captured <span className="font-semibold text-ink-800">{first.insights} key insights</span> from your {first.minutes}-min call · {first.createdAt}
          </p>
        </div>
        <Button variant="soft" iconRight="arrow_forward" onClick={() => nav('/app/calls/2527')}>Review</Button>
      </div>
    </Card>
  )
}

function RiskCard({ risk }: { risk: typeof opportunities[0] }) {
  const toneMap: any = { HIGH: 'danger', MEDIUM: 'warning', LOW: 'info' }
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl hairline bg-surface-muted">
      <span className={cn('mt-1 h-2 w-2 rounded-full', risk.riskLevel === 'HIGH' ? 'bg-danger-500' : 'bg-warning-500')} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-ink-900 text-body-sm">{risk.name}</span>
          <Badge tone={toneMap[risk.riskLevel || 'LOW']}>{risk.riskLevel}</Badge>
        </div>
        <p className="text-body-sm text-ink-500 mt-1">{risk.aiInsight}</p>
        <div className="flex items-center gap-2 mt-2">
          <AskEverstageButton
            actionId="rep-followup"
            context={{ title: risk.name, subtitle: `${risk.riskLevel} risk`, ownerName: 'James Carter' }}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-caption font-semibold bg-brand-50 text-brand-600 hover:bg-brand-100 ring-1 ring-brand-100"
          >
            Ask Everstage
          </AskEverstageButton>
          <Button size="sm" variant="outline" icon="event">Schedule follow-up</Button>
          <Button size="sm" variant="ghost" iconRight="arrow_forward">View deal</Button>
        </div>
      </div>
      <button className="text-ink-300 hover:text-ink-500"><Icon name="close" size={16} /></button>
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const nav = useNavigate()
  const [applied, setApplied] = useState<Record<number, 'accepted' | 'rejected' | null>>({})
  const risks = opportunities.filter(o => o.riskLevel)

  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      {/* Welcome */}
      <section className="flex items-end justify-between gap-6 mb-6">
        <div>
          <h1 className="text-h1 text-ink-900">Welcome back, <span className="text-gradient-brand">{user?.name?.split(' ')[0] || 'James'}!</span></h1>
          <p className="text-body text-ink-500 mt-1">Focus on selling. Everstage will handle the rest.</p>
        </div>
        <div className="flex items-center gap-2">
          <AskEverstageButton
            actionId="rep-focus"
            context={{ title: 'Your pipeline', subtitle: 'What should I focus on today?', ownerName: user?.name }}
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full text-body-sm font-semibold bg-gradient-to-br from-brand-500 to-cyan-400 text-white shadow-card hover:opacity-95 transition"
          >
            Ask Everstage — what to focus on
          </AskEverstageButton>
          <Button variant="outline" icon="call" onClick={() => nav('/app/call/new')}>Quick call</Button>
          <Button icon="add" onClick={() => nav('/app/opportunities/new')}>Open deal</Button>
        </div>
      </section>

      {/* AI summary banner */}
      <AiCallSummaryCard />

      {/* KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard icon="attach_money"      label="Total pipeline"    value="$757K" delta="+12% this month" tone="brand"   />
        <StatCard icon="trending_up"       label="Deals in progress" value="5"     delta="2 need attention" tone="warning" />
        <StatCard icon="warning_amber"     label="At risk"           value="1"     delta="Action required"  tone="danger"  />
        <StatCard icon="schedule"          label="Avg days in stage" value="8.3"   delta="−2.1 vs last month" tone="success"/>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
        {/* AI Risks */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Icon name="shield" size={18} className="text-warning-600" />
              <h3 className="text-h3 text-ink-900">AI-Identified Risks</h3>
              <Badge tone="warning">{risks.length}</Badge>
            </div>
            <span className="text-caption text-ink-400">Across your pipeline</span>
          </div>
          <div className="space-y-3">
            {risks.map(r => <RiskCard key={r.id} risk={r} />)}
          </div>
        </Card>

        {/* Quick actions / Open deal visual */}
        <div className="space-y-5">
          <Card padded={false} className="bg-dark-card text-white overflow-hidden relative">
            <div className="absolute inset-0 opacity-50" style={{
              background: 'radial-gradient(circle at 30% 20%, #0F62FE 0%, transparent 50%), radial-gradient(circle at 80% 80%, #1ABBE2 0%, transparent 50%)'
            }} />
            <div className="relative p-6">
              <div className="text-caption text-white/60">Today's priority</div>
              <p className="font-semibold text-white text-body mt-2">Re-engage Raj Kim on NovaTech — 21 days dark, competitor present.</p>
              <div className="flex items-center gap-2 mt-4 flex-wrap">
                <AskEverstageButton
                  actionId="rep-prep-call"
                  context={{ title: 'NovaTech Solutions', subtitle: 'Re-engagement call · 3:00 PM today', ownerName: 'James Carter' }}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-ink-900 text-body-sm font-semibold hover:bg-white/90"
                >
                  Prep me with Everstage
                </AskEverstageButton>
                <Button variant="outline" icon="open_in_new" onClick={() => nav('/app/opportunities/OPP-03-789')} className="bg-white/0 text-white hover:bg-white/10 ring-white/20">Open deal</Button>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-h3 text-ink-900">Pipeline health</h3>
              <IconButton name="more_horiz" />
            </div>
            <div className="space-y-3 text-body-sm">
              <div>
                <div className="flex justify-between mb-1"><span className="text-ink-600">Healthy</span><span className="font-semibold">3</span></div>
                <ProgressBar value={60} tone="success" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span className="text-ink-600">At risk</span><span className="font-semibold">2</span></div>
                <ProgressBar value={40} tone="warning" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span className="text-ink-600">Critical</span><span className="font-semibold">1</span></div>
                <ProgressBar value={20} tone="danger" />
              </div>
            </div>
            <div className="text-caption text-ink-400 mt-4">6 active deals in pipeline</div>
          </Card>
        </div>
      </div>

      {/* CRM Suggestions */}
      <Card className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AiBadge />
            <h3 className="text-h3 text-ink-900">Suggested CRM updates</h3>
            <Badge tone="brand">{crmSuggestions.length}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" icon="close" size="sm">Dismiss all</Button>
            <Button variant="primary" icon="done_all" size="sm">Apply safe changes</Button>
          </div>
        </div>
        <div className="divide-y divide-ink-100">
          {crmSuggestions.map((s, i) => {
            const state = applied[i]
            return (
              <div key={i} className="py-3 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-ink-900">{s.deal}</span>
                    <span className="text-ink-400">·</span>
                    <span className="text-body-sm text-ink-500">{s.field}</span>
                    <Chip icon="auto_awesome">Why?</Chip>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="line-through text-ink-400 text-body-sm">{s.from}</span>
                    <Icon name="arrow_forward" size={14} className="text-ink-400" />
                    <span className="font-semibold text-ink-900 text-body-sm">{s.to}</span>
                    <Badge tone="brand">{s.confidence}% confidence</Badge>
                  </div>
                  <p className="text-caption text-ink-400 mt-1 truncate">{s.why}</p>
                </div>
                {state === 'accepted' ? (
                  <Badge tone="success"><Icon name="check" size={14} /> Applied</Badge>
                ) : state === 'rejected' ? (
                  <Badge tone="danger">Dismissed</Badge>
                ) : (
                  <div className="flex items-center gap-2">
                    <IconButton name="close" variant="outline" onClick={() => setApplied({ ...applied, [i]: 'rejected' })} />
                    <IconButton name="check" variant="outline" onClick={() => setApplied({ ...applied, [i]: 'accepted' })} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Card>

      {/* Tasks + Top commission */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-h3 text-ink-900">Your follow-ups</h3>
            <Button variant="ghost" iconRight="arrow_forward" size="sm" onClick={() => nav('/app/tasks')}>View all</Button>
          </div>
          <div className="space-y-2">
            {tasks.slice(0, 4).map(t => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-subtle transition">
                <input type="checkbox" defaultChecked={t.done} className="h-5 w-5 rounded-md accent-brand-500" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={cn('text-body-sm font-medium', t.done ? 'text-ink-400 line-through' : 'text-ink-900')}>{t.title}</span>
                    {t.aiGenerated && <Badge tone="brand"><Icon name="auto_awesome" size={12} /> AI</Badge>}
                  </div>
                  <div className="text-caption text-ink-400 mt-0.5">{t.relatedTo} · Due {t.dueRelative}</div>
                </div>
                <Badge tone={t.priority === 'High' ? 'danger' : t.priority === 'Medium' ? 'warning' : 'neutral'}>{t.priority}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-h3 text-ink-900">Top commission drivers</h3>
            <Icon name="bolt" size={18} className="text-warning-500" />
          </div>
          <div className="space-y-3">
            {[
              { rank: 1, name: 'Meridian Health Systems', amount: '$84,000', delta: '+$4,200',  status: 'Push' },
              { rank: 2, name: 'Strata Pharma',           amount: '$95,000', delta: '+$4,750',  status: 'Closed' },
              { rank: 3, name: 'NovaTech Solutions',      amount: '$120,000',delta: '+$6,000',  status: 'At risk' }
            ].map(d => (
              <div key={d.rank} className="flex items-center gap-3">
                <span className="h-7 w-7 rounded-full bg-ink-100 text-ink-700 font-bold flex items-center justify-center text-caption">{d.rank}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-body-sm font-semibold text-ink-900 truncate">{d.name}</div>
                  <div className="text-caption text-ink-400">{d.amount} · {d.delta}</div>
                </div>
                <Badge tone={d.status === 'Closed' ? 'success' : d.status === 'At risk' ? 'danger' : 'brand'}>{d.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
