import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Wordmark, Logo } from '../components/Brand'
import { Button, Input, Badge } from '../components/ui'
import { Icon } from '../components/Icon'
import { useAuth, Role } from '../store/auth'
import { cn } from '../lib/cn'

const demoAccounts: Record<Role, { name: string; email: string; title: string }> = {
  'sales-rep':     { name: 'James Carter', email: 'james@acme.com',  title: 'Senior Account Executive' },
  'sales-manager': { name: 'Vikram Rao',   email: 'vikram@ais.com',  title: 'VP Sales' }
}

export default function Login() {
  const [role, setRole] = useState<Role>('sales-rep')
  const [email, setEmail] = useState(demoAccounts[role].email)
  const [password, setPassword] = useState('••••••••')
  const { login } = useAuth()
  const nav = useNavigate()

  function handleRoleChange(r: Role) {
    setRole(r)
    setEmail(demoAccounts[r].email)
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const acc = demoAccounts[role]
    login({ ...acc, role })
    nav('/app/home')
  }

  return (
    <div className="min-h-screen grid-bg relative overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 inset-x-0 h-16 flex items-center justify-between px-8 z-10">
        <Logo size={36} />
        <a className="text-body-sm text-ink-500 hover:text-ink-800 inline-flex items-center gap-1.5" href="#">
          <Icon name="arrow_back" size={16} /> Back to My Drives
        </a>
      </header>

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-20 w-[480px] h-[480px] rounded-full bg-brand-100/50 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 w-[520px] h-[520px] rounded-full bg-cyan-300/30 blur-3xl" />

      <div className="relative z-10 min-h-screen grid lg:grid-cols-[1fr_640px] gap-0">
        {/* LEFT — Login */}
        <section className="flex items-center justify-center px-6 lg:px-20 py-24">
          <div className="w-full max-w-[440px]">
            <Wordmark className="mb-10" />

            <h1 className="text-h1 text-ink-900 leading-tight">
              Sell smarter,<br />
              <span className="text-gradient-brand">not louder.</span>
            </h1>
            <p className="text-body text-ink-500 mt-3 max-w-sm">
              Focus on selling. Everstage logs every call, writes every follow-up, and keeps your CRM up to date — so you don't have to.
            </p>

            <form onSubmit={submit} className="mt-10 space-y-5 bg-white rounded-3xl shadow-pop p-8 hairline">
              <div>
                <label className="text-body-sm font-semibold text-ink-800">Login as</label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {(['sales-rep', 'sales-manager'] as Role[]).map(r => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => handleRoleChange(r)}
                      className={cn(
                        'h-11 rounded-xl text-body-sm font-semibold transition-all',
                        role === r
                          ? 'bg-brand-50 text-brand-600 ring-2 ring-brand-500'
                          : 'hairline bg-white text-ink-600 hover:bg-surface-subtle'
                      )}
                    >
                      {r === 'sales-rep' ? 'Sales Representative' : 'Sales Manager'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-body-sm font-semibold text-ink-800">Work email</label>
                <Input
                  icon="mail"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1.5"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-body-sm font-semibold text-ink-800">Password</label>
                  <a href="#" className="text-body-sm text-brand-600 hover:underline">Forgot?</a>
                </div>
                <Input
                  icon="lock"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <Button type="submit" size="lg" iconRight="arrow_forward" className="w-full">
                Get started
              </Button>

              <div className="flex items-center gap-3 text-caption text-ink-400">
                <div className="flex-1 h-px bg-ink-100" />
                OR
                <div className="flex-1 h-px bg-ink-100" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="h-11 rounded-xl hairline bg-white text-body-sm font-semibold text-ink-700 hover:bg-surface-subtle inline-flex items-center justify-center gap-2">
                  <Icon name="g_translate" size={18} /> Google SSO
                </button>
                <button type="button" className="h-11 rounded-xl hairline bg-white text-body-sm font-semibold text-ink-700 hover:bg-surface-subtle inline-flex items-center justify-center gap-2">
                  <Icon name="domain" size={18} /> SAML / SSO
                </button>
              </div>
            </form>

            <p className="text-caption text-ink-400 text-center mt-5">
              By continuing, you agree to our Terms &amp; Privacy policy.
            </p>
          </div>
        </section>

        {/* RIGHT — Pitch panel */}
        <aside className="hidden lg:flex relative bg-ink-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-40" style={{
            background: 'radial-gradient(circle at 30% 20%, #0F62FE 0%, transparent 40%), radial-gradient(circle at 80% 80%, #1ABBE2 0%, transparent 40%)'
          }} />
          <div className="relative z-10 p-14 w-full flex flex-col">
            <div>
              <Badge tone="brand" className="bg-white/10 text-cyan-300 uppercase tracking-wider">We hear you</Badge>
              <h2 className="text-h1 mt-4 text-white leading-snug">
                Logging calls, chasing updates, writing follow-ups — it's exhausting.
              </h2>
              <p className="text-body text-white/70 mt-3 max-w-md">
                You know every nuance of every deal. You just don't have time to type it all into a CRM.
                <br /><br />
                <span className="text-white font-semibold">aïs writes it for you.</span>
              </p>
            </div>

            <div className="mt-10 space-y-3">
              {[
                { icon: 'mic', title: 'Every call auto-transcribed', body: 'Join the call. We capture, summarize and extract action items.' },
                { icon: 'edit_note', title: 'Drafts ready before the call ends', body: 'Follow-up email, CRM fields, next step — all drafted for your review.' },
                { icon: 'insights', title: 'Coaching in real-time', body: 'Deal risks surfaced, talking points suggested, commitments tracked.' }
              ].map(f => (
                <div key={f.title} className="flex gap-3 p-3 rounded-2xl bg-white/5 ring-1 ring-white/10">
                  <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center shrink-0">
                    <Icon name={f.icon} size={20} className="text-white" />
                  </span>
                  <div>
                    <div className="font-semibold text-body">{f.title}</div>
                    <div className="text-body-sm text-white/60">{f.body}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: '2.5 hrs', v: 'Saved per rep, daily' },
                  { k: '42%',     v: 'More deals logged' },
                  { k: '< 60s',   v: 'Call → CRM updated' }
                ].map(s => (
                  <div key={s.k} className="bg-white/5 rounded-2xl p-4 ring-1 ring-white/10">
                    <div className="text-h1 text-gradient-brand bg-gradient-to-r from-brand-400 to-cyan-300 bg-clip-text text-transparent font-bold">{s.k}</div>
                    <div className="text-caption text-white/60 mt-1">{s.v}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 mt-6">
                <div className="flex -space-x-2">
                  {['James', 'Lena', 'Rohan', 'Maya'].map(n => (
                    <div key={n} className="h-8 w-8 rounded-full ring-2 ring-ink-900 flex items-center justify-center text-caption font-bold bg-gradient-to-br from-brand-400 to-cyan-400 text-white">{n[0]}</div>
                  ))}
                </div>
                <span className="text-caption text-white/60">1,200+ reps closing faster with aïs</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
