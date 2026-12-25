export interface FaqItem {
  id: string;
  category: 'Installation' | 'Licensing' | 'AI & Models' | 'Privacy & Security' | 'Troubleshooting';
  question: string;
  answer: string;
}

export const SUPPORT_DATA = {
  faqs: [
    {
      id: 'smartscreen',
      category: 'Installation',
      question: 'Why does Windows show "Windows protected your PC" when running the installer?',
      answer:
        'Unsigned or newly published builds without an EV/OV Authenticode certificate trigger Windows Defender SmartScreen. Before running ItachiAI-Setup.exe, always verify its SHA-256 hash using PowerShell (Get-FileHash) against the official SHA-256 on the Download page. Only proceed with More info -> Run anyway if the hash matches identically.',
    },
    {
      id: 'admin-rights',
      category: 'Installation',
      question: 'Does ITACHI AI require Administrator rights to install or update?',
      answer:
        'No. ITACHI AI installs to %LOCALAPPDATA%\\Programs\\ITACHI and stores user state in %LOCALAPPDATA%\\Itachi under your standard Windows user account.',
    },
    {
      id: 'byok',
      category: 'AI & Models',
      question: 'Do I need my own AI API key, or is AI usage billed through ITACHI?',
      answer:
        'You bring your own AI key (such as a free-tier Google Gemini API key, OpenAI, Anthropic, OpenRouter, or Groq) or run local offline models on a supported NVIDIA GPU. ITACHI AI encrypts your key locally via Windows DPAPI and sends requests directly to the provider you select.',
    },
    {
      id: 'offline-gpu',
      category: 'AI & Models',
      question: 'Can I run offline AI and speech recognition without an NVIDIA graphics card?',
      answer:
        'Offline voice synthesis runs on CPU, while local speech recognition and offline local LLM inference require an NVIDIA GPU and the Microsoft Visual C++ x64 redistributable. AMD and Intel GPUs are not currently supported for offline local LLM/STT acceleration.',
    },
    {
      id: 'device-binding',
      category: 'Licensing',
      question: 'How does 1-Key-1-Device licensing and offline grace work?',
      answer:
        'Your commercial license binds cryptographically to your Windows PC using an ECDSA P-256 device identity (TPM-backed with DPAPI fallback). An Ed25519-signed lease grants up to 48 hours of offline usage, protected against clock-rollback tampering.',
    },
    {
      id: 'upgrade-data',
      category: 'Licensing',
      question: 'Will updating or uninstalling delete my API keys, Recall index, or memories?',
      answer:
        'No. Upgrading replaces application binaries in %LOCALAPPDATA%\\Programs\\ITACHI while preserving %LOCALAPPDATA%\\Itachi\\ (DPAPI secrets, license lease, device identity, Recall FTS5 index, and local memory). Uninstalling also preserves your data unless you explicitly check the delete-all option.',
    },
    {
      id: 'recall-privacy',
      category: 'Privacy & Security',
      question: 'Does ITACHI Recall upload my local files to the cloud?',
      answer:
        'No. All indexed file metadata and full-text search entries remain locally inside %LOCALAPPDATA%\\Itachi\\data\\itachi.db. Windows system folders, browser credential stores, and sensitive key/env files (.env, .pem, .key, .pfx, .kdbx) are excluded automatically.',
    },
    {
      id: 'telemetry',
      category: 'Privacy & Security',
      question: 'Is telemetry or crash reporting turned on by default?',
      answer:
        'No. All four Drex Intelligence telemetry options (basic analytics, sanitized crash diagnostics, manual reports, and submitted training examples) are OFF by default and can be withdrawn or deleted at any time under Settings -> Privacy.',
    },
  ] satisfies FaqItem[],
  troubleshootingSteps: [
    {
      title: 'Installer blocked or hash mismatch',
      detail:
        'Re-download ItachiAI-Setup.exe from the configured itachi-ai-releases GitHub release and verify with Get-FileHash. Never run an executable whose SHA-256 differs from the release SHA256.txt.',
    },
    {
      title: 'Voice input or audio playback issues',
      detail:
        'Confirm your Windows microphone privacy toggle is enabled and your default audio output device is active. Press Ctrl+Alt+V to test push-to-talk, or check Settings -> Offline for local voice model downloads.',
    },
    {
      title: 'Local offline AI models fail to load',
      detail:
        'Verify you have an NVIDIA GPU with updated drivers and install the Microsoft Visual C++ 2015–2022 x64 redistributable if Settings -> Offline reports a missing runtime.',
    },
    {
      title: 'License activation or offline lease expired',
      detail:
        'Open Settings -> License and click Verify now while connected to the internet. Ensure your Windows system clock is accurate; rollbacks > 10 minutes block offline lease grace.',
    },
  ],
  bugReportChecklist: [
    'ITACHI AI version (found in Settings -> About, e.g. v0.9.4)',
    'Windows version & build (press Win + R, run winver)',
    'Graphics card model and AI provider in use (Gemini / OpenAI / Claude / Offline)',
    'Relevant lines only from %LOCALAPPDATA%\\Itachi\\data\\logs',
    'CRITICAL: Remove all API keys, license keys, email addresses, and personal text from logs or screenshots before sharing.',
  ],
} as const;
