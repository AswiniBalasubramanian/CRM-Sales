import { Button, Badge, Card, IconButton, Avatar } from '../components/ui'
import { Icon } from '../components/Icon'
import { contacts } from '../data/mock'

export default function Contacts() {
  return (
    <div className="p-8 max-w-[1280px] mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-h2 text-ink-900">Contacts</h1>
          <p className="text-body-sm text-ink-500 mt-1">Your network at every account — enriched and kept fresh by Everstage.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon="upload">Import</Button>
          <Button icon="add">New contact</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {contacts.map(c => (
          <Card key={c.id} className="hover:shadow-pop transition">
            <div className="flex items-start gap-4">
              <Avatar name={c.name} size={48} />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-ink-900 truncate">{c.name}</div>
                <div className="text-body-sm text-ink-500 truncate">{c.role}</div>
                <div className="text-caption text-ink-400 mt-1 truncate">{c.account}</div>
              </div>
              <IconButton name="more_horiz" />
            </div>
            <div className="mt-4 flex items-center justify-between text-body-sm">
              <div className="text-ink-600 inline-flex items-center gap-1"><Icon name="call" size={14} /> {c.phone}</div>
              <Badge tone="brand">2 open deals</Badge>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Button size="sm" variant="soft" icon="call">Call</Button>
              <Button size="sm" variant="outline" icon="mail">Email</Button>
              <Button size="sm" variant="ghost" icon="auto_awesome">AI brief</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
