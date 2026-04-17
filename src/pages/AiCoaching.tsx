import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Card, IconButton, Avatar, Badge, Button } from '../components/ui'
import { Icon } from '../components/Icon'
import { cn } from '../lib/cn'
import { managerDeals, coachingByDeal } from '../data/manager'
import { EverstageAssistant } from '../components/EverstageAssistant'

/* ---------- Pill list row ---------- */
function ListRow({
  text, icon, tone
}: {
  text: string
  icon: string
  tone: 'danger' | 'success' | 'warning' | 'info'
}) {
  const toneMap = {
    danger:  { bg: 'bg-danger-50',  text: 'text-ink-800', icon: 'text-danger-500'  },
    success: { bg: 'bg-success-50', text: 'text-ink-800', icon: 'text-success-500' },
    warning: { bg: 'bg-warning-50', text: 'text-ink-800', icon: 'text-warning-600' },
    info:    { bg: 'bg-brand-50',   text: 'text-ink-800', icon: 'text-brand-500'   }
  }[tone]

  return (
    <div className={cn('flex items-center gap-2 rounded-full px-3 py-2', toneMap.bg)}>
      <Icon name={icon} size={16} className={toneMap.icon} />
      <span className={cn('text-body-sm', toneMap.text)}>{text}</span>
    </div>
  )
}

function SectionCard({
  icon, iconColor, title, subtitle, children, action
}: {
  icon: string; iconColor: string; title: string; subtitle?: string
  children: React.ReactNode; action?: React.ReactNode
}) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-caption uppercase tracking-wider font-bold text-ink-500">
            <Icon name={icon} size={16} className={iconColor} />
            {title}
          </div>
          {subtitle && <div className="text-caption text-ink-400 mt-1">{subtitle}</div>}
        </div>
        {action}
      </div>
      <div className="space-y-2">{children}</div>
    </Card>
  )
}

/* ---------- Normalized CTA — matches Chip primitive ---------- */
function AssistCTA({ label, icon, onClick }: { label: string; icon: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-caption font-semibold bg-brand-50 text-brand-600 hover:bg-brand-100 transition ring-1 ring-brand-100"
    >
      <Icon name={icon} size={14} />
      {label}
    </button>
  )
}

