export interface DocSection {
  id: string;
  title: string;
  badge?: string;
  summary: string;
  blocks: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    code?: {
      label: string;
      content: string;
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
}

export const DOCUMENTATION_SECTIONS: DocSection[] = [
  {
    id: 'quick-start',
    title: 'Quick Start & First Launch',
    badge: 'v0.9.4',
    summary:
      'Install ITACHI AI on 64-bit Windows 10 (v2004+) or Windows 11 without administrator privileges, verify your checksum, and connect your AI key.',
    blocks: [
      {
        heading: '1. Verify & Install',
        paragraphs: [
          'Download ItachiAI-Setup.exe (92 MB) from the configured itachi-ai-releases GitHub repository. The installer bundles the .NET 10 runtime and installs cleanly into %LOCALAPPDATA%\\Programs\\ITACHI.',
        ],
        code: {
          label: 'PowerShell Checksum Verification',
          content: 'Get-FileHash .\\ItachiAI-Setup.exe -Algorithm SHA256',
        },
        bullets: [
          'Expected v0.9.4 SHA-256: 00a909aed8f4adfad09a9f43619ad08c5e75ef34488a3bb6edf082a11bbb6fd1',
          'If Windows SmartScreen warns on an unsigned staging build, confirm the exact SHA-256 match first, then click More info -> Run anyway.',
        ],
      },
      {
        heading: '2. First Launch Setup Wizard',
        bullets: [
          'Step 1 — AI Key: Paste your Google Gemini API key (or configure OpenAI, Anthropic, OpenRouter, Groq, or local endpoint). Keys are encrypted for your Windows account via DPAPI.',
          'Step 2 — License Activation: Enter your ITACHI AI license key to bind the installation to your PC’s cryptographic device identity.',
          'Step 3 — Launch: ITACHI starts in the top spatial bar and system tray. Subsequent launches open directly without re-entering keys.',
        ],
      },
    ],
  },
  {
    id: 'hotkeys-voice',
    title: 'Keyboard Shortcuts & Voice Controls',
    summary:
      'Control ITACHI AI instantly from anywhere on Windows using global shortcuts or natural voice in English, Hindi, or Hinglish.',
    blocks: [
      {
        heading: 'Global Hotkeys',
        table: {
          headers: ['Shortcut', 'Action'],
          rows: [
            ['Ctrl + Alt + V', 'Start talking; press again to stop listening'],
            ['Ctrl + Alt + Space', 'Open command text input (Ctrl + Alt + I fallback)'],
            ['Ctrl + Alt + H', 'Toggle the ITACHI Cockpit / HUD'],
            ['Ctrl + Alt + X', 'Dismiss overlays and stop speech immediately'],
            ['Ctrl + Alt + Y / N', 'Approve or decline a Guardian permission prompt'],
            ['Ctrl + Alt + End', 'Global Emergency Stop (halts automation until you say or type "resume")'],
          ],
        },
      },
      {
        heading: 'Voice Reliability & Wake Word',
        bullets: [
          'Wake word detection is OFF by default and runs locally via sherpa-onnx + Silero VAD before streaming audio.',
          'Saying "stop listening" cleanly returns ITACHI to standby.',
          'Saying "ITACHI STOP!" triggers the same immediate automation halt as Ctrl+Alt+End.',
        ],
      },
    ],
  },
  {
    id: 'ai-providers',
    title: 'AI Providers & Offline GPU Models',
    summary:
      'Choose your preferred cloud AI provider with your own API key, or download offline models in Settings -> Offline.',
    blocks: [
      {
        heading: 'Supported AI Backends',
        table: {
          headers: ['Provider', 'Notes'],
          rows: [
            ['Google Gemini', 'Recommended for natural Gemini Live voice and Research Mode synthesis; free tier available via Google AI Studio.'],
            ['OpenAI (ChatGPT)', 'Connect your own OpenAI API key in Settings -> AI.'],
            ['Anthropic (Claude)', 'Connect your own Anthropic key in Settings -> AI.'],
            ['OpenRouter / Groq', 'Access free-tier or pay-per-use models via your key.'],
            ['Custom OpenAI Endpoint', 'Works with local servers such as Ollama or LM Studio.'],
            ['Offline Models', 'Downloadable voice, speech recognition, and local LLM (NVIDIA GPU + VC++ runtime required for local STT/LLM).'],
          ],
        },
      },
    ],
  },
  {
    id: 'intelligence-suite',
    title: 'v0.9.4 Personal Intelligence Suite',
    summary:
      'Operate the five integrated v0.9.4 modules via Settings tabs or natural voice commands.',
    blocks: [
      {
        heading: 'Module Reference',
        table: {
          headers: ['Module', 'Settings Tab', 'Example Voice / Prompt'],
          rows: [
            ['ITACHI Recall', 'Settings -> Recall', '"Search my drives for the Q4 invoice PDF"'],
            ['ITACHI Sentinel', 'Settings -> Sentinel', '"Show active alerts and enable quiet hours"'],
            ['Research Mode', 'Settings -> Research', '"Research solid-state battery breakthroughs with sources"'],
            ['System Guardian', 'Settings -> System', '"Check my PC health and clean temp files safely"'],
            ['My Day (Life Manager)', 'Settings -> My Day', '"What’s happening today?" / "Pause my morning routine"'],
          ],
        },
      },
    ],
  },
  {
    id: 'connectors-mcp',
    title: 'Google, GitHub, Phone PWA & MCP',
    summary:
      'All external account connections remain disabled until explicitly configured by you in Settings -> Connections.',
    blocks: [
      {
        heading: 'Available Connectors & Boundaries',
        bullets: [
          'Google (Gmail, Calendar, Drive, Sheets, YouTube): Uses your own Google Cloud Desktop OAuth client. ITACHI can read mail/calendar/drive names and create drafts, and never sends mail silently.',
          'GitHub: Fine-grained read-only personal access token for assigned issues and PRs.',
          'Phone Companion PWA: Pairs with your own Cloudflare Worker via QR code and hashed secrets.',
          'Local MCP Server: Allow Claude Desktop or Claude Code to read your tasks/memory when enabled in Settings -> Connections.',
        ],
        code: {
          label: 'Register ITACHI MCP Server in Claude CLI',
          content: 'claude mcp add itachi -- %LOCALAPPDATA%\\Programs\\ITACHI\\app\\itachi-cli.exe mcp',
        },
      },
    ],
  },
];
