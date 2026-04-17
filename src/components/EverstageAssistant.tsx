import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './Icon'
import { Button, IconButton, Avatar, Badge } from './ui'
import { AssistantAction, BuilderBlock, assistantLibrary } from '../data/manager'

export type AssistantContext = {
  title: string           // e.g. "Follow-up Contract Review Proposal" or deal name
  subtitle?: string       // e.g. account name / deal stage
  ownerName?: string      // rep / person on the deal
}

type Message =
  | { role: 'user';      content: string }
  | { role: 'assistant'; content: string; streaming?: boolean; chips?: string[]; sourceActionId?: string }

/* ---------- Small block renderer ---------- */
function Block({ block }: { block: BuilderBlock }) {
  switch (block.kind) {
    case 'stat':
      return (
        <div className={cn(
          'rounded-2xl p-4 ring-1',
          block.tone === 'success' ? 'bg-success-50 ring-success-500/20' :
          block.tone === 'warning' ? 'bg-warning-50 ring-warning-500/20' :
          block.tone === 'danger'  ? 'bg-danger-50 ring-danger-500/20'  :
          block.tone === 'brand'   ? 'bg-brand-50 ring-brand-200'       :
          'bg-surface-muted ring-ink-100'
        )}>
          <div className="text-caption uppercase tracking-wider font-bold text-ink-500">{block.label}</div>
          <div className={cn(
            'text-h1 font-bold mt-1 tracking-tight',
            block.tone === 'success' ? 'text-success-600' :
            block.tone === 'warning' ? 'text-warning-600' :
            block.tone === 'danger'  ? 'text-danger-600'  :
            'text-ink-900'
          )}>{block.value}</div>
        </div>
      )

    case 'kv':
      return (
        <div className="rounded-xl p-3 bg-brand-50 ring-1 ring-brand-100">
          <div className="text-caption uppercase tracking-wider font-bold text-brand-600">{block.label}</div>
          <div className="text-body text-ink-900 mt-1 font-medium">{block.value}</div>
        </div>
      )

    case 'text':
      return (
        <div className="rounded-xl p-3 hairline bg-white">
          <div className="flex items-center justify-between mb-1.5">
            <div className="text-caption uppercase tracking-wider font-bold text-ink-500">{block.label}</div>
            {block.editable && (
              <button className="inline-flex items-center gap-1 text-caption text-brand-600 hover:text-brand-700">
                <Icon name="edit" size={12} /> Edit
              </button>
            )}
          </div>
          <p className="text-body text-ink-800 whitespace-pre-wrap">{block.body}</p>
        </div>
      )

    case 'bullets':
      return (
        <div className="rounded-xl p-3 hairline bg-white">
          <div className="text-caption uppercase tracking-wider font-bold text-ink-500 mb-2">{block.label}</div>
          <ul className="space-y-1.5">
            {block.items.map(it => (
              <li key={it} className="flex items-start gap-2 text-body-sm text-ink-800">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-500 shrink-0" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      )

    case 'table':
      return (
        <div className="rounded-xl hairline bg-white overflow-hidden">
          <div className="text-caption uppercase tracking-wider font-bold text-ink-500 px-3 pt-3">{block.label}</div>
          <table className="w-full text-body-sm mt-2">
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i} className={cn(i % 2 ? 'bg-surface-muted' : '', 'border-t hairline-b')}>
                  <td className="py-2 px-3 text-ink-500 w-1/2">{r.k}</td>
                  <td className={cn('py-2 px-3 font-semibold', r.accent ? 'text-brand-600' : 'text-ink-900')}>{r.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'email':
      return (
        <div className="rounded-2xl hairline bg-white overflow-hidden shadow-card">
          <div className="px-4 py-2.5 bg-brand-50 hairline-b flex items-center gap-2">
            <Icon name="mark_email_unread" size={16} className="text-brand-600" />
            <span className="text-caption text-brand-600 font-bold uppercase tracking-wider">Email draft</span>
          </div>
          <div className="px-4 py-3 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-caption text-ink-400 w-16">To</span>
              <span className="text-body-sm text-ink-900 font-medium truncate">{block.to}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-caption text-ink-400 w-16">Subject</span>
              <span className="text-body-sm text-ink-900 font-semibold">{block.subject}</span>
            </div>
            <div className="pt-2 hairline-t mt-2">
              <textarea
                defaultValue={block.body}
                className="w-full min-h-[180px] text-body-sm text-ink-800 focus:outline-none resize-none whitespace-pre-wrap"
              />
            </div>
          </div>
        </div>
      )

    case 'scenario':
      return (
        <div className="rounded-2xl p-4 bg-gradient-to-br from-brand-50 to-white ring-1 ring-brand-200">
          <div className="text-caption uppercase tracking-wider font-bold text-brand-600">Role-play scenario</div>
          <div className="mt-2">
            <div className="text-body-sm text-ink-500">Persona</div>
            <div className="text-body font-semibold text-ink-900">{block.persona}</div>
          </div>
          <div className="mt-2.5">
            <div className="text-body-sm text-ink-500">Your goal</div>
            <div className="text-body font-medium text-ink-800">{block.goal}</div>
          </div>
          <div className="mt-2.5 p-3 rounded-xl bg-white hairline">
            <div className="text-caption text-ink-400">Their opener</div>
            <div className="text-body text-ink-900 italic mt-1">{block.opener}</div>
          </div>
        </div>
      )
  }
}

export function EverstageAssistant({
  open,
  onClose,
  initialActionId,
  context,
  actionIds
}: {
  open: boolean
  onClose: () => void
  initialActionId: string | null
  context: AssistantContext
  /** Optional whitelist of action ids (e.g. rep vs manager scope). Defaults to all. */
  actionIds?: string[]
}) {
  const [actionId, setActionId] = useState<string | null>(initialActionId)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [stopRequested, setStopRequested] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setActionId(initialActionId) }, [initialActionId])

  // Stream the chat when action changes
  useEffect(() => {
    if (!actionId) { setMessages([]); return }
    const action = assistantLibrary[actionId]
    if (!action) return
    setStopRequested(false)
    setMessages([{ role: 'user', content: action.userPrompt }])

    let i = 0
    const interval = setInterval(() => {
      if (stopRequested) { clearInterval(interval); return }
      setMessages(prev => {
        const next = [...prev]
        const last = next[next.length - 1]
        if (last && last.role === 'assistant' && last.streaming) next.pop()
        const accumulated = action.assistantStream.slice(0, i + 1).join('\n\n')
        const isFinal = i + 1 >= action.assistantStream.length
        next.push({
          role: 'assistant',
          content: accumulated,
          streaming: !isFinal,
          chips: isFinal ? action.chips : undefined,
          sourceActionId: action.id
        })
        return next
      })
      i++
      if (i >= action.assistantStream.length) clearInterval(interval)
    }, 550)
    return () => clearInterval(interval)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actionId])

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const action = actionId ? assistantLibrary[actionId] : null
  const visibleActions = useMemo(() => {
    const pool = actionIds ? actionIds.map(id => assistantLibrary[id]).filter(Boolean) : Object.values(assistantLibrary)
    return pool
  }, [actionIds])
  const otherActions = visibleActions.filter(a => a.id !== actionId)

  function sendFollowUp(text?: string) {
    const t = (text ?? input).trim()
    if (!t) return
    setInput('')
    setMessages(prev => [
      ...prev,
      { role: 'user', content: t },
      { role: 'assistant', content: 'Working on that now…', streaming: true }
    ])
    setTimeout(() => {
      setMessages(prev => {
        const next = [...prev]
        next.pop()
        next.push({
          role: 'assistant',
          content: `Here's a first pass on "${t}". Want me to refine, shorten, or export it?`,
          chips: ['Refine', 'Shorten', 'Export to doc']
        })
        return next
      })
    }, 1200)
  }

  function copyText(text: string) { try { navigator.clipboard.writeText(text) } catch { /* noop */ } }
  function regenerate(msgIdx: number) {
    const msg = messages[msgIdx]
    if (msg.role !== 'assistant' || !msg.sourceActionId) return
    setActionId(null)
    setTimeout(() => setActionId(msg.sourceActionId || null), 10)
  }

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={cn(
          'fixed inset-0 bg-ink-900/40 backdrop-blur-sm z-40 transition-opacity',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
      />

      {/* Full-screen modal */}
      <div
        className={cn(
          'fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 transition-opacity',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
      >
        <div className={cn(
          'w-full h-full md:max-w-[1200px] md:h-[88vh] bg-white md:rounded-3xl shadow-modal flex flex-col overflow-hidden transition-transform',
          open ? 'translate-y-0' : 'translate-y-4'
        )}>
          {/* Top bar */}
          <div className="h-14 px-5 flex items-center justify-between hairline-b bg-white">
            <div className="flex items-center gap-2 min-w-0">
              <h3 className="text-body font-bold text-ink-900 truncate">{context.title}</h3>
              {context.subtitle && <span className="text-caption text-ink-400 truncate">· {context.subtitle}</span>}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActionId(null)}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-brand-50 text-brand-600 hover:bg-brand-100 text-body-sm font-semibold"
              >
                <Icon name="close" size={14} /> Ask Everstage
              </button>
              <IconButton name="close" size="sm" onClick={onClose} />
            </div>
          </div>

          {/* Two-panel body */}
          <div className="flex-1 flex min-h-0">
            {/* LEFT — Builder */}
            <section className="flex-1 min-w-0 bg-surface-muted border-r hairline overflow-y-auto scroll-thin">
              <div className="p-6 max-w-[720px] mx-auto">
                {/* Context tile */}
                <div className="rounded-2xl p-4 bg-gradient-to-r from-brand-500 to-cyan-400 text-white shadow-pop mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white/15 ring-1 ring-white/25 flex items-center justify-center">
                      <Icon name="auto_awesome" size={20} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-caption uppercase tracking-wider font-bold text-white/80">Context</div>
                      <div className="font-bold text-white truncate">{context.title}</div>
                      {context.subtitle && <div className="text-caption text-white/80">{context.subtitle}</div>}
                    </div>
                    {context.ownerName && (
                      <div className="flex items-center gap-2 bg-white/10 rounded-full pl-1 pr-2.5 py-1 ring-1 ring-white/20">
                        <Avatar name={context.ownerName} size={22} />
                        <span className="text-caption text-white/90 font-semibold">{context.ownerName}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action title */}
                {action ? (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="h-8 w-8 rounded-xl bg-brand-50 flex items-center justify-center ring-1 ring-brand-100">
                        <Icon name={action.icon} size={18} className="text-brand-600" />
                      </span>
                      <div>
                        <div className="text-h3 text-ink-900">{action.artifactTitle || action.label}</div>
                        {action.artifactSubtitle && <div className="text-caption text-ink-500">{action.artifactSubtitle}</div>}
                      </div>
                      <Badge tone="brand" className="ml-auto"><Icon name="bolt" size={10} /> Draft</Badge>
                    </div>

                    {/* Blocks */}
                    <div className="space-y-3">
                      {(action.builder || []).map((b, i) => <Block key={i} block={b} />)}
                    </div>

                    {/* Bottom action row */}
                    <div className="sticky bottom-0 -mx-6 px-6 pt-4 pb-5 mt-6 bg-gradient-to-t from-surface-muted via-surface-muted to-surface-muted/0">
                      <div className="flex items-center gap-2 flex-wrap">
                        {action.primaryAction && (
                          <Button icon={action.primaryAction.icon} variant="primary">{action.primaryAction.label}</Button>
                        )}
                        <Button variant="outline" icon="content_copy" onClick={() => {
                          const blob = JSON.stringify(action.builder, null, 2)
                          copyText(blob)
                        }}>Copy</Button>
                        <Button variant="outline" icon="ios_share">Export</Button>
                        <Button variant="ghost" icon="refresh" onClick={() => regenerate(messages.length - 1)}>Regenerate</Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <EmptyBuilder actions={visibleActions} onPick={(id) => setActionId(id)} />
                )}
              </div>
            </section>

            {/* RIGHT — Chat */}
            <aside className="w-[420px] shrink-0 flex flex-col bg-white">
              {/* Chat header */}
              <div className="h-12 px-4 flex items-center justify-between hairline-b">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center">
                    <Icon name="auto_awesome" size={14} className="text-white" />
                  </div>
                  <span className="text-body-sm font-bold text-ink-900">Everstage Assistant</span>
                </div>
                <span className="text-caption text-ink-400">Today</span>
              </div>

              {/* Messages */}
              <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-thin px-4 py-4 space-y-3">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center text-ink-400 py-10">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center mb-3 shadow-card">
                      <Icon name="auto_awesome" size={24} className="text-white" />
                    </div>
                    <div className="text-body font-semibold text-ink-700">Ask about {context.title}</div>
                    <div className="text-body-sm text-ink-400 max-w-[260px] mt-1">
                      Pick an action on the left, or type your own question below.
                    </div>
                  </div>
                )}

                {messages.map((m, i) => (
                  <div key={i} className={cn('flex gap-2', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                    {m.role === 'assistant' && (
                      <div className="h-6 w-6 rounded-md bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon name="auto_awesome" size={12} className="text-white" />
                      </div>
                    )}
                    <div className={cn(
                      'group max-w-[88%] rounded-2xl px-3 py-2 text-body-sm whitespace-pre-wrap',
                      m.role === 'user'
                        ? 'bg-ink-900 text-white rounded-br-sm'
                        : 'bg-surface-muted text-ink-800 rounded-bl-sm'
                    )}>
                      {m.role === 'assistant' && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-caption font-bold text-brand-600">Everstage</span>
                          <span className="text-caption text-ink-400">12:48 PM</span>
                          {m.streaming && (
                            <span className="ml-auto inline-flex items-center gap-1 text-caption text-ink-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-ink-300 animate-pulse" />
                              <span className="h-1.5 w-1.5 rounded-full bg-ink-300 animate-pulse" style={{ animationDelay: '120ms' }} />
                              <span className="h-1.5 w-1.5 rounded-full bg-ink-300 animate-pulse" style={{ animationDelay: '240ms' }} />
                            </span>
                          )}
                        </div>
                      )}
                      <FormattedBody text={m.content} />
                      {m.role === 'assistant' && !m.streaming && (
                        <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => copyText(m.content)} className="inline-flex items-center gap-1 h-6 px-1.5 rounded-md text-caption text-ink-500 hover:text-ink-900 hover:bg-ink-100" title="Copy"><Icon name="content_copy" size={12} /></button>
                          {m.sourceActionId && (
                            <button onClick={() => regenerate(i)} className="inline-flex items-center gap-1 h-6 px-1.5 rounded-md text-caption text-ink-500 hover:text-ink-900 hover:bg-ink-100" title="Regenerate"><Icon name="refresh" size={12} /></button>
                          )}
                        </div>
                      )}
                      {m.role === 'assistant' && m.chips && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {m.chips.map(c => (
                            <button key={c} onClick={() => sendFollowUp(c)} className="inline-flex items-center gap-1 h-6 px-2 rounded-full text-caption font-semibold bg-brand-50 text-brand-600 hover:bg-brand-100 ring-1 ring-brand-100">
                              {c}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Other actions strip */}
              {otherActions.length > 0 && (
                <div className="px-3 py-2 hairline-t bg-white">
                  <div className="text-caption text-ink-400 uppercase tracking-wider font-semibold mb-1.5 px-1">Try another</div>
                  <div className="flex gap-1.5 overflow-x-auto pb-1 scroll-thin">
                    {otherActions.map(a => (
                      <button key={a.id} onClick={() => setActionId(a.id)} className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full hairline bg-white text-ink-700 text-caption font-medium hover:bg-surface-subtle whitespace-nowrap">
                        <Icon name={a.icon} size={12} className="text-brand-500" />
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="p-3 hairline-t">
                <div className="relative flex items-center">
                  <button className="absolute left-2 h-8 w-8 rounded-full text-ink-400 hover:bg-surface-muted flex items-center justify-center" aria-label="Attach">
                    <Icon name="attach_file" size={16} />
                  </button>
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendFollowUp()}
                    placeholder="Message Everstage…"
                    className="w-full h-10 pl-11 pr-11 rounded-full bg-surface-muted text-body-sm placeholder:text-ink-400 focus:ring-4 focus:ring-brand-100 focus:bg-white hairline"
                  />
                  <button
                    onClick={() => sendFollowUp()}
                    className="absolute right-1 h-8 w-8 rounded-full bg-gradient-to-br from-brand-500 to-cyan-400 text-white flex items-center justify-center hover:opacity-90 disabled:opacity-40"
                    disabled={!input.trim()}
                    aria-label="Send"
                  >
                    <Icon name="arrow_upward" size={16} />
                  </button>
                </div>
                <div className="text-caption text-ink-400 text-center mt-1.5">AI-generated content may be incorrect</div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- Empty state ---------- */
function EmptyBuilder({ actions, onPick }: { actions: AssistantAction[]; onPick: (id: string) => void }) {
  return (
    <div className="py-4">
      <div className="text-h3 text-ink-900">What do you want to build?</div>
      <div className="text-body-sm text-ink-500 mt-1 mb-5">Pick a starting point. Everstage pre-loads this deal's context.</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {actions.map(a => (
          <button
            key={a.id}
            onClick={() => onPick(a.id)}
            className="flex items-start gap-3 p-4 rounded-2xl bg-white hairline hover:ring-2 hover:ring-brand-200 hover:bg-brand-50/30 transition text-left"
          >
            <span className="h-9 w-9 rounded-xl bg-brand-50 flex items-center justify-center ring-1 ring-brand-100 shrink-0">
              <Icon name={a.icon} size={18} className="text-brand-600" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-ink-900">{a.label}</div>
              <div className="text-caption text-ink-500 mt-0.5 truncate">{a.artifactSubtitle || a.userPrompt}</div>
            </div>
            <Icon name="arrow_forward" size={16} className="text-ink-400 mt-2" />
          </button>
        ))}
      </div>
    </div>
  )
}

function FormattedBody({ text }: { text: string }) {
  const parts = text.split('\n\n')
  return (
    <>
      {parts.map((para, i) => {
        const lines = para.split('\n')
        return (
          <div key={i} className={i > 0 ? 'mt-2' : ''}>
            {lines.map((ln, j) => {
              const boldMatch = ln.match(/^\*\*(.+?):\*\*\s*(.*)$/) || ln.match(/^\*\*(.+?)\*\*\s*(.*)$/)
              if (boldMatch) {
                return (
                  <div key={j} className={j > 0 ? 'mt-1' : ''}>
                    <span className="font-bold">{boldMatch[1]}{ln.includes(':*') ? ':' : ''}</span>
                    {boldMatch[2] && <span> {boldMatch[2]}</span>}
                  </div>
                )
              }
              if (ln.startsWith('• ') || ln.startsWith('- ')) return <div key={j} className="pl-1">{ln}</div>
              return <div key={j} className={j > 0 ? 'mt-0.5' : ''}>{ln}</div>
            })}
          </div>
        )
      })}
    </>
  )
}
