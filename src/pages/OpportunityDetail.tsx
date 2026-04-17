import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button, Badge, IconButton, Tabs, Card, Avatar, Chip } from '../components/ui'
import { Icon } from '../components/Icon'
import { AiBadge } from '../components/Brand'
import { AiAssistant } from '../components/AiAssistant'
import { opportunities } from '../data/mock'
import { cn } from '../lib/cn'

export default function OpportunityDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const opp = opportunities.find(o => o.id === id) || opportunities[0]
  const [tab, setTab] = useState('engagements')
  const [engagementTab, setEngagementTab] = useState('notes')
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false)

  const tabs = [
    { key: 'overview',    label: 'Overview' },
    { key: 'details',     label: 'Details' },
    { key: 'engagements', label: 'Engagements' },
    { key: 'stakeholder', label: 'Internal Stakeholder' },
    { key: 'attachments', label: 'Attachments' },
    { key: 'quotes',      label: 'Quotes' },
    { key: 'billing',     label: 'Billing Plan' },
    { key: 'demand',      label: 'Demand Request' }
  ]

  const engagementTabs = [
    { key: 'activity', label: 'Activity', count: 9 },
    { key: 'notes',    label: 'Notes',    count: 2 },
    { key: 'emails',   label: 'Emails',   count: 1 },
    { key: 'calls',    label: 'Calls',    count: 1 },
    { key: 'meetings', label: 'Meetings', count: 1 },
    { key: 'tasks',    label: 'Tasks',    count: 4 }
  ]

  return (
    <div>
      {/* Sub-header */}
      <div className="bg-white hairline-b px-8 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <IconButton name="arrow_back" variant="outline" onClick={() => nav('/app/opportunities')} />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-body-sm text-ink-400">
                <span>OPP/H001</span>
                <span>-</span>
                <span className="truncate text-ink-900 font-semibold">Innovative Technologies for Tomorrow's Challenges</span>
              </div>
            </div>
            <Badge tone="success"><span className="h-1.5 w-1.5 rounded-full bg-success-500" /> Active</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge tone="success" className="h-8 px-3"><Icon name="check_circle" size={14} /> Qualified</Badge>
            <IconButton name="star_outline" variant="outline" />
            <IconButton name="forum" variant="outline" />
            <IconButton name="settings" variant="outline" />
          </div>
        </div>

        {/* Main tabs */}
        <div className="flex items-center gap-1 mt-4 overflow-x-auto scroll-thin">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'h-10 px-4 text-body-sm font-medium rounded-t-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap',
                tab === t.key ? 'bg-ink-900 text-white' : 'text-ink-500 hover:text-ink-800'
              )}
            >
              <Icon name={iconFor(t.key)} size={16} />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 max-w-[1280px] mx-auto">
        {/* AI Brief — always on top */}
        <Card className="ai-gradient mb-6">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-white shadow-card flex items-center justify-center shrink-0">
              <Icon name="auto_awesome" className="text-brand-500" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-ink-900">Everstage deal brief</span>
                <Badge tone="brand">Updated 12m ago</Badge>
              </div>
              <p className="text-body-sm text-ink-600 mt-1 max-w-4xl">
                <span className="font-semibold text-ink-800">Where this deal stands:</span> Qualified, $185K, 23 days to Q2 close.
                Champion <span className="text-brand-600 font-semibold">Aswini Balasubramaniam</span> confirmed budget on Nov 12.
                <span className="font-semibold text-ink-800"> What's next:</span> Multi-thread into the CTO (no exec sponsor identified yet) and send the security questionnaire response by Fri.
                <span className="font-semibold text-ink-800"> Watch-out:</span> No activity in 6 days — momentum slipping.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <Button size="sm" variant="primary" icon="edit_note" onClick={() => setAiAssistantOpen(true)}>Draft follow-up email</Button>
                <Button size="sm" variant="outline" icon="event">Schedule multi-thread meeting</Button>
                <Button size="sm" variant="ghost" iconRight="arrow_forward">View full brief</Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Engagements tabs */}
        {tab === 'engagements' && (
          <>
            <div className="flex items-center gap-1 hairline-b mb-5">
              {engagementTabs.map(t => (
                <button
                  key={t.key}
                  onClick={() => setEngagementTab(t.key)}
                  className={cn(
                    'relative h-11 px-4 text-body-sm font-medium transition-colors',
                    engagementTab === t.key ? 'text-brand-500' : 'text-ink-500 hover:text-ink-800'
                  )}
                >
                  {t.label} ({t.count})
                  {engagementTab === t.key && <span className="absolute left-2 right-2 bottom-0 h-0.5 rounded-full bg-brand-500" />}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-2 space-y-5">
                {engagementTab === 'notes' && <NotesPanel />}
                {engagementTab === 'calls' && <CallsPanel />}
                {engagementTab === 'meetings' && <CallsPanel />}
                {engagementTab === 'activity' && <ActivityPanel />}
                {engagementTab === 'emails' && <EmailsPanel />}
                {engagementTab === 'tasks' && <TasksPanel />}
              </div>
              <div className="space-y-5">
                <OwnerCard opp={opp} />
                <KeyDates opp={opp} />
                <StakeholdersCard />
              </div>
            </div>
          </>
        )}

        {tab === 'overview' && <OverviewPanel opp={opp} />}
      </div>

      <AiAssistant
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
        context={`Deal: ${opp.name}`}
      />
    </div>
  )
}

function iconFor(key: string) {
  return ({
    overview:   'dashboard',
    details:    'description',
    engagements:'show_chart',
    stakeholder:'groups',
    attachments:'attach_file',
    quotes:     'receipt_long',
    billing:    'payments',
    demand:     'trending_up'
  } as any)[key] || 'dashboard'
}

function NotesPanel() {
  const [value, setValue] = useState('')
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className="relative">
          <Icon name="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input placeholder="Search notes" className="h-10 pl-9 pr-3 rounded-full hairline bg-white w-72 text-body-sm" />
        </div>
        <Button variant="primary" icon="add">Add Notes</Button>
      </div>

      <div className="text-caption text-ink-500 mb-2 inline-flex items-center gap-1"><Icon name="push_pin" size={14} /> PINNED (2)</div>
      <div className="space-y-3">
        <Note
          author="Nick Kirshke"
          when="Mar 9, 2024 at 11:41 AM EDT"
          text="@Anna Talud has technical questions about the tracking code. Can you take a look at their question?"
          aiSuggested
        />
        <Note
          author="Nick Kirshke"
          when="Mar 13, 2024 at 4:00 PM EST"
          text="Review project documentation and provide feedback"
        />
      </div>

      <div className="text-caption text-ink-500 mt-6 mb-2 inline-flex items-center gap-1"><Icon name="schedule" size={14} /> UPCOMING (7)</div>
      <div className="space-y-3">
        <Note
          author="Everstage (auto-logged)"
          when="Today, 9:04 AM · From Kickoff call"
          text="Buyer committed to Q2 close. Pricing tier decision postponed to next steering committee. Design team to hand off final screens by EOW."
          aiGenerated
        />
      </div>

      {/* Composer */}
      <div className="mt-6 rounded-2xl hairline p-3">
        <textarea
          value={value} onChange={e => setValue(e.target.value)}
          placeholder="Add a note… or drop a voice memo — aïs will transcribe and tag it."
          className="w-full resize-none min-h-[72px] text-body-sm p-2 focus:outline-none"
        />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <IconButton name="mic" size="sm" variant="soft" />
            <IconButton name="attach_file" size="sm" />
            <IconButton name="alternate_email" size="sm" />
            <IconButton name="emoji_emotions" size="sm" />
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" icon="auto_awesome">Summarize</Button>
            <Button size="sm" variant="primary" icon="send">Save note</Button>
          </div>
        </div>
      </div>
    </Card>
  )
}

