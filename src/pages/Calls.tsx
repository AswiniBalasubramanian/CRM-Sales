import { useNavigate } from 'react-router-dom'
import { Button, Badge, Card, IconButton } from '../components/ui'
import { Icon } from '../components/Icon'
import { meetings } from '../data/mock'
import { PhoneCallModal } from './PhoneCallModal'
import { useState } from 'react'

export default function Calls() {
  const nav = useNavigate()
  const [showCall, setShowCall] = useState(false)
  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-h2 text-ink-900">Calls &amp; Meetings</h1>
          <p className="text-body-sm text-ink-500 mt-1">All your calls are auto-transcribed, summarized, and logged — nothing falls through.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon="event">Schedule meeting</Button>
          <Button icon="call" onClick={() => setShowCall(true)}>Make a call</Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Calls this week', value: '14', sub: '+3 vs last week', tone: 'brand' },
          { label: 'Avg call duration', value: '28 min', sub: 'Healthy', tone: 'success' },
          { label: 'Follow-ups auto-created', value: '32', sub: 'Saved ~2.5 hrs', tone: 'warning' }
        ].map(s => (
          <Card key={s.label}>
            <div className="text-body-sm text-ink-400">{s.label}</div>
            <div className="text-h2 font-bold text-ink-900 mt-1">{s.value}</div>
            <div className="text-caption text-brand-600 mt-1">{s.sub}</div>
          </Card>
        ))}
      </div>

      <Card padded={false}>
        <table className="w-full text-body-sm">
          <thead className="bg-surface-subtle text-caption text-ink-400 uppercase">
            <tr>
              <th className="text-left px-5 py-3">Meeting</th>
              <th className="text-left px-5 py-3">Date</th>
              <th className="text-left px-5 py-3">Duration</th>
              <th className="text-left px-5 py-3">Opportunity</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-left px-5 py-3">AI Summary</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {meetings.map(m => (
              <tr key={m.id} className="hairline-t hover:bg-surface-muted cursor-pointer" onClick={() => nav(`/app/calls/${m.id}`)}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="h-9 w-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                      <Icon name={m.type === 'Call' ? 'call' : 'videocam'} />
                    </span>
                    <div>
                      <div className="font-semibold text-ink-900">#{m.id} {m.title}</div>
                      <div className="text-caption text-ink-400">{m.tags.map(t => `#${t}`).join(' ')}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-ink-700">{m.date}<div className="text-caption text-ink-400">{m.time}</div></td>
                <td className="px-5 py-4 text-ink-700">{m.duration}</td>
                <td className="px-5 py-4 text-brand-600">{m.opportunity}</td>
                <td className="px-5 py-4"><Badge tone={m.status === 'Completed' ? 'success' : 'warning'}>{m.status}</Badge></td>
                <td className="px-5 py-4 max-w-sm">
                  <div className="flex items-start gap-2">
                    <Icon name="auto_awesome" size={14} className="text-brand-500 mt-0.5" />
                    <span className="text-body-sm text-ink-600 line-clamp-2">{m.summary?.[0]}</span>
                  </div>
                </td>
                <td className="px-5 py-4"><IconButton name="arrow_forward" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {showCall && <PhoneCallModal onClose={() => setShowCall(false)} />}
    </div>
  )
}
