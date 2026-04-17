import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, Badge, Button, IconButton } from '../components/ui'
import { Icon } from '../components/Icon'
import { cn } from '../lib/cn'
import { managerDeals, InsightKind } from '../data/manager'

const kindMeta: Record<InsightKind, { label: string; tone: 'danger' | 'warning' | 'success'; icon: string; iconColor: string }> = {
  risk:     { label: 'Risk',          tone: 'danger',  icon: 'error',         iconColor: 'text-danger-500' },
  action:   { label: 'Action Needed', tone: 'warning', icon: 'warning_amber', iconColor: 'text-warning-600' },
  positive: { label: 'Positive',      tone: 'success', icon: 'check_circle',  iconColor: 'text-success-500' }
}

function Sparkline() {
  // downward momentum curve
  return (
    <svg viewBox="0 0 300 100" className="w-full h-24">
      <defs>
        <linearGradient id="mom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F62FE" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0F62FE" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0,30 C60,28 110,40 160,60 C210,80 260,90 300,96 L300,100 L0,100 Z" fill="url(#mom)" />
      <path d="M0,30 C60,28 110,40 160,60 C210,80 260,90 300,96" stroke="#0F62FE" strokeWidth="2" fill="none" />
    </svg>
  )
}

export default function ManagerDealDetail() {
  const { id } = useParams()
  const nav = useNavigate()

  const deal = useMemo(() => managerDeals.find(d => d.id === id) || managerDeals[0], [id])
  const score = deal.riskScore ?? 50
  const scoreTone = score >= 80 ? 'text-danger-500' : score >= 60 ? 'text-warning-600' : 'text-success-600'

  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <IconButton name="arrow_back" variant="outline" onClick={() => nav('/app/manager/deals')} />
          <div>
            <h1 className="text-h1 text-ink-900">{deal.name}</h1>
            <p className="text-body-sm text-ink-500 mt-1">{deal.account} · {deal.owner}</p>
          </div>
        </div>
        <div className="flex items-end gap-3">
          <div className="text-right">
            <div className={cn('text-[40px] font-bold leading-none', scoreTone)}>{score}</div>
          </div>
          <div className="text-caption text-ink-500 pb-1">
            <div>Risk</div>
            <div>Score</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-5">
        {/* LEFT: Deal Overview + Stakeholders + Momentum */}
        <div className="space-y-5">
          <Card>
            <div className="text-caption uppercase tracking-wider text-ink-400 font-semibold mb-3">Deal Overview</div>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-surface-muted flex items-center justify-center">
                  <Icon name="attach_money" size={18} className="text-ink-500" />
                </span>
                <div>
                  <div className="text-caption text-ink-400">Value</div>
                  <div className="font-semibold text-ink-900">{deal.valueLabel}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-surface-muted flex items-center justify-center">
                  <Icon name="bar_chart" size={18} className="text-ink-500" />
                </span>
                <div>
                  <div className="text-caption text-ink-400">Stage</div>
                  <div className="font-semibold text-ink-900">{deal.currentStage}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-surface-muted flex items-center justify-center">
                  <Icon name="schedule" size={18} className="text-ink-500" />
                </span>
                <div>
                  <div className="text-caption text-ink-400">Days in Stage</div>
                  <div className="font-semibold text-ink-900">{deal.daysInStage} days</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-8 w-8 rounded-lg bg-surface-muted flex items-center justify-center">
                  <Icon name="trending_up" size={18} className="text-ink-500" />
                </span>
                <div>
                  <div className="text-caption text-ink-400">Close Date</div>
                  <div className="font-semibold text-ink-900">{deal.closeDate}</div>
                </div>
              </div>
            </div>
          </Card>

          {deal.stakeholders && (
            <Card>
              <div className="text-caption uppercase tracking-wider text-ink-400 font-semibold mb-3 flex items-center gap-1.5">
                <Icon name="group" size={14} /> Stakeholders
              </div>
              <div className="space-y-3">
                {deal.stakeholders.map(s => (
                  <div key={s.name} className="flex items-start gap-2.5">
                    <span className={cn('mt-2 h-2 w-2 rounded-full shrink-0',
                      s.sentiment === 'positive' ? 'bg-success-500' :
                      s.sentiment === 'negative' ? 'bg-warning-500' : 'bg-ink-300'
                    )} />
                    <div>
                      <div className="font-semibold text-ink-900 text-body-sm">{s.name}</div>
                      <div className="text-caption text-ink-500">{s.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card>
            <div className="text-caption uppercase tracking-wider text-ink-400 font-semibold mb-1">Momentum</div>
            <Sparkline />
            <div className="text-caption text-ink-400">Deal velocity slowing over last 30 days</div>
          </Card>
        </div>

        {/* CENTER: AI Insight Panel */}
        <div>
          <Card>
            <div className="text-caption uppercase tracking-wider text-ink-400 font-semibold mb-4">AI Insight Panel</div>
            <div className="space-y-3">
              {(deal.insights || []).map((ins, i) => {
                const m = kindMeta[ins.kind]
                return (
                  <div key={i} className="p-4 rounded-2xl hairline bg-surface-muted">
                    <div className="flex items-start gap-3">
                      <Icon name={m.icon} size={20} className={cn('mt-0.5 shrink-0', m.iconColor)} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge tone={m.tone}>{m.label}</Badge>
                          <Badge tone="success">{ins.confidence} confidence</Badge>
                          <span className="text-caption text-ink-400 font-mono">via {ins.source}</span>
                        </div>
                        <div className="font-semibold text-ink-900 mt-2">{ins.title}</div>
                        <p className="text-body-sm text-ink-600 mt-1">{ins.detail}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
              {(!deal.insights || deal.insights.length === 0) && (
                <div className="p-6 text-center text-ink-400 text-body-sm">
                  No AI insights yet — this deal is on track.
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* RIGHT: Actions */}
        <div>
          <Card>
            <div className="text-caption uppercase tracking-wider text-ink-400 font-semibold mb-3">Actions</div>
            <div className="space-y-2">
              {[
                { icon: 'forum',          label: 'Coach Rep',      primary: true,  onClick: () => nav(`/app/manager/coach/${deal.id}`) },
                { icon: 'call',           label: 'Join Next Call'                 },
                { icon: 'mark_email_unread', label: 'Send Follow-up'              },
                { icon: 'insights',       label: 'Adjust Forecast'                }
              ].map(a => (
                <button
                  key={a.label}
                  onClick={a.onClick}
                  className={cn(
                    'w-full flex items-center gap-3 p-3 rounded-xl hairline transition',
                    a.primary
                      ? 'bg-brand-50 ring-1 ring-brand-200 hover:bg-brand-100'
                      : 'bg-white hover:bg-surface-subtle'
                  )}
                >
                  <Icon name={a.icon} size={18} className={a.primary ? 'text-brand-600' : 'text-ink-600'} />
                  <span className={cn('flex-1 text-left text-body-sm font-semibold', a.primary ? 'text-brand-700' : 'text-ink-800')}>
                    {a.label}
                  </span>
                  <Icon name="chevron_right" size={18} className="text-ink-400" />
                </button>
              ))}
            </div>
          </Card>

          <Card className="mt-5">
            <div className="text-caption uppercase tracking-wider text-ink-400 font-semibold mb-3">Rep Coaching</div>
            <p className="text-body-sm text-ink-600">
              Launch a 1:1 AI coaching session with <span className="font-semibold text-ink-900">{deal.owner}</span> focused on this deal's risks and suggested next steps.
            </p>
            <Button
              variant="primary"
              icon="auto_awesome"
              className="w-full mt-3"
              onClick={() => nav(`/app/manager/coach/${deal.id}`)}
            >
              Start 1:1 AI Coach
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