function Note({ author, when, text, aiSuggested, aiGenerated }: { author: string; when: string; text: string; aiSuggested?: boolean; aiGenerated?: boolean }) {
  return (
    <div className="rounded-xl hairline p-4">
      <div className="flex items-center gap-2 text-body-sm">
        <Icon name="sticky_note_2" size={16} className="text-brand-500" />
        <span className="font-semibold text-ink-900">Note</span>
        <span className="text-ink-400">logged by</span>
        <span className="font-semibold text-ink-800">{author}</span>
        {aiGenerated && <Badge tone="brand"><Icon name="auto_awesome" size={12} /> AI-logged</Badge>}
        <span className="ml-auto text-caption text-ink-400">{when}</span>
        <Icon name="push_pin" size={14} className="text-brand-500" />
      </div>
      <p className="text-body-sm text-ink-700 mt-2 pl-6">{text}</p>
      {aiSuggested && (
        <div className="mt-3 flex items-center gap-2 pl-6">
          <Button size="sm" variant="soft" icon="auto_awesome">Create to-do to follow up (3 business days)</Button>
          <Button size="sm" variant="ghost">Dismiss</Button>
        </div>
      )}
    </div>
  )
}

function OwnerCard({ opp }: { opp: typeof opportunities[0] }) {
  return (
    <Card>
      <div className="text-caption text-ink-400 mb-3">OPPORTUNITY OWNER</div>
      <div className="flex items-center gap-3">
        <Avatar name="James Carter" size={44} />
        <div>
          <div className="font-semibold text-ink-900">James Carter</div>
          <div className="text-caption text-ink-500">Senior Account Executive</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-body-sm">
        <div>
          <div className="text-caption text-ink-400">Value</div>
          <div className="font-bold text-ink-900">${opp.value.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-caption text-ink-400">Days to close</div>
          <div className="font-bold text-ink-900">{opp.daysToGo}</div>
        </div>
        <div>
          <div className="text-caption text-ink-400">Service</div>
          <div className="font-semibold text-ink-800">{opp.service}</div>
        </div>
        <div>
          <div className="text-caption text-ink-400">Stage</div>
          <div className="font-semibold text-ink-800">{opp.stage}</div>
        </div>
      </div>
    </Card>
  )
}

function KeyDates({ opp }: { opp: any }) {
  return (
    <Card>
      <div className="text-caption text-ink-400 mb-3">KEY DATES</div>
      <div className="space-y-3">
        {[
          { icon: 'event_available', label: 'Created', value: 'Nov 1, 2024' },
          { icon: 'flag',            label: 'Close date', value: 'May 15' },
          { icon: 'call',            label: 'Last touch', value: '6 days ago', warn: true }
        ].map(d => (
          <div key={d.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name={d.icon} size={16} className={d.warn ? 'text-warning-600' : 'text-ink-400'} />
              <span className="text-body-sm text-ink-600">{d.label}</span>
            </div>
            <span className={cn('text-body-sm font-semibold', d.warn ? 'text-warning-600' : 'text-ink-900')}>{d.value}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

function StakeholdersCard() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <div className="text-caption text-ink-400">STAKEHOLDERS (5)</div>
        <IconButton name="add" size="sm" variant="soft" />
      </div>
      <div className="space-y-3">
        {[
          { name: 'Aswini Bala',   role: 'Champion · CEO',        strength: 'strong' },
          { name: 'Priya Iyer',    role: 'Decision Maker · CFO',  strength: 'medium' },
          { name: 'Michael Chen',  role: 'Technical Buyer',       strength: 'strong' },
          { name: 'Emily Wong',    role: 'User',                  strength: 'weak' }
        ].map(p => (
          <div key={p.name} className="flex items-center gap-3">
            <Avatar name={p.name} size={32} />
            <div className="flex-1 min-w-0">
              <div className="text-body-sm font-semibold text-ink-900 truncate">{p.name}</div>
              <div className="text-caption text-ink-400 truncate">{p.role}</div>
            </div>
            <div className="flex items-center gap-0.5">
              {[1,2,3].map(i => (
                <span key={i} className={cn('h-1.5 w-3 rounded-full',
                  (p.strength === 'strong' ? i <= 3 : p.strength === 'medium' ? i <= 2 : i <= 1) ? 'bg-brand-500' : 'bg-ink-100')} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function CallsPanel() {
  const nav = useNavigate()
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-h3 text-ink-900">Recent calls &amp; meetings</h3>
        <Button variant="primary" icon="call">Start a call</Button>
      </div>
      <div className="space-y-3">
        {[
          { id: '2526', title: 'Kickoff Meeting',       date: 'Mar 31, 2024 · 45 min', tags: ['design', 'ux'], summary: 'Sprint 14 is 85% complete; beta by first week of Dec.' },
          { id: '2527', title: 'Pricing Call — NovaTech',date: 'Nov 16, 2024 · 32 min', tags: ['pricing'],       summary: 'Raj raised price objection — CaptivateIQ 18% lower on parity features.' }
        ].map(c => (
          <div key={c.id} className="rounded-xl hairline p-4 hover:bg-surface-muted transition cursor-pointer" onClick={() => nav(`/app/calls/${c.id}`)}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Icon name="videocam" className="text-brand-500" />
                <span className="font-semibold text-ink-900">#{c.id} {c.title}</span>
                <Badge tone="success">Completed</Badge>
              </div>
              <span className="text-caption text-ink-400">{c.date}</span>
            </div>
            <p className="text-body-sm text-ink-600 mt-2 flex items-start gap-2">
              <Icon name="auto_awesome" size={14} className="text-brand-500 mt-0.5" />
              <span><span className="font-semibold">aïs summary:</span> {c.summary}</span>
            </p>
            <div className="flex items-center gap-1.5 mt-2">
              {c.tags.map(t => <Badge key={t} tone="brand">#{t}</Badge>)}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function ActivityPanel() {
  const activities = [
    { when: 'Today, 9:04 AM', icon: 'call', text: 'Pricing call with Raj Mehta (NovaTech) — 32 min · AI summary created', ai: true },
    { when: 'Yesterday',      icon: 'mail', text: 'Follow-up email drafted by aïs — ready for your review', ai: true },
    { when: 'Mon, 2:00 PM',   icon: 'event', text: 'Kickoff meeting with Meridian — 6 participants · 45 min' },
    { when: 'Sun',            icon: 'edit',  text: 'You updated the stage from Discovery → Proposal' },
    { when: 'Nov 12',         icon: 'description', text: 'Proposal v2 uploaded' }
  ]
  return (
    <Card>
      <h3 className="text-h3 text-ink-900 mb-4">Activity timeline</h3>
      <div className="relative pl-8">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-ink-100" />
        {activities.map((a, i) => (
          <div key={i} className="relative py-3">
            <div className="absolute -left-[26px] h-6 w-6 rounded-full bg-white hairline flex items-center justify-center">
              <Icon name={a.icon} size={14} className="text-brand-500" />
            </div>
            <div className="text-caption text-ink-400 mb-0.5">{a.when}</div>
            <div className="text-body-sm text-ink-800 flex items-center gap-2">
              {a.text}
              {a.ai && <Badge tone="brand"><Icon name="auto_awesome" size={12} /> AI</Badge>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function EmailsPanel() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-h3 text-ink-900">Conversations</h3>
        <Button variant="primary" icon="edit">Compose</Button>
      </div>
      <div className="ai-gradient rounded-xl p-4">
        <div className="flex items-center gap-2">
          <AiBadge />
          <span className="font-semibold text-ink-900">Draft ready — Re: Proposal follow-up</span>
        </div>
        <p className="text-body-sm text-ink-600 mt-2">
          Hi Aswini, Following up on our kickoff — attaching the revised proposal incorporating your Q2 close target and the design handoff timeline we agreed. Happy to walk through any part…
        </p>
        <div className="flex items-center gap-2 mt-3">
          <Chip icon="tune">Tone: Formal</Chip>
          <Chip icon="tune">Length: Medium</Chip>
          <Chip icon="tune">Call-to-action: Book call</Chip>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Button size="sm" variant="primary" icon="send">Send</Button>
          <Button size="sm" variant="outline" icon="edit">Edit</Button>
          <Button size="sm" variant="ghost" icon="refresh">Regenerate</Button>
        </div>
      </div>
    </Card>
  )
}

function TasksPanel() {
  return (
    <Card>
      <h3 className="text-h3 text-ink-900 mb-4">Open tasks</h3>
      <div className="space-y-2">
        {[
          { t: 'Send TCO model to Raj (NovaTech)', due: 'Today, 5 PM', ai: true, p: 'High' },
          { t: 'Schedule exec sponsor intro', due: 'Tomorrow', ai: true, p: 'High' },
          { t: 'Draft MAP for Dec beta launch', due: 'Fri', ai: false, p: 'Medium' },
          { t: 'Upload procurement security questionnaire', due: 'Mon', ai: false, p: 'Low' }
        ].map((t, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-subtle">
            <input type="checkbox" className="h-5 w-5 accent-brand-500" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-body-sm font-medium text-ink-900">{t.t}</span>
                {t.ai && <Badge tone="brand"><Icon name="auto_awesome" size={12} /> AI</Badge>}
              </div>
              <div className="text-caption text-ink-400">Due {t.due}</div>
            </div>
            <Badge tone={t.p === 'High' ? 'danger' : t.p === 'Medium' ? 'warning' : 'neutral'}>{t.p}</Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}

function OverviewPanel({ opp }: { opp: any }) {
  return (
    <div className="grid grid-cols-3 gap-5">
      <Card className="col-span-2">
        <h3 className="text-h3 text-ink-900 mb-4">Deal Overview</h3>
        <div className="grid grid-cols-2 gap-5">
          {[
            ['Opportunity ID', `#${opp.id}`],
            ['Name',           opp.name],
            ['Value',          `$${opp.value.toLocaleString()}`],
            ['Service Type',   opp.service],
            ['Project Name',   opp.projectName],
            ['Account',        opp.account],
            ['Contact',        opp.contact],
            ['Owner',          opp.owner]
          ].map(([k, v]) => (
            <div key={k} className="border-b border-ink-100 pb-3">
              <div className="text-caption text-ink-400">{k}</div>
              <div className="text-body font-semibold text-ink-900">{v}</div>
            </div>
          ))}
        </div>
      </Card>
      <div className="space-y-5">
        <OwnerCard opp={opp} />
        <KeyDates opp={opp} />
      </div>
    </div>
  )
}
