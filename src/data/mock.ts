export type Stage = 'Qualification' | 'Discovery' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost' | 'Review'

export type Opportunity = {
  id: string
  name: string
  account: string
  parentAccount?: string
  value: number
  currency: 'USD' | 'INR'
  service: 'T&M' | 'Monthly Fixed' | 'Fixed Price' | 'Retainer'
  projectName: string
  tags: { label: string; tone: 'brand' | 'cyan' | 'violet' | 'pink' | 'warning' | 'success' }[]
  stage: Stage
  daysToGo: number
  contact: string
  owner: string
  riskLevel?: 'HIGH' | 'MEDIUM' | 'LOW'
  aiInsight?: string
  closeDate?: string
}

export const opportunities: Opportunity[] = [
  {
    id: 'OPP-01-123', name: 'Meridian Health Systems', account: 'Meridian Health', parentAccount: 'Meridian Corp',
    value: 185000, currency: 'USD', service: 'T&M', projectName: 'Project Phoenix',
    tags: [{ label: 'Development', tone: 'violet' }, { label: 'Partial', tone: 'warning' }],
    stage: 'Qualification', daysToGo: 23, contact: 'Aswini Balasubramaniam', owner: 'James Carter',
    riskLevel: 'MEDIUM',
    aiInsight: 'No meeting in 14 days; buyer expressed timing concerns in last email.',
    closeDate: 'May 15'
  },
  {
    id: 'OPP-02-456', name: 'Synergy Dynamics', account: 'Synergy Inc.', parentAccount: 'Synergy Group',
    value: 245000, currency: 'USD', service: 'Monthly Fixed', projectName: 'Project Atlas',
    tags: [{ label: 'Design', tone: 'cyan' }, { label: 'Full', tone: 'success' }],
    stage: 'Discovery', daysToGo: 18, contact: 'Priya Iyer', owner: 'James Carter',
    aiInsight: 'Champion replied in 6m — strong momentum. Schedule technical deep-dive.'
  },
  {
    id: 'OPP-03-789', name: 'NovaTech Solutions', account: 'NovaTech', parentAccount: 'Nova Group',
    value: 320000, currency: 'USD', service: 'Fixed Price', projectName: 'Project Phoenix',
    tags: [{ label: 'Discovery', tone: 'brand' }, { label: 'Full', tone: 'success' }],
    stage: 'Negotiation', daysToGo: 9, contact: 'Raj Mehta', owner: 'James Carter',
    riskLevel: 'HIGH',
    aiInsight: 'Competitor CaptivateIQ entered the deal; champion Raj went dark after pricing call 21 days ago.'
  },
  {
    id: 'OPP-04-012', name: 'Visionary Enterprises', account: 'Visionary Ent.', parentAccount: 'Visionary Corp',
    value: 120000, currency: 'USD', service: 'T&M', projectName: 'Project Horizon',
    tags: [{ label: 'Discovery', tone: 'brand' }, { label: 'Full', tone: 'cyan' }],
    stage: 'Proposal', daysToGo: 15, contact: 'Emma Wilson', owner: 'James Carter'
  },
  {
    id: 'OPP-05-345', name: 'Vertex Manufacturing', account: 'Vertex Mfg.', parentAccount: 'Vertex Global',
    value: 95000, currency: 'USD', service: 'Retainer', projectName: 'Project Orion',
    tags: [{ label: 'Testing', tone: 'violet' }, { label: 'Complete', tone: 'success' }],
    stage: 'Review', daysToGo: 12, contact: 'David Kim', owner: 'James Carter',
    riskLevel: 'MEDIUM',
    aiInsight: 'Single-threaded deal — only RevOps Manager engaged, no executive sponsor identified.'
  },
  {
    id: 'OPP-06-678', name: 'Strata Pharma', account: 'Strata Pharma', parentAccount: 'Strata Holdings',
    value: 95000, currency: 'USD', service: 'Fixed Price', projectName: 'Project Helix',
    tags: [{ label: 'Deployment', tone: 'pink' }, { label: 'Staging', tone: 'cyan' }],
    stage: 'Closed Won', daysToGo: 0, contact: 'Sarah Johnson', owner: 'James Carter'
  },
  {
    id: 'OPP-07-901', name: 'Pinnacle Strategies', account: 'Pinnacle Str.', parentAccount: 'Pinnacle Group',
    value: 75000, currency: 'USD', service: 'Retainer', projectName: 'Project Athena',
    tags: [{ label: 'Deployment', tone: 'pink' }, { label: 'Staging', tone: 'cyan' }],
    stage: 'Closed Lost', daysToGo: 0, contact: 'Emma Watson', owner: 'James Carter'
  }
]

export type Quotation = {
  id: string
  name: string
  status: 'Pending' | 'Draft' | 'Active' | 'Expired'
  value: number
  currency: 'USD' | 'INR'
  linkedOpportunity?: string
  billing: string
}