export default function AiCoaching() {
  const { id } = useParams()
  const nav = useNavigate()

  const deal = useMemo(() => managerDeals.find(d => d.id === id) || managerDeals[0], [id])
  const coaching = coachingByDeal[deal.id] || coachingByDeal['MGR-EEP-001']

  const [open, setOpen] = useState(false)
  const [actionId, setActionId] = useState<string | null>(null)

  function launchAction(id: string) {
    setActionId(id)
    setOpen(true)
  }

  const score = deal.riskScore ?? 50
  const scoreTone = score >= 80 ? 'text-danger-600' : score >= 60 ? 'text-warning-600' : 'text-success-600'
  const scoreBg   = score >= 80 ? 'bg-danger-50'    : score >= 60 ? 'bg-warning-50'    : 'bg-success-50'

  return (
    <div className="p-8 max-w-[1280px] mx-auto pb-16">
      {/* Header — one clear action, no gradient button */}
      <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
        <div className="flex items-start gap-3">
          <IconButton name="arrow_back" variant="outline" onClick={() => nav(`/app/manager/deals/${deal.id}`)} />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-h1 text-ink-900">AI Coaching</h1>
              <Badge tone="brand"><Icon name="auto_awesome" size={12} /> aïs</Badge>
              <span className={cn('inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-caption font-bold uppercase tracking-wider', scoreBg, scoreTone)}>
                <Icon name="shield" size={14} />
                Risk {score}
              </span>
            </div>
            <p className="text-body-sm text-ink-500 mt-1">
              {deal.name} · {deal.account} · Coaching <span className="font-semibold text-ink-700">{deal.owner}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" icon="content_copy">Copy prep brief</Button>
          <Button variant="primary" icon="auto_awesome" onClick={() => launchAction('prep-call')}>
            Open Everstage Assistant
          </Button>
        </div>
      </div>

      {/* Call summary — now with metadata */}
      <SectionCard
        icon="call"
        iconColor="text-brand-500"
        title="Call Summary"
        action={<AssistCTA icon="summarize" label="Summarize next steps" onClick={() => launchAction('prep-call')} />}
      >
        <p className="text-body text-ink-800">{coaching.callSummary}</p>

        <div className="flex items-center gap-4 flex-wrap pt-2 mt-2 hairline-t">
          <div className="flex items-center gap-2">
            <Avatar name={deal.owner} size={24} />
            <span className="text-caption text-ink-500">Rep <span className="font-semibold text-ink-800">{deal.owner}</span></span>
          </div>
          <div className="flex items-center gap-1.5 text-caption text-ink-500">
            <Icon name="event" size={14} className="text-ink-400" /> Apr 14, 2026
          </div>
          <div className="flex items-center gap-1.5 text-caption text-ink-500">
            <Icon name="schedule" size={14} className="text-ink-400" /> 34 min call
          </div>
          <div className="flex items-center gap-1.5 text-caption text-ink-500">
            <Icon name="group" size={14} className="text-ink-400" /> {deal.stakeholders?.length ?? 2} stakeholders
          </div>
          <div className="flex items-center gap-1.5 text-caption text-ink-500">
            <Icon name="stairs" size={14} className="text-ink-400" /> Stage <span className="font-semibold text-ink-800">{deal.currentStage}</span>
          </div>
          <div className="flex items-center gap-1.5 text-caption text-ink-500">
            <Icon name="event_available" size={14} className="text-ink-400" /> Closes {deal.closeDate}
          </div>
        </div>
      </SectionCard>

      {/* Objections + What went well / Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <SectionCard
          icon="error" iconColor="text-danger-500" title="Objections Detected"
          subtitle="Surface and disarm these before the 1:1"
          action={<AssistCTA icon="forum" label="Role-play objection" onClick={() => launchAction('roleplay-cfo')} />}
        >
          {coaching.objections.map(o => (
            <ListRow key={o} icon="cancel" tone="danger" text={o} />
          ))}
        </SectionCard>

        <div className="space-y-5">
          <SectionCard
            icon="check_circle" iconColor="text-success-500" title="What Went Well"
            subtitle="Reinforce these behaviours"
          >
            {coaching.didWell.map(o => (
              <ListRow key={o} icon="check_circle" tone="success" text={o} />
            ))}
          </SectionCard>

          <SectionCard
            icon="trending_up" iconColor="text-warning-600"
            title="Gaps to Close Together"
            subtitle="Coaching opportunities — not blame"
            action={<AssistCTA icon="build" label="Generate missing materials" onClick={() => launchAction('ceo-one-pager')} />}
          >
            {coaching.missed.map(o => (
              <ListRow key={o} icon="lightbulb" tone="warning" text={o} />
            ))}
          </SectionCard>
        </div>
      </div>

      {/* Recovery Strategy — promoted to full-width anchor card */}
      <Card className="mt-5 relative overflow-hidden ring-1 ring-brand-100">
        <div className="absolute inset-0 opacity-60 pointer-events-none" style={{
          background: 'radial-gradient(circle at 0% 0%, #D6E4FF 0%, transparent 40%), radial-gradient(circle at 100% 100%, #E0F7FC 0%, transparent 45%)'
        }} />
        <div className="relative">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <div className="flex items-center gap-2 text-caption uppercase tracking-wider font-bold text-brand-600">
                <Icon name="track_changes" size={16} /> Recovery Strategy
              </div>
              <div className="text-caption text-ink-400 mt-1">The single play we're running into this 1:1</div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <AssistCTA icon="description" label="Build CEO one-pager"       onClick={() => launchAction('ceo-one-pager')} />
              <AssistCTA icon="payments"    label="Deferred payment proposal" onClick={() => launchAction('deferred-payment')} />
            </div>
          </div>

          <p className="text-body text-ink-800 mt-3">{coaching.recoveryStrategy}</p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              onClick={() => launchAction('retention-roi')}
              className="flex items-center gap-2 p-3 rounded-xl hairline bg-white hover:bg-surface-subtle text-left transition"
            >
              <span className="h-8 w-8 rounded-lg bg-brand-50 flex items-center justify-center">
                <Icon name="calculate" size={16} className="text-brand-600" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-body-sm font-semibold text-ink-900">ROI model</div>
                <div className="text-caption text-ink-400">Retention savings</div>
              </div>
              <Icon name="chevron_right" size={16} className="text-ink-400" />
            </button>
            <button
              onClick={() => launchAction('email-catherine')}
              className="flex items-center gap-2 p-3 rounded-xl hairline bg-white hover:bg-surface-subtle text-left transition"
            >
              <span className="h-8 w-8 rounded-lg bg-brand-50 flex items-center justify-center">
                <Icon name="mark_email_unread" size={16} className="text-brand-600" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-body-sm font-semibold text-ink-900">Draft CHRO email</div>
                <div className="text-caption text-ink-400">Pre-filled talking points</div>
              </div>
              <Icon name="chevron_right" size={16} className="text-ink-400" />
            </button>
            <button
              onClick={() => launchAction('prep-call')}
              className="flex items-center gap-2 p-3 rounded-xl hairline bg-white hover:bg-surface-subtle text-left transition"
            >
              <span className="h-8 w-8 rounded-lg bg-brand-50 flex items-center justify-center">
                <Icon name="call" size={16} className="text-brand-600" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-body-sm font-semibold text-ink-900">Call prep brief</div>
                <div className="text-caption text-ink-400">Send as calendar pre-read</div>
              </div>
              <Icon name="chevron_right" size={16} className="text-ink-400" />
            </button>
          </div>
        </div>
      </Card>

      {/* Supporting content: Talking Points + Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <SectionCard
          icon="chat_bubble" iconColor="text-brand-500" title="Suggested Talking Points"
          subtitle="In-order during the 1:1"
          action={<AssistCTA icon="mark_email_unread" label="Draft email with these" onClick={() => launchAction('email-catherine')} />}
        >
          {coaching.talkingPoints.map((t, i) => (
            <div key={t} className="flex items-center gap-2.5 rounded-full px-3 py-2 bg-brand-50">
              <span className="h-5 w-5 rounded-full bg-brand-500 text-white text-caption font-bold flex items-center justify-center shrink-0">{i + 1}</span>
              <span className="text-body-sm text-ink-800">{t}</span>
            </div>
          ))}
        </SectionCard>

        <SectionCard
          icon="help" iconColor="text-brand-500" title="Questions to Ask"
          subtitle="Open-ended; listen for the answer"
          action={<AssistCTA icon="call" label="Prep me for the call" onClick={() => launchAction('prep-call')} />}
        >
          {coaching.questions.map(q => (
            <div key={q} className="flex items-center gap-2.5 rounded-full px-3 py-2 bg-brand-50">
              <Icon name="arrow_forward" size={14} className="text-brand-500 shrink-0" />
              <span className="text-body-sm text-ink-800 italic">{q}</span>
            </div>
          ))}
        </SectionCard>
      </div>

      {/* Slim pinned launcher bar */}
      <div className="sticky bottom-4 mt-6 rounded-full bg-ink-900 text-white shadow-pop p-1.5 pl-5 flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="h-7 w-7 rounded-full bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center shrink-0">
            <Icon name="auto_awesome" size={14} className="text-white" />
          </span>
          <span className="text-caption text-white/80 truncate">Everstage has pre-loaded this deal's context · ask anything</span>
        </div>
        <button
          onClick={() => launchAction('prep-call')}
          className="h-10 px-5 rounded-full bg-white text-ink-900 text-body-sm font-semibold hover:bg-white/90 inline-flex items-center gap-2 shrink-0"
        >
          Open Assistant <Icon name="arrow_forward" size={14} />
        </button>
      </div>

      {/* Everstage Assistant — two-panel modal */}
      <EverstageAssistant
        open={open}
        onClose={() => setOpen(false)}
        initialActionId={actionId}
        context={{ title: deal.name, subtitle: `${deal.account} · ${deal.currentStage}`, ownerName: deal.owner }}
      />
    </div>
  )
}
