import { useState } from 'react'
import { Icon } from './Icon'
import { EverstageAssistant, AssistantContext } from './EverstageAssistant'
import { useAuth } from '../store/auth'

const REP_ACTIONS = ['rep-focus', 'rep-followup', 'rep-prep-call', 'rep-log-update']
const MANAGER_ACTIONS = ['ceo-one-pager', 'email-catherine', 'roleplay-cfo', 'retention-roi', 'prep-call', 'deferred-payment']

/**
 * Floating Everstage Assistant launcher. Rendered at app-shell level
 * so it's available from every rep/manager page.
 */
export function EverstageLauncher() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [initialAction, setInitialAction] = useState<string | null>(null)

  const isManager = user?.role === 'sales-manager'
  const actionIds = isManager ? MANAGER_ACTIONS : REP_ACTIONS

  const context: AssistantContext = isManager
    ? { title: 'Team context',    subtitle: 'Q2 forecast · 8 active deals', ownerName: user?.name }
    : { title: 'Your pipeline',   subtitle: '6 active deals · 3 need attention', ownerName: user?.name }

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => { setInitialAction(null); setOpen(true) }}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 h-12 pl-3 pr-5 rounded-full bg-gradient-to-br from-brand-500 to-cyan-400 text-white shadow-modal hover:opacity-95 transition group"
        aria-label="Open Everstage Assistant"
      >
        <span className="h-8 w-8 rounded-full bg-white/15 ring-1 ring-white/25 flex items-center justify-center">
          <Icon name="auto_awesome" size={18} className="text-white" />
        </span>
        <span className="text-body-sm font-bold">Ask Everstage</span>
        <span className="hidden md:inline-flex items-center gap-1 text-caption bg-white/10 px-1.5 h-5 rounded-md border border-white/20 font-mono">
          <kbd className="font-sans">⌘</kbd>K
        </span>
      </button>

      <EverstageAssistant
        open={open}
        onClose={() => setOpen(false)}
        initialActionId={initialAction}
        context={context}
        actionIds={actionIds}
      />
    </>
  )
}

/**
 * Imperative helper — a button you can drop anywhere in the app that opens
 * Everstage with a specific pre-loaded action and context.
 */
export function AskEverstageButton({
  actionId,
  context,
  children,
  className
}: {
  actionId: string
  context: AssistantContext
  children?: React.ReactNode
  className?: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={
          className ||
          'inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-caption font-semibold bg-brand-50 text-brand-600 hover:bg-brand-100 transition ring-1 ring-brand-100'
        }
      >
        <Icon name="auto_awesome" size={14} />
        {children ?? 'Ask Everstage'}
      </button>
      <EverstageAssistant
        open={open}
        onClose={() => setOpen(false)}
        initialActionId={actionId}
        context={context}
      />
    </>
  )
}