export const quotations: Quotation[] = [
  { id: 'Q020', name: 'Mobile App Development', status: 'Pending', value: 96250, currency: 'USD', linkedOpportunity: 'Mobile App D...', billing: 'Flat 30 Days' },
  { id: 'Q014', name: 'Mobile App Development – Change Request', status: 'Draft', value: 95500, currency: 'INR', linkedOpportunity: 'No Opportunity', billing: 'Calendar Days' },
  { id: 'Q018', name: 'Business Intelligence Project', status: 'Active', value: 26250, currency: 'USD', linkedOpportunity: 'Operation Fire…', billing: 'Net Work Days' },
  { id: 'Q018', name: 'Business Intelligence Project', status: 'Active', value: 46250, currency: 'USD', linkedOpportunity: 'Mission Falco…', billing: 'Flat 30 Days' },
  { id: 'Q014', name: 'Mobile App Development', status: 'Draft', value: 36250, currency: 'INR', linkedOpportunity: 'Task Eagle – P…', billing: 'Calendar Days' },
  { id: 'Q018', name: 'Business Intelligence Project', status: 'Active', value: 56250, currency: 'USD', linkedOpportunity: 'Initiative Haw…', billing: 'Net Work Days' },
  { id: 'Q014', name: 'Mobile App Development', status: 'Draft', value: 66250, currency: 'INR', linkedOpportunity: 'Venture Owl –…', billing: 'Calendar Days' }
]

export type Contact = {
  id: string
  name: string
  role: string
  phone: string
  avatarColor?: string
  account?: string
  lastInteraction?: string
}

export const contacts: Contact[] = [
  { id: 'c1', name: 'Will DePeri',      role: 'VP Sales',         phone: '+1 (555) 123-4567', account: 'Meridian Health' },
  { id: 'c2', name: 'Sarah Johnson',    role: 'Project Manager',  phone: '+1 (555) 234-5678', account: 'Strata Pharma' },
  { id: 'c3', name: 'Michael Chen',     role: 'Developer',        phone: '+1 (555) 345-6789', account: 'NovaTech' },
  { id: 'c4', name: 'Emily Rodriguez',  role: 'Designer',         phone: '+1 (555) 456-7890', account: 'Synergy Dynamics' },
  { id: 'c5', name: 'Justin Morrison',  role: 'RevOps Manager',   phone: '+1 (555) 987-6543', account: 'Vertex Mfg.' },
  { id: 'c6', name: 'Raj Mehta',        role: 'CTO',              phone: '+1 (555) 321-0987', account: 'NovaTech' },
  { id: 'c7', name: 'Anna Kutch',       role: 'Head of Product',  phone: '+1 (555) 222-1212', account: 'Visionary Ent.' }
]

export type Meeting = {
  id: string
  title: string
  date: string
  time: string
  duration: string
  type: 'Call' | 'Meeting'
  status: 'Completed' | 'Scheduled' | 'In Progress'
  tags: string[]
  participants: { name: string; role: string }[]
  agenda: string[]
  summary?: string[]
  actionItems?: { text: string; owner: string; due: string; done?: boolean }[]
  opportunity?: string
}

export const meetings: Meeting[] = [
  {
    id: '2526',
    title: 'Kickoff Meeting',
    date: 'Nov 15, 2024',
    time: '2:00 PM',
    duration: '45 min',
    type: 'Meeting',
    status: 'Completed',
    tags: ['design', 'ux', 'kickoff'],
    participants: [
      { name: 'Sarah Johnson', role: 'Project Manager' },
      { name: 'Mike Chen',     role: 'Developer' },
      { name: 'Emma Wilson',   role: 'Designer' },
      { name: 'Alex Rodriguez', role: 'Developer' },
      { name: 'Lisa Park',     role: 'QA Engineer' },
      { name: 'David Kim',     role: 'Backend Dev' }
    ],
    agenda: [
      'Sprint progress review and deliverables update',
      'Discuss blockers and technical challenges',
      'User feedback insights and design handoff',
      'Finalize Beta release timeline'
    ],
    summary: [
      'Sprint 14 is 85% complete; two stories rolling to next sprint.',
      'Integration test environment is live — QA begins Monday.',
      'Buyer pushed for beta availability by first week of Dec.',
      'Design team to hand off final screens by EOW.',
      'Pricing tier decision postponed to next steering committee.'
    ],
    actionItems: [
      { text: 'Send updated pricing proposal to Raj', owner: 'James', due: 'Nov 18', done: false },
      { text: 'Share QA test plan with Meridian team', owner: 'Lisa',  due: 'Nov 19', done: true },
      { text: 'Schedule exec sponsor intro with Meridian CTO', owner: 'James', due: 'Nov 20', done: false },
      { text: 'Draft mutual action plan (MAP) for Dec beta launch', owner: 'James', due: 'Nov 22', done: false }
    ],
    opportunity: 'Meridian Health Systems'
  },
  {
    id: '2527',
    title: 'Pricing Call — NovaTech',
    date: 'Nov 16, 2024',
    time: '11:00 AM',
    duration: '32 min',
    type: 'Call',
    status: 'Completed',
    tags: ['pricing', 'negotiation'],
    participants: [
      { name: 'Raj Mehta',      role: 'CTO' },
      { name: 'Anna Kutch',     role: 'Head of Product' },
      { name: 'James Carter',   role: 'AE (you)' }
    ],
    agenda: ['Review pricing for enterprise tier', 'Discuss volume discount', 'Next steps for legal review'],
    summary: [
      'Raj raised pricing concern vs CaptivateIQ — 18% higher on parity features.',
      'Anna committed to loop in procurement by end of week.',
      'Discussed 3-year term with annual step-up; cautiously positive.',
      'Risk: No response since the call; competitor shortlist is real.'
    ],
    actionItems: [
      { text: 'Send TCO model comparing 1y vs 3y', owner: 'James', due: 'Nov 17' },
      { text: 'Loop in Solutions Eng for custom rate limit review', owner: 'James', due: 'Nov 18' }
    ],
    opportunity: 'NovaTech Solutions'
  }
]

