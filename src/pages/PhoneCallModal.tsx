import { useEffect, useState } from 'react'
import { Avatar, Badge, Button, Card, IconButton, Input, Chip } from '../components/ui'
import { Icon } from '../components/Icon'
import { AiBadge } from '../components/Brand'
import { contacts, transcript } from '../data/mock'
import { cn } from '../lib/cn'

type Mode = 'select' | 'in-call'

export function PhoneCallModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<Mode>('select')
  const [contact, setContact] = useState(contacts[0])
  const [tab, setTab] = useState<'live' | 'transcript' | 'contact'>('transcript')
  const [seconds, setSeconds] = useState(0)
  const [liveNotes, setLiveNotes] = useState([
    { t: '00:42', text: 'Buyer is open to 3-year commit if discount stacks with SSO add-on.', aiTag: 'Commitment' },
    { t: '01:12', text: 'Competitor: CaptivateIQ — already in procurement review.',            aiTag: 'Risk' }
  ])

  useEffect(() => {
    if (mode !== 'in-call') return
    const iv = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(iv)
  }, [mode])

  const fmt = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 backdrop-blur-sm p-4">
      <Card padded={false} className="w-full max-w-[720px] max-h-[92vh] overflow-hidden flex flex-col">
        {mode === 'select' ? (
          <>
            <div className="px-5 py-4 hairline-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <IconButton name="chevron_left" variant="ghost" size="sm" />
                <h3 className="text-h3 text-ink-900">Make a Phone call</h3>
              </div>
              <IconButton name="close" onClick={onClose} />
            </div>
            <div className="p-5 flex-1 overflow-auto">
              <Input icon="search" placeholder="Search Contacts" />

              <div className="text-caption text-ink-400 mt-5 mb-2">RECENT</div>
              {contacts.slice(0, 2).map(c => (
                <button key={c.id}
                  onClick={() => { setContact(c); setMode('in-call'); setSeconds(0) }}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-surface-subtle transition">
                  <Avatar name={c.name} size={40} />
                  <div className="text-left flex-1">
                    <div className="font-semibold text-ink-900">{c.name}</div>
                    <div className="text-caption text-ink-500">{c.phone}</div>
                  </div>
                </button>
              ))}

              <button className="mt-3 text-body-sm text-danger-500 font-semibold inline-flex items-center gap-1">
                <Icon name="add" size={16} /> Add phone number
              </button>

              <div className="text-caption text-ink-400 mt-5 mb-2">CONTACTS</div>
              {contacts.slice(2).map(c => (
                <div key={c.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-subtle transition">
                  <Avatar name={c.name} size={40} />
                  <div className="flex-1">
                    <div className="font-semibold text-ink-900">{c.name}</div>
                    <div className="text-caption text-ink-500">{c.phone}</div>
                  </div>
                  <IconButton name="call" variant="soft" onClick={() => { setContact(c); setMode('in-call'); setSeconds(0) }} />
                </div>
              ))}
            </div>
            <div className="px-5 py-3 hairline-t bg-surface-subtle text-body-sm text-ink-600 flex items-center justify-between">
              <span>Calling from</span>
              <span className="font-semibold text-ink-900">+1 (555) 000-0000</span>
            </div>
          </>
        ) : (
          <>
            <div className="px-5 py-4 hairline-b flex items-center justify-between">
              <IconButton name="expand_more" size="sm" onClick={onClose} />
              <div className="text-center">
                <div className="font-bold text-ink-900 text-h3">{contact.name}</div>
                <div className="text-body-sm text-ink-500">{contact.phone}</div>
              </div>
              <div className="text-body font-bold text-ink-900 tabular-nums">{fmt(seconds)}</div>
            </div>

            <div className="flex justify-center py-4">
              <button
                onClick={() => setMode('select')}
                className="h-12 w-12 rounded-full bg-danger-500 text-white shadow-pop flex items-center justify-center hover:bg-danger-600"
                title="End call"
              >
                <Icon name="call_end" />
              </button>
            </div>

            <div className="px-5 py-2 bg-success-50 flex items-center gap-2 text-success-600 text-body-sm">
              <span className="h-2 w-2 rounded-full bg-success-500" /> Call in progress · aïs is listening
            </div>

            <div className="px-5 py-4 grid grid-cols-5 gap-2">
              {[
                { icon: 'radio_button_checked', label: 'Record', active: true },
                { icon: 'mic_off', label: 'Mute' },
                { icon: 'dialpad', label: 'Keypad' },
                { icon: 'volume_up', label: 'Audio' },
                { icon: 'wifi', label: 'Network' }
              ].map(a => (
                <button key={a.label} className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-surface-subtle">
                  <span className={cn('h-10 w-10 rounded-full flex items-center justify-center',
                    a.active ? 'bg-danger-50 text-danger-500 ring-2 ring-danger-200' : 'bg-surface-subtle text-ink-600')}>
                    <Icon name={a.icon} />
                  </span>
                  <span className="text-caption text-ink-500">{a.label}</span>
                </button>
              ))}
            </div>

            <div className="hairline-t px-5 flex items-center gap-4">
              {(['live', 'transcript', 'contact'] as const).map(t => (
                <button key={t} onClick={() => setTab(t)}
                  className={cn(
                    'h-10 text-body-sm font-semibold relative',
                    tab === t ? 'text-danger-500' : 'text-ink-500'
                  )}>
                  {t === 'live' ? 'Live Notes' : t === 'transcript' ? 'Transcript' : 'Contact Details'}
                  {tab === t && <span className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-danger-500" />}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-auto px-5 py-4 scroll-thin">
              {tab === 'transcript' && (
                <div className="space-y-4">
                  {transcript.map((line, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="text-caption text-ink-400 w-11 shrink-0 mt-1">{line.t}</span>
                      <div>
                        <div className={cn('font-semibold text-body-sm', line.highlight ? 'text-danger-500' : 'text-brand-600')}>{line.speaker}</div>
                        <p className="text-body-sm text-ink-700 mt-0.5">{line.text}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-center">
                    <button className="bg-ink-900 text-white text-body-sm px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                      <Icon name="arrow_downward" size={14} /> Scroll to live
                    </button>
                  </div>
                </div>
              )}

              {tab === 'live' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <AiBadge />
                    <span className="text-body-sm text-ink-500">aïs is extracting commitments &amp; risks in real-time.</span>
                  </div>
                  {liveNotes.map((n, i) => (
                    <div key={i} className="rounded-xl hairline p-3">
                      <div className="flex items-center gap-2">
                        <Badge tone={n.aiTag === 'Risk' ? 'danger' : 'brand'}>{n.aiTag}</Badge>
                        <span className="text-caption text-ink-400">{n.t}</span>
                      </div>
                      <p className="text-body-sm text-ink-700 mt-1">{n.text}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button size="sm" variant="soft" icon="add_task">Create task</Button>
                        <Button size="sm" variant="ghost" icon="edit">Edit</Button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => setLiveNotes([...liveNotes, { t: fmt(seconds), text: 'Quick note from you…', aiTag: 'Note' }])}
                    className="w-full rounded-xl border-2 border-dashed border-ink-200 p-4 text-body-sm text-ink-400 hover:border-brand-500 hover:text-brand-600 transition inline-flex items-center justify-center gap-1.5">
                    <Icon name="add" size={16} /> Add a quick note
                  </button>
                </div>
              )}

              {tab === 'contact' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={contact.name} size={56} />
                    <div>
                      <div className="text-h3 text-ink-900">{contact.name}</div>
                      <div className="text-body-sm text-ink-500">{contact.role} · {contact.account}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    {[
                      ['Phone', contact.phone],
                      ['Email', `${contact.name.split(' ')[0].toLowerCase()}@${(contact.account || 'company').toLowerCase().replace(/\s/g, '')}.com`],
                      ['Time zone', 'America/New York'],
                      ['Local time', '10:42 AM']
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl hairline p-3">
                        <div className="text-caption text-ink-400">{k}</div>
                        <div className="text-body-sm font-semibold text-ink-900">{v}</div>
                      </div>
                    ))}
                  </div>
                  <Chip icon="auto_awesome" className="mt-2">Last 3 interactions · 2 pending commitments</Chip>
                </div>
              )}
            </div>
          </>
        )}
      </Card>
    </div>
  )
}
