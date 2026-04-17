// Manager-view mock data: forecast, gantt-ready deals, coaching signals.

export type DealHealth = 'healthy' | 'at-risk' | 'critical' | 'closing'
export type InsightKind = 'risk' | 'action' | 'positive'
export type Stage = 'Discovery' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won'

export const STAGES: Stage[] = ['Discovery', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won']

export type ManagerDeal = {
  id: string
  name: string
  account: string
  owner: string
  ownerShort: string
  value: number          // USD
  valueLabel: string     // pre-formatted (e.g. $189K)
  health: DealHealth
  riskScore?: number
  currentStage: Stage
  closeDate: string      // ISO
  aiInsight?: string     // short summary
  aiReason?: string      // for table
  daysInStage: number
  lastActivity: string   // human readable
  tags: Array<'Risk' | 'Action Needed' | 'Closing Soon' | 'Healthy'>
  // stage timeline: day offsets relative to deal start (in days) for each stage entered
  timeline: Array<{ stage: Stage; startDay: number; endDay: number }>
  totalDays: number
  // for detail page
  stakeholders?: Array<{ name: string; role: string; sentiment: 'positive' | 'neutral' | 'negative' }>
  insights?: Array<{ kind: InsightKind; source: 'call' | 'email' | 'crm'; confidence: 'high' | 'medium' | 'low'; title: string; detail: string }>
}

// Summit Healthcare — Employee Experience Platform (detail-quality)
export const dealEEP: ManagerDeal = {
  id: 'MGR-EEP-001',
  name: 'Employee Experience Platform',
  account: 'Summit Healthcare',
  owner: 'Marcus Johnson',
  ownerShort: 'MJ',
  value: 189000,
  valueLabel: '$189K',
  health: 'at-risk',
  riskScore: 88,
  currentStage: 'Negotiation',
  closeDate: '2026-05-20',
  aiInsight: 'Budget frozen due to Q1 miss. CHRO indicated deal pushed to H2 unless we restructure pricing.',
  aiReason: 'Budget freeze signal; CHRO mentioned H2 slip',
  daysInStage: 30,
  lastActivity: '9 days ago',
  tags: ['Risk', 'Action Needed'],
  timeline: [
    { stage: 'Discovery',   startDay: 0,  endDay: 14 },
    { stage: 'Qualified',   startDay: 14, endDay: 30 },
    { stage: 'Proposal',    startDay: 30, endDay: 52 },
    { stage: 'Negotiation', startDay: 52, endDay: 82 }
  ],
  totalDays: 90,
  stakeholders: [
    { name: 'Catherine Ross',  role: 'CHRO',        sentiment: 'negative' },
    { name: 'Paul Henderson',  role: 'HR Director', sentiment: 'positive' }
  ],
  insights: [
    { kind: 'risk',   source: 'call',  confidence: 'high', title: 'Budget frozen due to Q1 revenue miss',     detail: 'Summit Healthcare missed Q1 targets. All discretionary spending over $100K requires CEO approval.' },
    { kind: 'risk',   source: 'email', confidence: 'high', title: 'Deal may slip to H2',                        detail: 'Catherine explicitly mentioned H2 as the fallback timeline unless pricing is restructured.' },
    { kind: 'action', source: 'crm',   confidence: 'high', title: 'No CEO-level value justification prepared', detail: 'If the deal needs CEO approval, a tailored executive brief linking to retention metrics is critical.' }
  ]
}

// Meridian Technologies — Enterprise Platform License
export const dealEPL: ManagerDeal = {
  id: 'MGR-EPL-002',
  name: 'Enterprise Platform License',
  account: 'Meridian Technologies',
  owner: 'Priya Nair',
  ownerShort: 'PN',
  value: 285000,
  valueLabel: '$285K',
  health: 'at-risk',
  riskScore: 82,
  currentStage: 'Proposal',
  closeDate: '2026-04-02',
  aiInsight: 'Champion went silent after pricing was shared — no response in 8 days. Competitor Salesforce mentioned in last call.',
  aiReason: 'Champion silent 8 days; competitor mentioned',
  daysInStage: 22,
  lastActivity: '8 days ago',
  tags: ['Risk', 'Action Needed'],
  timeline: [
    { stage: 'Discovery', startDay: 0,  endDay: 12 },
    { stage: 'Qualified', startDay: 12, endDay: 25 },
    { stage: 'Proposal',  startDay: 25, endDay: 72 }
  ],
  totalDays: 80,
  stakeholders: [
    { name: 'David Chen',    role: 'VP Engineering', sentiment: 'neutral' },
    { name: 'Sarah Martinez', role: 'Procurement',    sentiment: 'neutral' }
  ],
  insights: [
    { kind: 'risk',   source: 'email', confidence: 'high',   title: 'Champion went silent 8 days',         detail: 'No response from David since pricing deck delivered. Open-rate shows deck viewed 4 times.' },
    { kind: 'risk',   source: 'call',  confidence: 'medium', title: 'Salesforce mentioned in last call',   detail: 'Procurement referenced Salesforce quote in the Mar-29 discussion — active competitive evaluation.' },
    { kind: 'action', source: 'crm',   confidence: 'high',   title: 'Schedule a CTO-led technical call',   detail: 'Revive momentum with a technical deep-dive focused on engineering concerns raised in the demo.' }
  ]
}

// Ironclad Financial — Compliance Automation
export const dealCA: ManagerDeal = {
  id: 'MGR-CA-003',
  name: 'Compliance Automation',
  account: 'Ironclad Financial',
  owner: 'Rohan Das',
  ownerShort: 'RD',
  value: 195000,
  valueLabel: '$195K',
  health: 'at-risk',
  riskScore: 79,
  currentStage: 'Negotiation',
  closeDate: '2026-04-11',
  aiInsight: 'Legal team raised data residency concerns. Compliance officer requesting SOC2 Type II audit that we haven\'t completed.',
  aiReason: 'SOC2 Type II gap; legal blocker',
  daysInStage: 18,
  lastActivity: '5 days ago',
  tags: ['Risk', 'Action Needed'],
  timeline: [
    { stage: 'Discovery',   startDay: 0,  endDay: 10 },
    { stage: 'Qualified',   startDay: 10, endDay: 22 },
    { stage: 'Proposal',    startDay: 22, endDay: 42 },
    { stage: 'Negotiation', startDay: 42, endDay: 60 }
  ],
  totalDays: 75,
  stakeholders: [
    { name: 'Helena Park',  role: 'Compliance Officer', sentiment: 'negative' },
    { name: 'James Wu',     role: 'CISO',               sentiment: 'neutral' }
  ],
  insights: [
    { kind: 'risk',   source: 'email', confidence: 'high', title: 'SOC2 Type II audit gap',     detail: 'Compliance has flagged SOC2 Type II as a hard requirement. Current posture is Type I only.' },
    { kind: 'action', source: 'crm',   confidence: 'high', title: 'Prepare data residency brief', detail: 'EU-origin customer data must stay in EU. Pair AE with Solutions Architect on the next call.' }
  ]
}

// NovaTech Solutions — AI Workflow Automation
export const dealAIW: ManagerDeal = {
  id: 'MGR-AIW-004',
  name: 'AI Workflow Automation',
  account: 'NovaTech Solutions',
  owner: 'Sara Kim',
  ownerShort: 'SK',
  value: 120000,
  valueLabel: '$120K',
  health: 'critical',
  riskScore: 74,
  currentStage: 'Negotiation',
  closeDate: '2026-04-29',
  aiInsight: 'Procurement pushing for 30% discount. Budget holder expressing \'nice to have\' framing — urgency is fading.',
  aiReason: 'Competitor CaptivateIQ entered; champion dark 21 days',
  daysInStage: 34,
  lastActivity: '21 days ago',
  tags: ['Risk', 'Action Needed'],
  timeline: [
    { stage: 'Discovery',   startDay: 0,  endDay: 8 },
    { stage: 'Qualified',   startDay: 8,  endDay: 20 },
    { stage: 'Proposal',    startDay: 20, endDay: 45 },
    { stage: 'Negotiation', startDay: 45, endDay: 79 }
  ],
  totalDays: 85,
  stakeholders: [
    { name: 'Raj Khurana', role: 'Ops Director',   sentiment: 'neutral' },
    { name: 'Anika Shah',  role: 'CFO Designate',  sentiment: 'negative' }
  ],
  insights: [
    { kind: 'risk',   source: 'call',  confidence: 'high',   title: 'Competitor CaptivateIQ entered',  detail: 'Procurement is running a side-by-side eval. Our champion has gone quiet for 21 days.' },
    { kind: 'risk',   source: 'email', confidence: 'medium', title: 'Framing shifted to "nice to have"', detail: 'Budget holder downgraded framing from "must-solve" to "nice to have" — urgency is eroding.' },
    { kind: 'action', source: 'crm',   confidence: 'high',   title: 'Re-anchor ROI with CFO Designate', detail: 'Send tailored ROI model quantifying payback inside 9 months against current-state cost.' }
  ]
}

// Healthy / closing-soon fillers
export const dealPH: ManagerDeal = {
  id: 'MGR-PH-005',
  name: 'Pinnacle Health Expansion',
  account: 'Pinnacle Health',
  owner: 'Lena Aravind',
  ownerShort: 'LA',
  value: 245000,
  valueLabel: '$245K',
  health: 'closing',
  riskScore: 18,
  currentStage: 'Negotiation',
  closeDate: '2026-04-19',
  aiInsight: 'Minor legal redlines — push for same-day turnaround to close by Friday.',
  aiReason: 'On track; minor redlines',
  daysInStage: 6,
  lastActivity: '1 day ago',
  tags: ['Closing Soon'],
  timeline: [
    { stage: 'Discovery',   startDay: 0,  endDay: 6 },
    { stage: 'Qualified',   startDay: 6,  endDay: 14 },
    { stage: 'Proposal',    startDay: 14, endDay: 30 },
    { stage: 'Negotiation', startDay: 30, endDay: 36 }
  ],
  totalDays: 42
}

export const dealSP: ManagerDeal = {
  id: 'MGR-SP-006',
  name: 'Strata Pharma Renewal',
  account: 'Strata Pharma',
  owner: 'Arjun Mehta',
  ownerShort: 'AM',
  value: 95000,
  valueLabel: '$95K',
  health: 'healthy',
  currentStage: 'Proposal',
  closeDate: '2026-05-02',
  aiInsight: 'Clean renewal — decision-maker engaged, procurement aligned.',
  aiReason: 'On track',
  daysInStage: 9,
  lastActivity: '2 days ago',
  tags: ['Healthy'],
  timeline: [
    { stage: 'Discovery', startDay: 0,  endDay: 8 },
    { stage: 'Qualified', startDay: 8,  endDay: 18 },
    { stage: 'Proposal',  startDay: 18, endDay: 27 }
  ],
  totalDays: 50
}

export const dealVX: ManagerDeal = {
  id: 'MGR-VX-007',
  name: 'Vertex Manufacturing Suite',
  account: 'Vertex Manufacturing',
  owner: 'Arjun Mehta',
  ownerShort: 'AM',
  value: 38000,
  valueLabel: '$38K',
  health: 'at-risk',
  riskScore: 55,
  currentStage: 'Discovery',
  closeDate: '2026-06-14',
  aiInsight: 'Single-threaded; only one contact, no exec sponsor yet.',
  aiReason: 'Single-threaded; no exec sponsor',
  daysInStage: 20,
  lastActivity: '9 days ago',
  tags: ['Action Needed'],
  timeline: [
    { stage: 'Discovery', startDay: 0, endDay: 20 }
  ],
  totalDays: 60
}

export const dealMH: ManagerDeal = {
  id: 'MGR-MH-008',
  name: 'Meridian Health Upsell',
  account: 'Meridian Health Systems',
  owner: 'Priya Nair',
  ownerShort: 'PN',
  value: 84000,
  valueLabel: '$84K',
  health: 'at-risk',
  riskScore: 42,
  currentStage: 'Discovery',
  closeDate: '2026-05-28',
  aiInsight: 'No meeting in 14 days; rep stage still Discovery but call signals Proposal-ready.',
  aiReason: 'AI disagrees — call signals Proposal-ready',
  daysInStage: 14,
  lastActivity: '14 days ago',
  tags: ['Risk', 'Action Needed'],
  timeline: [
    { stage: 'Discovery', startDay: 0, endDay: 14 }
  ],
  totalDays: 60
}

export const managerDeals: ManagerDeal[] = [
  dealEEP, dealEPL, dealCA, dealAIW, dealPH, dealSP, dealVX, dealMH
]

// Forecast — keep rupee values per attachment (Q2 2026)
export const forecast = {
  quarter: 'Q2 2026',
  quarterTarget: '₹1.7M',
  aiAdjusted: '₹1.2M',
  repSubmitted: '₹1.3M',
  deltaLabel: '₹168K below rep forecast (13%)',
  atRiskCommissionPct: 18,
  alertTitle: 'Why is AI forecast lower?',
  alertBody: 'AI expects 12% lower close rate on late-stage deals due to low recent activity and competitor signals in 3 deals',
  pipelineByStage: [
    { stage: 'Discovery',   healthy: 2, atRisk: 1, critical: 1, deals: 4, value: '₹378K' },
    { stage: 'Proposal',    healthy: 3, atRisk: 2, critical: 1, deals: 6, value: '₹612K' },
    { stage: 'Negotiation', healthy: 1, atRisk: 1, critical: 1, deals: 3, value: '₹485K' },
    { stage: 'Closed Won',  healthy: 5, atRisk: 0, critical: 0, deals: 5, value: '₹421K' }
  ]
}

export const worryDeals = [
  {
    name: 'NovaTech Solutions', owner: 'Sara', ownerShort: 'SK',
    stage: 'Negotiation', repStage: null, amount: '₹120K',
    health: 'Critical' as const, score: 21,
    reason: 'Competitor CaptivateIQ entered; champion dark 21 days',
    last: '21 days ago', id: 'MGR-AIW-004'
  },
  {
    name: 'Meridian Health Systems', owner: 'Priya', ownerShort: 'PN',
    stage: 'Discovery', repStage: 'Discovery', amount: '₹84K',
    health: 'At Risk' as const, score: 42,
    reason: 'No meeting in 14 days; rep stage still Discovery but call signals Proposal-ready',
    last: '14 days ago', id: 'MGR-MH-008', aiDisagrees: true
  },
  {
    name: 'Vertex Manufacturing', owner: 'Arjun', ownerShort: 'AM',
    stage: 'Discovery', repStage: null, amount: '₹38K',
    health: 'At Risk' as const, score: 55,
    reason: 'Single-threaded; only one contact, no exec sponsor',
    last: '9 days ago', id: 'MGR-VX-007'
  }
]

export const coachingSignals = [
  { name: 'Sara Kim',    initials: 'SK', note: 'Under-logging competitor intel — 2 deals affected',      level: 'HIGH'   as const },
  { name: 'Arjun Mehta', initials: 'AM', note: 'Single-threaded pipeline — 3 of 4 deals have 1 contact', level: 'MEDIUM' as const },
  { name: 'Rohan Das',   initials: 'RD', note: 'Close dates historically slip 3+ weeks vs initial estimate', level: 'LOW' as const }
]

/* ---------- AI Coaching data (per deal) ---------- */
export type CoachingReport = {
  dealId: string
  callSummary: string
  objections: string[]
  didWell: string[]
  missed: string[]
  talkingPoints: string[]
  questions: string[]
  recoveryStrategy: string
}

export const coachingByDeal: Record<string, CoachingReport> = {
  'MGR-EEP-001': {
    dealId: 'MGR-EEP-001',
    callSummary: 'Budget freeze is the primary blocker. The need is real but funding is constrained. Need creative deal structuring.',
    objections: [
      'Budget frozen',
      'Requires CEO approval',
      'Competing with cost-cutting initiatives'
    ],
    didWell: [
      'Quick response to budget freeze news',
      'Proactive pricing restructure'
    ],
    missed: [
      "Didn't prepare for budget scenario early enough",
      'No CEO-facing materials',
      "Didn't tie solution to retention cost savings"
    ],
    talkingPoints: [
      'Frame as cost reduction: show turnover cost savings',
      'Propose Q2 start with H2 payment terms',
      'Create CEO one-pager linking to retention KPIs'
    ],
    questions: [
      'What retention metrics would resonate with the CEO?',
      'Would a deferred payment structure work?',
      'Can Paul help quantify current turnover costs?'
    ],
    recoveryStrategy: "Reframe from 'new spend' to 'cost avoidance.' Build a CEO one-pager showing ROI through reduced turnover. Propose creative deal structure: start in Q2, pay in H2."
  },
  'MGR-EPL-002': {
    dealId: 'MGR-EPL-002',
    callSummary: 'Champion went silent after pricing shared. Competitor Salesforce mentioned in last call. Momentum stalled.',
    objections: [
      'Silent champion — no response in 8 days',
      'Active competitive evaluation against Salesforce',
      'Procurement holding on pricing'
    ],
    didWell: [
      'Strong initial technical demo',
      'Good engineering alignment in discovery'
    ],
    missed: [
      "Didn't lock a mutual action plan after pricing",
      'No follow-up technical win theme',
      'Never got into procurement early'
    ],
    talkingPoints: [
      'Revive momentum with a CTO-led technical deep-dive',
      'Share differentiators vs. Salesforce on extensibility',
      'Offer a phased ramp to reduce perceived risk'
    ],
    questions: [
      'What changed after the pricing conversation?',
      'Who else is evaluating alongside David?',
      'What would make this a no-brainer decision?'
    ],
    recoveryStrategy: 'Break the silence with a short, value-rich CTO video message. Follow with a joint technical success plan that maps our differentiators to their top 3 engineering concerns. Lock a mutual action plan before quoting again.'
  },
  'MGR-CA-003': {
    dealId: 'MGR-CA-003',
    callSummary: 'Legal flagged SOC2 Type II gap and EU data residency as hard blockers. Economic buyer still bought-in.',
    objections: [
      'SOC2 Type II audit not completed',
      'EU-origin data residency concerns',
      'Legal redline expected'
    ],
    didWell: [
      'Surfaced legal concerns early',
      'Built rapport with CISO'
    ],
    missed: [
      'No Solutions Architect brought in',
      'Missed opportunity to show compliance roadmap',
      "Didn't proactively offer EU region option"
    ],
    talkingPoints: [
      'Commit to SOC2 Type II completion timeline',
      'Propose EU data region for Ironclad tenancy',
      'Bring SA to next Compliance call'
    ],
    questions: [
      'Is SOC2 Type II a hard gate or preferred?',
      'Which EU country would satisfy residency?',
      'Who else on Legal needs to bless this?'
    ],
    recoveryStrategy: 'Send a 1-pager containing: SOC2 Type II roadmap (audit starts this quarter), EU region commitment, and a DPA redline proposal. Bring our SA to the next call and aim for conditional legal approval within 2 weeks.'
  },
  'MGR-AIW-004': {
    dealId: 'MGR-AIW-004',
    callSummary: 'Champion dark 21 days. Procurement pushing 30% discount; framing drifted to "nice to have." Urgency eroding.',
    objections: [
      'Competitor CaptivateIQ entered',
      '30% discount pressure from procurement',
      '"Nice to have" framing from budget holder'
    ],
    didWell: [
      'Good discovery on workflow pain',
      'Built relationship with Ops Director'
    ],
    missed: [
      "Didn't multi-thread to CFO early",
      'No written ROI model shared',
      "Didn't re-anchor urgency after CFO designate change"
    ],
    talkingPoints: [
      'Send tailored 9-month payback ROI model',
      'Request intro to CFO Designate via Ops Director',
      'Re-anchor on cost-of-inaction with concrete numbers'
    ],
    questions: [
      'What changed internally in the last 21 days?',
      'Who owns the "nice to have" narrative?',
      'What would it take for this to become a must-solve?'
    ],
    recoveryStrategy: 'Re-open the deal with value, not discount. Send ROI model, request CFO meeting, and position a limited pilot (not full discount) as the bridge. Create urgency by tying timing to their FY planning cycle.'
  }
}

/* ---------- Smart quick-actions surfaced as Everstage Assistant prompts ---------- */
export type BuilderBlock =
  | { kind: 'stat';     label: string; value: string; tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger' }
  | { kind: 'kv';       label: string; value: string }
  | { kind: 'text';     label: string; body: string; editable?: boolean }
  | { kind: 'bullets';  label: string; items: string[] }
  | { kind: 'email';    to: string; subject: string; body: string }
  | { kind: 'table';    label: string; rows: Array<{ k: string; v: string; accent?: boolean }> }
  | { kind: 'scenario'; persona: string; goal: string; opener: string }

export type AssistantAction = {
  id: string
  label: string
  icon: string
  category?: 'deal' | 'email' | 'coaching' | 'analysis' | 'rep'
  // Pre-seeded user turn + assistant response (right-side chat)
  userPrompt: string
  assistantStream: string[]
  chips?: string[]
  // Left-side builder artifact
  artifactTitle?: string
  artifactSubtitle?: string
  builder?: BuilderBlock[]
  // Primary CTA exposed at the bottom of the builder
  primaryAction?: { label: string; icon: string }
}

export const assistantLibrary: Record<string, AssistantAction> = {
  'ceo-one-pager': {
    id: 'ceo-one-pager',
    label: 'Draft CEO one-pager',
    icon: 'description',
    category: 'deal',
    userPrompt: 'Draft a CEO one-pager for Summit Healthcare linking our solution to retention cost savings.',
    assistantStream: [
      "Here's a CEO-ready one-pager framing Employee Experience Platform as cost avoidance, not new spend:",
      "**Headline:** Retain your top 12% — save $3.4M in annualized turnover cost.\n\n**Situation:** Summit Healthcare spends ~$28K per replaced nurse (Gallup). With 312 regrettable exits last year, that is $8.7M in lost productivity and backfill costs.",
      "**Solution (Employee Experience Platform):**\n• Predictive attrition signals 90 days ahead of resignation\n• Automated manager nudges to intervene early\n• ROI tracked in the same dashboard Finance uses",
      "**Deal structure (creative):**\n• Contract signed Q2, invoicing begins H2\n• 3-year ramp aligned with turnover-savings curve\n• Success fee tied to retention lift\n\nWant me to generate the PDF or email this to Catherine directly?"
    ],
    chips: ['Generate PDF version', 'Email to Catherine', 'Add a finance appendix'],
    artifactTitle: 'CEO One-Pager',
    artifactSubtitle: 'Ready to export · Edit any block below',
    builder: [
      { kind: 'text', label: 'Headline', body: 'Retain your top 12% — save $3.4M in annualized turnover cost.', editable: true },
      { kind: 'text', label: 'Situation', body: 'Summit Healthcare spends ~$28K per replaced nurse. With 312 regrettable exits last year, that\'s $8.7M in lost productivity and backfill costs.', editable: true },
      { kind: 'bullets', label: 'Solution', items: [
        'Predictive attrition signals 90 days ahead of resignation',
        'Automated manager nudges to intervene early',
        'ROI tracked in the same dashboard Finance uses'
      ]},
      { kind: 'bullets', label: 'Deal structure', items: [
        'Contract signed Q2, invoicing begins H2',
        '3-year ramp aligned with turnover-savings curve',
        'Success fee tied to retention lift'
      ]},
      { kind: 'stat', label: 'Projected 3-year savings', value: '$7.8M', tone: 'success' }
    ],
    primaryAction: { label: 'Export as PDF', icon: 'picture_as_pdf' }
  },
  'deferred-payment': {
    id: 'deferred-payment',
    label: 'Build deferred payment proposal',
    icon: 'payments',
    category: 'deal',
    userPrompt: 'Create a deferred payment proposal — Q2 start, H2 payment terms.',
    assistantStream: [
      'Deferred payment structure drafted. This aligns with Summit Healthcare\'s Q1 miss without eroding our TCV:',
      '**Term:** 36 months\n**Start:** May 1, 2026\n**First invoice:** Oct 1, 2026 (H2 2026)\n**Payment terms:** Net-60, quarterly billing',
      '**Rationale for Catherine:**\n• Zero budget impact in H1\n• Value capture starts immediately in Q2\n• Finance counts as a H2 expense, aligned with the Q1 miss recovery narrative',
      'Shall I send this to Finance for pricing approval, or draft the email to Catherine first?'
    ],
    chips: ['Send to Finance', 'Draft email to Catherine', 'Model ROI scenarios'],
    artifactTitle: 'Deferred Payment Term Sheet',
    artifactSubtitle: 'Q2 sign · H2 invoice · aligned to Summit\'s budget cycle',
    builder: [
      { kind: 'table', label: 'Term sheet', rows: [
        { k: 'Contract term',  v: '36 months', accent: true },
        { k: 'Start date',     v: 'May 1, 2026' },
        { k: 'First invoice',  v: 'Oct 1, 2026 (H2)', accent: true },
        { k: 'Payment terms',  v: 'Net-60, quarterly' },
        { k: 'Total contract', v: '$567,000' }
      ]},
      { kind: 'bullets', label: 'Rationale for Catherine', items: [
        'Zero budget impact in H1',
        'Value capture starts immediately in Q2',
        'Counts as H2 expense — aligns with Q1 miss recovery narrative'
      ]},
      { kind: 'stat', label: 'TCV protected vs. discount scenario', value: '+$142K', tone: 'success' }
    ],
    primaryAction: { label: 'Send to Finance', icon: 'send' }
  },
  'email-catherine': {
    id: 'email-catherine',
    label: 'Draft follow-up to Catherine',
    icon: 'mark_email_unread',
    category: 'email',
    userPrompt: 'Draft a follow-up email to Catherine Ross, CHRO at Summit Healthcare.',
    assistantStream: [
      "Drafted. Tone is warm but business-forward, keeps CEO-justification front and center:",
      "**Subject:** A path forward on Employee Experience — with zero H1 budget impact\n\nHi Catherine,\n\nThanks for the honest conversation about the Q1 position — I appreciate the context.",
      'Rather than push the Employee Experience Platform into H2, I\'d like to propose a structure that meets your constraint without delaying value:\n\n• Sign in Q2, first invoice in H2 (no H1 budget impact)\n• We\'ll prepare a CEO-ready one-pager linking this to retention cost avoidance\n• Your team begins onboarding immediately',
      "If this lands, I can have the restructured terms and the CEO brief on your desk by Friday.\n\nBest,\nMarcus\n\n— Ready to send, or want edits?"
    ],
    chips: ['Send now', 'Make it shorter', 'Add retention numbers'],
    artifactTitle: 'Email draft',
    artifactSubtitle: 'Ready to send · edit before dispatch',
    builder: [
      { kind: 'email',
        to: 'Catherine Ross <catherine@summithealth.com>',
        subject: 'A path forward on Employee Experience — zero H1 budget impact',
        body: "Hi Catherine,\n\nThanks for the honest conversation about the Q1 position — I appreciate the context.\n\nRather than push the Employee Experience Platform into H2, I'd like to propose a structure that meets your constraint without delaying value:\n\n• Sign in Q2, first invoice in H2 (no H1 budget impact)\n• We'll prepare a CEO-ready one-pager linking this to retention cost avoidance\n• Your team begins onboarding immediately\n\nIf this lands, I can have the restructured terms and the CEO brief on your desk by Friday.\n\nBest,\nMarcus"
      }
    ],
    primaryAction: { label: 'Send email', icon: 'send' }
  },
  'roleplay-cfo': {
    id: 'roleplay-cfo',
    label: 'Role-play CFO objection',
    icon: 'forum',
    category: 'coaching',
    userPrompt: 'Role-play the CFO pushing back on this deal. Play devil\'s advocate.',
    assistantStream: [
      "I'll play the CFO. Go at it — I'll push back like Anika would.",
      '**CFO (Anika):** "Marcus, I appreciate the creative structuring, but we\'re in a budget freeze. Why is this more important than the 6 other initiatives also asking for H2 dollars?"',
      '**Your turn:** answer the prioritization question. I\'ll respond as Anika with the next real objection she is likely to raise.'
    ],
    chips: ['Give me a strong opener', 'What will she say next?', 'Switch to procurement role'],
    artifactTitle: 'Role-play session',
    artifactSubtitle: 'Live objection practice — Everstage plays the CFO',
    builder: [
      { kind: 'scenario',
        persona: 'Anika Shah · CFO Designate, Summit Healthcare',
        goal: 'Defend prioritization against 5 other H2 budget asks',
        opener: '"Why is Employee Experience Platform more important than the other 6 initiatives also asking for H2 dollars?"'
      },
      { kind: 'bullets', label: 'Anika\'s likely objections', items: [
        'Payback horizon vs. shorter-ROI alternatives',
        'Attribution — how do you prove retention was from EEP?',
        'Opportunity cost vs. a headcount freeze'
      ]},
      { kind: 'kv', label: 'Coaching focus', value: 'Prioritization + attribution' }
    ],
    primaryAction: { label: 'Start role-play', icon: 'play_arrow' }
  },
  'retention-roi': {
    id: 'retention-roi',
    label: 'Generate retention ROI model',
    icon: 'calculate',
    category: 'analysis',
    userPrompt: 'Build a retention ROI model for Summit Healthcare.',
    assistantStream: [
      'Building ROI model using Summit Healthcare public benchmarks and industry averages…',
      '**Inputs:**\n• Employees: 4,800\n• Voluntary attrition: 16% (industry avg for healthcare)\n• Replacement cost per exit: $28K\n• Target lift from EEP: 12% reduction in regrettable exits',
      '**Outputs:**\n• Annual turnover cost today: $21.5M\n• Projected reduction: $2.6M / year\n• 3-year cumulative savings: $7.8M\n• EEP 3-year TCV: $567K → **13.7× ROI**',
      'Want me to export this to Google Sheets or embed it into the CEO one-pager?'
    ],
    chips: ['Export to Sheets', 'Add to CEO one-pager', 'Run pessimistic scenario'],
    artifactTitle: 'Retention ROI Model',
    artifactSubtitle: 'Summit Healthcare · 3-year horizon',
    builder: [
      { kind: 'table', label: 'Inputs', rows: [
        { k: 'Employees',               v: '4,800' },
        { k: 'Voluntary attrition',     v: '16%' },
        { k: 'Replacement cost / exit', v: '$28,000' },
        { k: 'Target EEP lift',         v: '12% reduction', accent: true }
      ]},
      { kind: 'table', label: 'Outputs', rows: [
        { k: 'Annual turnover cost',       v: '$21.5M' },
        { k: 'Projected annual reduction', v: '$2.6M',  accent: true },
        { k: '3-year cumulative savings',  v: '$7.8M',  accent: true },
        { k: 'EEP 3-year TCV',             v: '$567K' }
      ]},
      { kind: 'stat', label: 'ROI multiple', value: '13.7×', tone: 'success' }
    ],
    primaryAction: { label: 'Export to Sheets', icon: 'table_chart' }
  },
  'prep-call': {
    id: 'prep-call',
    label: 'Prep me for next call',
    icon: 'call',
    category: 'coaching',
    userPrompt: 'Prep me for my next call with Catherine and Paul.',
    assistantStream: [
      "Call prep brief for your next Summit Healthcare touchpoint:",
      '**Goal:** Secure verbal buy-in on restructured Q2-start / H2-pay deal. Confirm CEO brief audience.',
      '**Open with:** "Catherine, I heard the Q1 context. Instead of pushing to H2, I want to propose a structure that solves your timing problem *and* keeps your retention numbers on track."',
      '**Listen for:** signals that the CEO brief will go to Catherine\'s boss vs. the full exec team. Different framing for each.\n\n**Land the ask:** Agreement to review the CEO one-pager by Friday.',
      'Want me to send this as a Calendar pre-read?'
    ],
    chips: ['Send as calendar pre-read', 'Generate objection cheat-sheet', 'What if Catherine pushes back?'],
    artifactTitle: 'Call Prep Brief',
    artifactSubtitle: 'Ready to attach to your calendar invite',
    builder: [
      { kind: 'kv', label: 'Goal', value: 'Verbal buy-in on Q2-start / H2-pay restructure' },
      { kind: 'text', label: 'Suggested opener',
        body: '"Catherine, I heard the Q1 context. Instead of pushing to H2, I want to propose a structure that solves your timing problem and keeps your retention numbers on track."',
        editable: true },
      { kind: 'bullets', label: 'Listen for', items: [
        'Whether CEO brief will go to Catherine\'s boss vs. full exec team',
        'Hesitation around attribution ("can we prove EEP did it?")',
        'Signals on who else must sign'
      ]},
      { kind: 'kv', label: 'Land the ask', value: 'Agreement to review the CEO one-pager by Friday' }
    ],
    primaryAction: { label: 'Send as calendar pre-read', icon: 'event' }
  },

  /* ---------- Rep-persona actions (accessible from rep dashboard / deals) ---------- */
  'rep-followup': {
    id: 'rep-followup',
    label: 'Draft follow-up for current deal',
    icon: 'mark_email_unread',
    category: 'rep',
    userPrompt: 'Draft a follow-up email for my active opportunity.',
    assistantStream: [
      "Here's a warm, low-pressure follow-up you can send today:",
      "**Subject:** Quick recap + two small next steps\n\nHi {Contact},\n\nThanks for the time yesterday. I pulled together a quick recap and the two next steps we aligned on.",
      "• {Next step 1}\n• {Next step 2}\n\nAnything you'd add or reframe before I circulate this with your team?\n\nBest,\nJames",
      "Want me to pull in the real contact name and action items from your last logged call?"
    ],
    chips: ['Pull live call data', 'Make it shorter', 'Switch to casual tone'],
    artifactTitle: 'Follow-up email draft',
    artifactSubtitle: 'Warm tone · recap + 2 next steps',
    builder: [
      { kind: 'email',
        to: '{Primary contact on deal}',
        subject: 'Quick recap + two small next steps',
        body: "Hi {Contact},\n\nThanks for the time yesterday. I pulled together a quick recap and the two next steps we aligned on.\n\n• {Next step 1}\n• {Next step 2}\n\nAnything you'd add or reframe before I circulate this with your team?\n\nBest,\nJames"
      }
    ],
    primaryAction: { label: 'Send email', icon: 'send' }
  },

  'rep-focus': {
    id: 'rep-focus',
    label: 'What should I focus on today?',
    icon: 'bolt',
    category: 'rep',
    userPrompt: 'What should I focus on today?',
    assistantStream: [
      "Here's your highest-leverage day based on deal risk and stage pressure:",
      "**Priority 1 — NovaTech Solutions ($120K · At Risk):** Raj Kim has gone dark 21 days. Call him before noon or the deal slips.",
      "**Priority 2 — Meridian Health ($84K · Discovery):** Your stage says Discovery but call signals point to Proposal-ready. Push to Proposal today.",
      "**Priority 3 — Strata Pharma ($95K · Renewal):** Clean renewal, low-effort win. Send the renewal doc and move on.",
      "Want me to draft the outreach for all three in one pass?"
    ],
    chips: ['Draft all three', 'Skip to NovaTech', 'Re-rank by close date'],
    artifactTitle: 'Today\'s focus',
    artifactSubtitle: 'Ranked by revenue-at-risk × time-sensitivity',
    builder: [
      { kind: 'stat', label: 'At-risk pipeline if untouched today', value: '$120K', tone: 'danger' },
      { kind: 'table', label: 'Top 3 priorities', rows: [
        { k: '1. NovaTech Solutions',   v: 'Call Raj — 21 days dark',     accent: true },
        { k: '2. Meridian Health',      v: 'Push to Proposal stage' },
        { k: '3. Strata Pharma',        v: 'Send renewal doc — easy win' }
      ]},
      { kind: 'bullets', label: 'Skip today', items: [
        'Vertex Manufacturing — no new signals since Monday',
        'Acme Corp — proposal already under internal review'
      ]}
    ],
    primaryAction: { label: 'Draft all 3 outreaches', icon: 'edit_note' }
  },

  'rep-prep-call': {
    id: 'rep-prep-call',
    label: 'Prep me for my next call',
    icon: 'call',
    category: 'rep',
    userPrompt: 'Prep me for my next scheduled call.',
    assistantStream: [
      "Your next call: **3:00 PM today — NovaTech Solutions, Raj Kim**.",
      "**Context:** Champion went dark 21 days ago. CaptivateIQ entered the deal last week. This is a re-engagement call.",
      "**Goal:** Regain momentum and lock a mutual next step within 7 days.",
      "**Open with:** 'Raj, I noticed things went quiet — totally understand. I wanted to share one piece of new context that might change the conversation.'",
      "**Bring:** the updated ROI model, and the 1-page differentiator vs. CaptivateIQ I prepared last quarter.\n\nWant me to attach both to your calendar invite?"
    ],
    chips: ['Attach to invite', 'Generate opener variants', 'Brief me on Raj\'s last 3 calls'],
    artifactTitle: 'Call prep · NovaTech Solutions',
    artifactSubtitle: 'Today · 3:00 PM · Raj Kim',
    builder: [
      { kind: 'kv', label: 'Call goal', value: 'Regain momentum + lock a mutual next step inside 7 days' },
      { kind: 'text', label: 'Suggested opener',
        body: "Raj, I noticed things went quiet — totally understand. I wanted to share one piece of new context that might change the conversation.",
        editable: true },
      { kind: 'bullets', label: 'Bring to the call', items: [
        'Updated ROI model',
        '1-page differentiator vs. CaptivateIQ',
        'Case study: similar RevOps team (Strata Pharma)'
      ]},
      { kind: 'bullets', label: 'Listen for', items: [
        'Internal champion changes',
        'Budget cycle signals',
        'Anything about CaptivateIQ progress'
      ]}
    ],
    primaryAction: { label: 'Attach to calendar invite', icon: 'event' }
  },

  'rep-log-update': {
    id: 'rep-log-update',
    label: 'Log CRM update from my last call',
    icon: 'edit_note',
    category: 'rep',
    userPrompt: 'Log an update from my last call to the CRM.',
    assistantStream: [
      "I listened to your last call with Kyle Jenner on the Enterprise Opportunity. Here's what I'd log:",
      "**Stage change:** Qualified → Proposal Prepared (confidence 92%).\n**Next step:** Send revised quote by Thu.\n**Sentiment shift:** positive — Kyle explicitly said 'we're ready to move.'",
      "**New contact to add:** Gladys (Director of Ops, CC'd on last email).\n**Risk flags:** none.",
      "Review and confirm?"
    ],
    chips: ['Apply all', 'Review field-by-field', 'Undo last CRM update'],
    artifactTitle: 'Pending CRM updates',
    artifactSubtitle: '4 suggestions from your last call · review before apply',
    builder: [
      { kind: 'table', label: 'Proposed changes', rows: [
        { k: 'Stage',        v: 'Qualified → Proposal Prepared', accent: true },
        { k: 'Next step',    v: 'Send revised quote by Thu' },
        { k: 'Sentiment',    v: 'Positive (↑)',                  accent: true },
        { k: 'Add contact',  v: 'Gladys — Director of Ops' }
      ]},
      { kind: 'stat', label: 'Confidence', value: '92%', tone: 'success' }
    ],
    primaryAction: { label: 'Apply all updates', icon: 'done_all' }
  }
}

