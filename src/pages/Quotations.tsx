import { useState } from 'react'
import { Button, Badge, IconButton, Card, Avatar } from '../components/ui'
import { Icon } from '../components/Icon'
import { quotations } from '../data/mock'
import { cn } from '../lib/cn'

const tabs = ['All (06)', 'Pending (01)', 'Draft (19)', 'Active (09)']

export default function Quotations() {
  const [tab, setTab] = useState(0)
  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      <div className="flex items-start justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Avatar name="James Carter" size={40} />
          <div>
            <div className="text-body-sm text-ink-400">Opportunities / Quote</div>
            <div className="flex items-center gap-2">
              <h1 className="text-h2 text-ink-900">Quotations ({quotations.length.toString().padStart(2, '0')})</h1>
              <Icon name="expand_more" className="text-ink-400" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <IconButton name="search" variant="outline" />
          <IconButton name="filter_list" variant="outline" />
          <IconButton name="view_column" variant="outline" />
          <IconButton name="tune" variant="outline" />
          <Button variant="primary" icon="add">Quote</Button>
        </div>
      </div>

      <div className="flex items-center gap-1 mb-4">
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setTab(i)}
            className={cn(
              'h-9 px-4 rounded-full text-body-sm font-semibold transition inline-flex items-center gap-2',
              tab === i ? 'bg-danger-50 text-danger-500 ring-1 ring-danger-500' : 'bg-white hairline text-ink-500 hover:bg-surface-subtle'
            )}>
            {tab === i && <span className="h-1.5 w-1.5 rounded-full bg-danger-500" />}
            {t}
          </button>
        ))}
      </div>

      <Card padded={false} className="overflow-hidden">
        <table className="w-full text-body-sm">
          <thead className="bg-surface-subtle text-caption text-ink-400 uppercase">
            <tr>
              <th className="text-left px-5 py-3">Quote ID</th>
              <th className="text-left px-5 py-3">Quote Name</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-left px-5 py-3">Order Value</th>
              <th className="text-left px-5 py-3">Linked Opportunity</th>
              <th className="text-left px-5 py-3">Currency</th>
              <th className="text-left px-5 py-3">Billing Frequency</th>
              <th className="text-left px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {quotations.map((q, i) => (
              <tr key={i} className="hairline-t hover:bg-surface-muted transition">
                <td className="px-5 py-4 font-semibold text-ink-800">#{q.id}</td>
                <td className="px-5 py-4">
                  <div className="font-semibold text-ink-900">{q.name}</div>
                  {q.name.includes('Change Request') && <Badge tone="info" className="mt-1">Change Request</Badge>}
                </td>
                <td className="px-5 py-4">
                  <Badge tone={q.status === 'Active' ? 'success' : q.status === 'Pending' ? 'warning' : q.status === 'Draft' ? 'neutral' : 'danger'}>
                    {q.status}
                  </Badge>
                </td>
                <td className="px-5 py-4 font-semibold text-ink-900">${q.value.toLocaleString()}.00</td>
                <td className="px-5 py-4">
                  {q.linkedOpportunity === 'No Opportunity' ? (
                    <span className="text-ink-400 inline-flex items-center gap-1"><Icon name="add_circle" size={14} /> {q.linkedOpportunity}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-brand-600"><Icon name="link" size={14} /> {q.linkedOpportunity}</span>
                  )}
                </td>
                <td className="px-5 py-4 text-ink-700">{q.currency}</td>
                <td className="px-5 py-4 text-ink-700">{q.billing}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-1 text-ink-400">
                    <IconButton name="notifications" size="sm" />
                    <IconButton name="content_copy" size="sm" />
                    <IconButton name="delete" size="sm" className="text-danger-500" />
                    <IconButton name="more_horiz" size="sm" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
