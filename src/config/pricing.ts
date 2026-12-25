export interface PricingTier {
  id: string;
  name: string;
  badge: string;
  audience: string;
  pricePlaceholder: string;
  billingCyclePlaceholder: string;
  isHighlighted?: boolean;
  summary: string;
  licenseMechanics: string[];
  includedCapabilities: string[];
  ctaLabel: string;
}

/**
 * CENTRALIZED PRICING CONFIGURATION
 * ---------------------------------
 * DO NOT invent prices, discounts, or payment processor URLs here.
 * Keep `isPricingConfigured: false` until the owner sets verified commercial plan pricing
 * and connects the public customer checkout/licensing portal.
 */
export const PRICING_CONFIG = {
  isPricingConfigured: false,
  configurationNotice:
    'Commercial plan pricing and checkout links are intentionally set to owner-configurable placeholders. No prices, discounts, or payment endpoints are fabricated in the frontend.',
  licensingArchitectureSummary: [
    '1-Key-1-Device binding backed by hardware ECDSA P-256 device identity',
    '48-hour offline grace period with signed Ed25519 leases and monotonic clock protection',
    'Bring-Your-Own-AI-Key (Gemini, OpenAI, Anthropic, OpenRouter, Groq) or run local NVIDIA GPU models — zero AI token markup from ITACHI AI',
    'New-Key-Only renewal preserves your local memory, Recall index, and DPAPI-encrypted credentials',
  ],
  tiers: [
    {
      id: 'personal',
      name: 'Personal Desktop',
      badge: '1 PC License',
      audience: 'For individual Windows users, creators, and developers',
      pricePlaceholder: '[CONFIGURABLE: Price TBD]',
      billingCyclePlaceholder: '[CONFIGURABLE: Billing term — e.g. Monthly / Annual / Lifetime]',
      isHighlighted: true,
      summary:
        'Full ITACHI AI v0.9.4 desktop assistant including all 69 core capabilities and the 5-module Personal Intelligence Suite.',
      licenseMechanics: [
        '1 active Windows 10/11 PC binding per license key',
        'Ed25519-signed offline lease (48h offline grace)',
        'Ed25519-signed automated software updates',
      ],
      includedCapabilities: [
        'Natural Voice AI (EN / HI / Hinglish) + Floating 3D Eye',
        '4-Tier Vision & Windows Computer Control',
        'ITACHI Recall, Sentinel, Research Mode, System Guardian & My Day',
        'Google, GitHub, Phone PWA & MCP Connectors',
      ],
      ctaLabel: 'Configure Plan in pricing.ts',
    },
    {
      id: 'creator-pro',
      name: 'Creator & Power Workflow',
      badge: 'Extended Term / Multi-Key Option',
      audience: 'For heavy automation, video pipelines, and multi-device setups',
      pricePlaceholder: '[CONFIGURABLE: Price TBD]',
      billingCyclePlaceholder: '[CONFIGURABLE: Billing term TBD]',
      summary:
        'Designed for creators managing sponsorship pipelines, deep research reports, scheduled routines, and multiple workstations.',
      licenseMechanics: [
        'Configurable seat / device allocation per license policy',
        'Device reset & key replacement support via licensing portal',
        'Data-preserving upgrades across %LOCALAPPDATA%\\Itachi\\',
      ],
      includedCapabilities: [
        'Everything in Personal Desktop',
        'Video production pipeline & sponsorship deal tracking',
        'Personal Brain workflow recording & custom skill validation',
        'Priority support channel (configurable)',
      ],
      ctaLabel: 'Configure Plan in pricing.ts',
    },
    {
      id: 'evaluation',
      name: 'Time-Limited Evaluation / Staging Key',
      badge: 'Controlled Activation',
      audience: 'For verified evaluation windows and pre-release testing',
      pricePlaceholder: '[CONFIGURABLE: Evaluation Policy TBD]',
      billingCyclePlaceholder: 'Time-bound duration (1h / 1d / 1w / custom)',
      summary:
        'Supports fixed UTC calendar expiry intervals enforced server-side and verified via Ed25519 cryptographic leases.',
      licenseMechanics: [
        'Automatic UTC expiration enforcement',
        'Zero exposure of owner licensing endpoints',
        'Seamless transition to commercial key without data loss',
      ],
      includedCapabilities: [
        'Full v0.9.4 feature parity during active window',
        'First-launch License Wizard activation',
        'Local DPAPI credential isolation',
      ],
      ctaLabel: 'Request Access (Configure Support)',
    },
  ] satisfies PricingTier[],
} as const;
