import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button, Badge, IconButton, Card, Avatar, Chip } from '../components/ui'
import { Icon } from '../components/Icon'
import { AiBadge } from '../components/Brand'
import { meetings, transcript } from '../data/mock'
import { cn } from '../lib/cn'

export default function CallDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const meeting = meetings.find(m => m.id === id) || meetings[0]
  const [tab, setTab] = useState<'details' | 'summary' | 'actions' | 'transcript' | 'coaching'>('summary')

  return (
    <div>
      <div className="bg-white hairline-b px-8 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IconButton name="arrow_back" variant="outline" onClick={() => nav(-1)} />
            <div>
              <div className="flex items-center gap-3">
                <span className="text-body-sm text-ink-400"># {meeting.id}</span>
                <h1 className="text-h2 text-ink-900">{meeting.title}</h1>
                <Badge tone="success">{meeting.status}</Badge>
              </div>
              <div className="text-body-sm text-ink-500 mt-1 flex items-center gap-3">
                <span className="inline-flex items-center gap-1"><Icon name="event" size={14} />{meeting.date}</span>
                <span className="inline-flex items-center gap-1"><Icon name="schedule" size={14} />{meeting.time}</span>
                <span className="inline-flex items-center gap-1"><Icon name="timer" size={14} />{meeting.duration}</span>
                {meeting.opportunity && (
                  <span className="inline-flex items-center gap-1"><Icon name="workspaces" size={14} />{meeting.opportunity}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Chip icon="tag">Tags ({meeting.tags.length})</Chip>
            <Chip icon="groups">Participants ({meeting.participants.length})</Chip>
            <IconButton name="star_outline" variant="outline" />
            <IconButton name="forum" variant="outline" />
          </div>
        </div>

        <div className="flex items-center gap-1 mt-4">
          {(['details', 'summary', 'actions', 'transcript', 'coaching'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'h-9 px-4 rounded-full text-body-sm font-semibold transition-colors inline-flex items-center gap-2',
                tab === t ? 'bg-brand-500 text-white shadow-card' : 'text-ink-500 hover:bg-surface-subtle'
              )}
            >
              <Icon name={
                t === 'details'    ? 'info' :
                t === 'summary'    ? 'auto_awesome' :
                t === 'actions'    ? 'check_circle' :
                t === 'transcript' ? 'subject' : 'psychology'
              } size={16} />
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 grid grid-cols-3 gap-5 max-w-[1280px] mx-auto">
        <div className="col-span-2 space-y-5">
          {tab === 'details'  && <Details meeting={meeting} />}
          {tab === 'summary'  && <Summary meeting={meeting} />}
          {tab === 'actions'  && <Actions meeting={meeting} />}
          {tab === 'transcript' && <Transcript />}
          {tab === 'coaching' && <Coaching />}
        </div>

        <aside className="space-y-5">
          <RecordingCard />
          <ParticipantsCard meeting={meeting} />
          <TagsCard meeting={meeting} />
        </aside>
      </div>
    </div>
  )
}

function Details({ meeting }: any) {
  return (
    <>
      <Card>
        <h3 className="text-h3 text-ink-900 mb-4">Meeting Details</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            ['DATE', meeting.date],
            ['DURATION', meeting.duration],
            ['STATUS', meeting.status],
            ['TAGS',    meeting.tags.join(', ')]
          ].map(([k, v]: any) => (
            <div key={k}>
              <div className="text-caption text-ink-400">{k}</div>
              <div className="text-body font-semibold text-ink-900 mt-1">{v}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <h3 className="text-h3 text-ink-900 mb-3 inline-flex items-center gap-2"><Icon name="list" />Agenda</h3>
        <ul className="list-disc pl-5 space-y-1 text-body text-ink-700">
          {meeting.agenda.map((a: string) => <li key={a}>{a}</li>)}
        </ul>
      </Card>
    </>
  )
}

function Summary({ meeting }: any) {
  return (
    <>
      <Card className="ai-gradient">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-xl bg-white shadow-card flex items-center justify-center shrink-0">
            <Icon name="auto_awesome" className="text-brand-500" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-ink-900">Everstage meeting summary</span>
              <Badge tone="brand">5 key insights</Badge>
            </div>
            <ul className="mt-3 space-y-2">
              {(meeting.summary || []).map((s: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-body-sm text-ink-700">
                  <Icon name="check_circle" size={16} className="text-brand-500 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 mt-4">
              <Button size="sm" variant="primary" icon="edit_note">Draft follow-up email</Button>
              <Button size="sm" variant="outline" icon="event">Schedule next meeting</Button>
              <Button size="sm" variant="ghost" icon="download">Download summary</Button>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-h3 text-ink-900 mb-4 inline-flex items-center gap-2">
          <Icon name="flag" className="text-brand-500" /> Commitments made
        </h3>
        <div className="space-y-2">
          {[
            { who: 'James (you)', text: "Send updated pricing proposal by Wed", done: false },
            { who: 'Meridian team', text: "Share procurement requirements by Fri", done: true },
            { who: 'James (you)', text: "Schedule exec sponsor intro next week", done: false }
          ].map((c, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hairline">
              <span className={cn('h-5 w-5 rounded-full flex items-center justify-center', c.done ? 'bg-success-50 text-success-600' : 'bg-warning-50 text-warning-600')}>
                <Icon name={c.done ? 'check' : 'schedule'} size={14} />
              </span>
              <div className="flex-1">
                <div className="text-body-sm text-ink-800">{c.text}</div>
                <div className="text-caption text-ink-400">{c.who}</div>
              </div>
              <Badge tone={c.done ? 'success' : 'warning'}>{c.done ? 'Met' : 'Pending'}</Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="text-h3 text-ink-900 mb-4 inline-flex items-center gap-2">
          <Icon name="mood" className="text-brand-500" /> Sentiment &amp; engagement
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Overall sentiment',     value: 'Positive',     delta: '↑ vs last call', tone: 'success' },
            { label: 'Buyer engagement',      value: '82%',          delta: 'High',           tone: 'brand'   },
            { label: 'Talk:Listen ratio',     value: '42 / 58',      delta: 'Ideal',          tone: 'success' }
          ].map(s => (
            <div key={s.label} className="rounded-xl hairline p-4">
              <div className="text-caption text-ink-400">{s.label}</div>
              <div className="text-h2 text-ink-900 mt-1">{s.value}</div>
              <div className={cn('text-caption mt-0.5', s.tone === 'success' ? 'text-success-600' : 'text-brand-600')}>{s.delta}</div>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}

function Actions({ meeting }: any) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-h3 text-ink-900 inline-flex items-center gap-2"><Icon name="check_circle" className="text-brand-500" /> Action items</h3>
        <Button variant="outline" icon="auto_awesome">Auto-create in CRM</Button>
      </div>
      <div className="space-y-2">
        {(meeting.actionItems || []).map((a: any, i: number) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl hairline">
            <input type="checkbox" defaultChecked={a.done} className="h-5 w-5 accent-brand-500" />
            <div className="flex-1">
              <div className={cn('text-body-sm', a.done ? 'text-ink-400 line-through' : 'text-ink-900 font-medium')}>{a.text}</div>
              <div className="text-caption text-ink-400">Owner: {a.owner} · Due {a.due}</div>
            </div>
            <Badge tone="brand"><Icon name="auto_awesome" size={12} /> AI-extracted</Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}

function Transcript() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-h3 text-ink-900">Transcript</h3>
        <div className="flex items-center gap-2">
          <Chip icon="search">Search</Chip>
          <Chip icon="download">Export</Chip>
        </div>
      </div>
      <div className="space-y-4">
        {transcript.map((line, i) => (
          <div key={i} className={cn('flex gap-3 p-3 rounded-xl', line.highlight && 'bg-brand-50')}>
            <span className="text-caption text-ink-400 w-12 shrink-0 mt-0.5">{line.t}</span>
            <div className="flex-1">
              <div className={cn('font-semibold text-body-sm', line.highlight ? 'text-brand-700' : 'text-ink-900')}>{line.speaker}</div>
              <p className="text-body-sm text-ink-700 mt-0.5">{line.text}</p>
              {line.highlight && (
                <div className="mt-2 flex items-center gap-2">
                  <Badge tone="brand"><Icon name="auto_awesome" size={12} /> Commitment</Badge>
                  <Button size="sm" variant="soft" icon="add_task">Create task</Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function Coaching() {
  return (
    <>
      <Card className="ai-gradient">
        <div className="flex items-center gap-2 mb-3"><AiBadge /><span className="font-semibold text-ink-900">Coaching insights</span></div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: 'thumb_up', title: 'What worked', body: 'Clear recap after each agenda item. Buyer stayed engaged throughout.', tone: 'success' },
            { icon: 'lightbulb', title: 'Opportunities', body: 'Price objection surfaced late — introduce TCO earlier next call.', tone: 'warning' },
            { icon: 'question_mark', title: 'Unanswered questions', body: '2 technical questions logged in chat were not addressed.', tone: 'danger' },
            { icon: 'next_plan', title: 'Recommended next step', body: 'Send 3-year TCO comparison; schedule technical deep-dive with champion.', tone: 'brand' }
          ].map(c => (
            <div key={c.title} className="rounded-xl bg-white p-4 hairline">
              <Icon name={c.icon} className={cn(
                c.tone === 'success' ? 'text-success-500' :
                c.tone === 'warning' ? 'text-warning-500' :
                c.tone === 'danger'  ? 'text-danger-500' : 'text-brand-500'
              )} />
              <div className="font-semibold text-ink-900 mt-1">{c.title}</div>
              <div className="text-body-sm text-ink-500 mt-1">{c.body}</div>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}

function RecordingCard() {
  return (
    <Card padded={false} className="overflow-hidden">
      <div className="aspect-video bg-gradient-to-br from-[#C18F78] to-[#5A2C1E] relative">
        <button className="absolute inset-0 flex items-center justify-center">
          <span className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center shadow-pop">
            <Icon name="play_arrow" size={28} className="text-brand-600" />
          </span>
        </button>
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 bg-black/40 backdrop-blur rounded-full px-3 py-1.5">
          <Icon name="play_arrow" size={16} className="text-white" />
          <Icon name="restart_alt" size={14} className="text-white/70" />
          <Icon name="volume_up" size={14} className="text-white/70" />
          <div className="flex-1 h-1 rounded-full bg-white/30">
            <div className="h-full bg-white rounded-full" style={{ width: '22%' }} />
          </div>
          <span className="text-caption text-white">02:30 / 12:35</span>
          <Icon name="fullscreen" size={14} className="text-white/70" />
        </div>
      </div>
    </Card>
  )
}

function ParticipantsCard({ meeting }: any) {
  return (
    <Card>
      <div className="text-caption text-ink-400 mb-3">PARTICIPANTS ({meeting.participants.length})</div>
      <div className="space-y-3">
        {meeting.participants.map((p: any) => (
          <div key={p.name} className="flex items-center gap-3">
            <Avatar name={p.name} size={32} />
            <div className="min-w-0">
              <div className="text-body-sm font-semibold text-ink-900 truncate">{p.name}</div>
              <div className="text-caption text-ink-400">{p.role}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function TagsCard({ meeting }: any) {
  return (
    <Card>
      <div className="text-caption text-ink-400 mb-3">TAGS</div>
      <div className="flex flex-wrap gap-1.5">
        {meeting.tags.map((t: string) => <Badge key={t} tone="brand">#{t}</Badge>)}
        <Badge tone="neutral">+ add</Badge>
      </div>
    </Card>
  )
}