export type TranscriptLine = { t: string; speaker: string; text: string; highlight?: boolean }

export const transcript: TranscriptLine[] = [
  { t: '00:15', speaker: 'Anna Kutch',   text: "Hi everyone, thanks for joining me today. I wanted to follow up on our previous conversation regarding the enterprise plan features." },
  { t: '00:42', speaker: 'Anna Kutch',   text: "That's a great question. For the enterprise tier, we actually offer custom rate limits tailored to your projected usage. We can scale that up significantly." },
  { t: '01:05', speaker: 'Sarah Jenkins',text: "Okay, that sounds promising. Can you send over some documentation on the specific tiers for that?" },
  { t: '01:28', speaker: 'James Carter', text: "Absolutely — I'll have our solutions engineer put together a custom brief by tomorrow.", highlight: true },
  { t: '02:03', speaker: 'Raj Mehta',    text: "We're also comparing against CaptivateIQ on cost. How flexible can you be on a 3-year commit?" },
  { t: '02:40', speaker: 'James Carter', text: "We can absolutely explore that — let me set up a pricing workshop with our VP of Sales.", highlight: true },
  { t: '03:12', speaker: 'Anna Kutch',   text: "Perfect. One more thing — we need SSO and audit log exports for procurement sign-off." }
]

export type Task = {
  id: string
  title: string
  dueRelative: string
  relatedTo?: string
  priority: 'High' | 'Medium' | 'Low'
  done?: boolean
  aiGenerated?: boolean
}

export const tasks: Task[] = [
  { id: 't1', title: 'Send TCO model comparison to Raj (NovaTech)', dueRelative: 'Today, 5 PM', relatedTo: 'NovaTech Solutions', priority: 'High',   aiGenerated: true },
  { id: 't2', title: 'Schedule multi-thread intro with Meridian CTO', dueRelative: 'Tomorrow',      relatedTo: 'Meridian Health Systems', priority: 'High',   aiGenerated: true },
  { id: 't3', title: 'Review Synergy Dynamics proposal draft',      dueRelative: 'Fri, 3 PM',      relatedTo: 'Synergy Dynamics',       priority: 'Medium', aiGenerated: false },
  { id: 't4', title: 'Update pricing in CRM for Visionary',          dueRelative: 'Fri',             relatedTo: 'Visionary Enterprises',  priority: 'Low',    aiGenerated: true },
  { id: 't5', title: 'Log follow-up from Strata kickoff call',       dueRelative: 'Completed',       relatedTo: 'Strata Pharma',          priority: 'Low',    aiGenerated: true, done: true }
]

export type CrmSuggestion = {
  deal: string
  field: string
  from: string
  to: string
  why: string
  confidence: number
}

export const crmSuggestions: CrmSuggestion[] = [
  { deal: 'Meridian Health Systems', field: 'Stage',      from: 'Discovery',  to: 'Proposal',        why: 'Buyer asked for proposal in last email (Tue, 4:21 PM).', confidence: 92 },
  { deal: 'Meridian Health Systems', field: 'Close Date', from: 'Jun 30',     to: 'May 15',          why: 'Buyer committed to Q2 close on kickoff call.',              confidence: 87 },
  { deal: 'NovaTech Solutions',      field: 'Stage',      from: 'Negotiation',to: 'At Risk / Stalled', why: '21 days of radio silence after pricing objection.',     confidence: 95 },
  { deal: 'Synergy Dynamics',        field: 'Deal Value', from: '$185,000',   to: '$245,000',        why: 'Buyer added 2 seat tiers in last call.',                    confidence: 88 }
]

export type CallSummary = {
  id: string
  account: string
  minutes: number
  insights: number
  createdAt: string
}

export const pendingCallSummaries: CallSummary[] = [
  { id: 'cs1', account: 'Acme Corp',        minutes: 32, insights: 5, createdAt: '12m ago' },
  { id: 'cs2', account: 'Strata Pharma',    minutes: 18, insights: 3, createdAt: '2h ago' }
]
