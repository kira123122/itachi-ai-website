export interface PricingTier {
  id: 'starter' | 'pro' | 'ultimate';
  productId: string;
  name: string;
  badge: string;
  audience: string;
  priceInr: string;
  amountPaise: number;
  billingCycle: string;
  isHighlighted?: boolean;
  summary: string;
  licenseMechanics: string[];
  includedCapabilities: string[];
  limitsSummary: string[];
  ctaLabel: string;
}

export interface ComparisonRow {
  category: string;
  label: string;
  starter: string;
  pro: string;
  ultimate: string;
  trial: string;
}

export const PRICING_CONFIG = {
  isPricingConfigured: true,
  licensingArchitectureSummary: [
    '1-Key-1-Device binding backed by hardware ECDSA P-256 device identity',
    '30-day paid term (or 7-day trial) starts on first successful activation — never while unactivated',
    '48-hour offline grace period with Ed25519-signed leases and clock rollback protection',
    'Bring-Your-Own-AI-Key (Gemini, OpenAI, Anthropic, OpenRouter, Groq) or local NVIDIA GPU models — separate from ITACHI subscription pricing',
    'New-Key-Only renewal preserves your local memory, Recall index, routines, and DPAPI-encrypted credentials',
    'No hidden fees, no automatic paid conversion on free trial, and no data deletion on downgrade',
  ],
  trial: {
    id: 'trial' as const,
    name: '7-Day Free Trial',
    badge: 'Pro Access · ₹0',
    durationDays: 7,
    summary: 'Full Pro feature access with reduced limits for 7 days. No payment method required and no automatic paid conversion.',
    limits: [
      '1 activated device (one trial per eligible device)',
      '5 saved routines · 5 saved workspaces',
      '10 saved voice macros · 5 active projects',
      'Limited Research (5/day) · Safe Guardian mode',
    ],
  },
  tiers: [
    {
      id: 'starter',
      productId: 'ITACHI-AI-STARTER-30D',
      name: 'STARTER',
      badge: 'Everyday Assistant',
      audience: 'Everyday Windows AI assistant for voice, vision, files, and daily control',
      priceInr: '₹499',
      amountPaise: 49900,
      billingCycle: '30 days from first activation',
      summary:
        'Core voice AI (EN/HI/Hinglish), Floating 3D Eye & Cockpit HUD, screen capture & OCR, Gemini Vision, mouse/keyboard control, media, file organizer, and basic local memory.',
      licenseMechanics: [
        '1 activated Windows PC · 48h offline grace',
        'Ed25519-signed lease & automatic security updates',
        'Emergency Stop & Guardian safety always active',
      ],
      includedCapabilities: [
        'Natural voice, wake-word, barge-in & Cockpit HUD',
        'Screen capture, OCR, Gemini Vision & Click-Anywhere',
        'Mouse/keyboard, window snapping, YouTube & Spotify',
        'File manager, Downloads organizer & PDF/doc reading',
        'Basic Recall, Basic Research & Safe-only System Guardian',
      ],
      limitsSummary: [
        '5 saved routines · 5 saved workspaces',
        '10 voice macros · 5 active projects',
        '30 days searchable local history',
      ],
      ctaLabel: 'Choose Starter — ₹499',
    },
    {
      id: 'pro',
      productId: 'ITACHI-AI-PRO-30D',
      name: 'PRO',
      badge: 'Best Value',
      audience: 'Personal intelligence, Google integrations, and self-learning workflows',
      priceInr: '₹699',
      amountPaise: 69900,
      billingCycle: '30 days from first activation',
      isHighlighted: true,
      summary:
        'Everything in Starter plus Full ITACHI Recall, ITACHI Sentinel, Research Mode, Personal Life Manager, Google & Creator connectors, and Personal Brain skill learning.',
      licenseMechanics: [
        '1 activated Windows PC · 48h offline grace',
        'Safe autonomy for System Guardian',
        'Full backward compatibility with existing ₹500 keys',
      ],
      includedCapabilities: [
        'Everything in Starter, plus:',
        'Full ITACHI Recall, ITACHI Sentinel & Research Mode',
        'Personal Life Manager (My Day, Deals & Briefings)',
        'Gmail, Calendar, Drive, Sheets, YouTube & GitHub',
        'Personal Brain, Skill Discovery, Macros & Chat Import',
      ],
      limitsSummary: [
        '25 saved routines · 20 saved workspaces',
        '50 voice macros · 25 active projects',
        '180 days searchable local history · Extended Research',
      ],
      ctaLabel: 'Choose Pro — ₹699',
    },
    {
      id: 'ultimate',
      productId: 'ITACHI-AI-ULTIMATE-30D',
      name: 'ULTIMATE',
      badge: 'Full Autonomy',
      audience: 'Power users & creators needing full multi-step autonomy, MCP, and Phone Companion',
      priceInr: '₹1,399',
      amountPaise: 139900,
      billingCycle: '30 days from first activation',
      summary:
        'Everything in Pro plus full autonomous multi-step workflows, advanced vision/browser/developer automation, Encrypted Phone Companion, Full MCP, and highest limits.',
      licenseMechanics: [
        '1 activated Windows PC · 48h offline grace',
        'Advanced autonomy within Guardian safety protections',
        'Priority feature access and updates',
      ],
      includedCapabilities: [
        'Everything in Pro, plus:',
        'Autonomous multi-step computer, browser & dev workflows',
        'Advanced Sentinel monitoring & Advanced System Guardian',
        'Encrypted Cloudflare Phone Companion & Full MCP server',
        'Advanced workflow chaining & memory organization',
      ],
      limitsSummary: [
        '100 saved routines · 50 saved workspaces',
        '100 voice macros · 100 active projects',
        '365 days searchable local history · Highest Research',
      ],
      ctaLabel: 'Choose Ultimate — ₹1,399',
    },
  ] satisfies PricingTier[],
  comparisonRows: [
    { category: 'Pricing', label: 'Price (INR)', starter: '₹499', pro: '₹699', ultimate: '₹1,399', trial: '₹0 (Free)' },
    { category: 'Pricing', label: 'Validity (from activation)', starter: '30 days', pro: '30 days', ultimate: '30 days', trial: '7 days' },
    { category: 'Pricing', label: 'Activated Devices', starter: '1 PC', pro: '1 PC', ultimate: '1 PC', trial: '1 PC' },
    { category: 'Core AI', label: 'Voice (EN/HI/Hinglish), HUD & Vision OCR', starter: 'Included', pro: 'Included', ultimate: 'Included', trial: 'Included' },
    { category: 'Intelligence', label: 'ITACHI Recall (Local Search)', starter: 'Basic', pro: 'Full Local', ultimate: 'Full Local', trial: 'Full Local' },
    { category: 'Intelligence', label: 'ITACHI Sentinel & Personal Life Manager', starter: '—', pro: 'Included', ultimate: 'Advanced', trial: 'Included' },
    { category: 'Intelligence', label: 'Research Mode Allowance', starter: 'Basic (5/day)', pro: 'Extended (25/day)', ultimate: 'Highest (100/day)', trial: 'Limited (5/day)' },
    { category: 'Intelligence', label: 'System Guardian Mode', starter: 'Safe-only', pro: 'Safe autonomy', ultimate: 'Advanced autonomy', trial: 'Safe-only' },
    { category: 'Connectors', label: 'Gmail, Calendar, Drive, Sheets, YouTube, GitHub', starter: '—', pro: 'Included', ultimate: 'Included', trial: 'Included' },
    { category: 'Learning', label: 'Personal Brain, Skill Discovery & Chat Import', starter: '—', pro: 'Included', ultimate: 'Full', trial: 'Included' },
    { category: 'Autonomy', label: 'Multi-Step Autonomous Workflows & Chaining', starter: '—', pro: '—', ultimate: 'Included', trial: '—' },
    { category: 'Connectors', label: 'Encrypted Phone Companion & Full MCP Server', starter: '—', pro: '—', ultimate: 'Included', trial: '—' },
    { category: 'Limits', label: 'Saved Routines', starter: '5', pro: '25', ultimate: '100', trial: '5' },
    { category: 'Limits', label: 'Saved Workspaces', starter: '5', pro: '20', ultimate: '50', trial: '5' },
    { category: 'Limits', label: 'Saved Voice Macros', starter: '10', pro: '50', ultimate: '100', trial: '10' },
    { category: 'Limits', label: 'Active Projects', starter: '5', pro: '25', ultimate: '100', trial: '5' },
    { category: 'Limits', label: 'Searchable Local History', starter: '30 days', pro: '180 days', ultimate: '365 days', trial: '30 days' },
  ] satisfies ComparisonRow[],
} as const;
