export interface NavItem {
  label: string;
  path: string;
  inHeader?: boolean;
}

export interface SupportChannelConfig {
  id: string;
  label: string;
  valuePlaceholder: string;
  configuredUrl: string | null;
  note: string;
}

export const SITE_CONFIG = {
  productName: 'ITACHI AI',
  creator: 'Drex',
  tagline: 'YOUR PC. YOUR COMMANDS. YOUR AI.',
  shortDescription:
    'A personal AI assistant that can understand your commands, interact with Windows, automate workflows, manage information and help organize everyday activities.',
  websiteDomainPlaceholder: 'https://itachiai.linkpc.net',
  copyrightNotice: '© 2026 Drex · ITACHI AI. All rights reserved.',
  brandAttribution:
    'Created by Drex. Connects with Google Gemini and supported AI providers via your own API keys or local NVIDIA GPU models.',
  navigation: [
    { label: 'Home', path: '/', inHeader: true },
    { label: 'Features', path: '/features', inHeader: true },
    { label: 'Showcase', path: '/showcase', inHeader: true },
    { label: 'Download', path: '/download', inHeader: true },
    { label: 'Changelog', path: '/changelog', inHeader: true },
    { label: 'Docs', path: '/documentation', inHeader: true },
    { label: 'Pricing', path: '/pricing', inHeader: true },
    { label: 'Portal', path: '/portal', inHeader: true },
    { label: 'Security', path: '/security', inHeader: true },
    { label: 'Support', path: '/support', inHeader: true },
  ] satisfies NavItem[],
  /**
   * OWNER CONFIGURATION:
   * Replace null `configuredUrl` values and placeholder strings once official public channels are published.
   * Never expose private owner dashboard URLs, administrative credentials, or licensing keys here.
   */
  supportChannels: [
    {
      id: 'support-email',
      label: 'Customer Support Email',
      valuePlaceholder: 'zalag0644@gmail.com',
      configuredUrl: 'mailto:zalag0644@gmail.com',
      note: 'Official customer support email for licensing, billing, and technical assistance.',
    },
    {
      id: 'github-releases',
      label: 'Official Releases Repository',
      valuePlaceholder: 'github.com/kira123122/itachi-ai-releases',
      configuredUrl: 'https://github.com/kira123122/itachi-ai-releases',
      note: 'Official ITACHI AI Windows installer releases repository.',
    },
    {
      id: 'community-portal',
      label: 'Community / Issue Tracker',
      valuePlaceholder: 'github.com/kira123122/itachi-ai-releases/issues',
      configuredUrl: 'https://github.com/kira123122/itachi-ai-releases/issues',
      note: 'Official bug tracker and community feedback issues.',
    },
  ] satisfies SupportChannelConfig[],
} as const;
