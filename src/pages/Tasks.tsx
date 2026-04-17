import { useState } from 'react'
import { Button, Badge, Card, Chip } from '../components/ui'
import { Icon } from '../components/Icon'
import { tasks as mockTasks } from '../data/mock'
import { cn } from '../lib/cn'

export default function Tasks() {
  const [filter, setFilter] = useState<'All' | 'AI' | 'Today' | 'Overdue'>('All')
  const [tasks, setTasks] = useState(mockTasks)

  const toggle = (id: string) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-h2 text-ink-900">Your Follow-ups</h1>
          <p className="text-body-sm text-ink-500 mt-1">
            <span className="font-semibold text-ink-800">23 tasks</span> auto-created from your calls and emails this week.
            Everstage saves you ~2.5 hrs/day of admin.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon="event">Today's agenda</Button>
          <Button icon="add">New task</Button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-5">
        {(['All', 'AI', 'Today', 'Overdue'] as const).map(f => (
          <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>{f}</Chip>
        ))}
      </div>

      <Card>
        <div className="space-y-2">
          {tasks.map(t => (
            <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-subtle transition">
              <input type="checkbox" checked={!!t.done} onChange={() => toggle(t.id)} className="h-5 w-5 accent-brand-500" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={cn('text-body-sm font-medium', t.done ? 'text-ink-400 line-through' : 'text-ink-900')}>{t.title}</span>
                  {t.aiGenerated && <Badge tone="brand"><Icon name="auto_awesome" size={12} /> AI</Badge>}
                </div>
                <div className="text-caption text-ink-400 mt-0.5">{t.relatedTo} · Due {t.dueRelative}</div>
              </div>
              <Badge tone={t.priority === 'High' ? 'danger' : t.priority === 'Medium' ? 'warning' : 'neutral'}>{t.priority}</Badge>
              <Button size="sm" variant="ghost" iconRight="arrow_forward">Open deal</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
