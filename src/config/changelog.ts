export interface ChangelogEntry {
  version: string;
  codename: string;
  releaseDate: string;
  status: 'verified-current' | 'milestone';
  summary: string;
  featuresAdded: string[];
  improvements: string[];
  bugFixes: string[];
  securityUpdates: string[];
}

/**
 * CENTRALIZED CHANGELOG DATA
 * Add new versions at the top of `CHANGELOG_ENTRIES` as part of automated release publishing.
 */
export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: '0.9.4',
    codename: 'Personal Intelligence Suite',
    releaseDate: '2026-12-25',
    status: 'verified-current',
    summary:
      'Introduces the five-module Personal Intelligence Suite (ITACHI Recall, ITACHI Sentinel, Research Mode, System Guardian, and Personal Life Manager / My Day) while preserving all 69 existing capabilities.',
    featuresAdded: [
      'ITACHI Recall: Local-first SQLite FTS5 indexing and search across accessible fixed drives (TXT, MD, CSV, JSON, code, DOCX XML, PDF) with pause/resume, incremental change tracking, and opt-in scopes.',
      'ITACHI Sentinel: Event-driven monitoring rules for disk space, RAM load, battery, task deadlines, routine failures, and crashes with deduplication, quiet hours, snooze, and dismissal.',
      'Research Mode: Provider-abstracted multi-source public web retrieval and cited Gemini synthesis reports.',
      'System Guardian: Live PC diagnostics (RAM, disk, battery/AC, processes) and SAFE allowlisted Recycle Bin temp cleanup with repair history.',
      'Personal Life Manager (My Day): Unified daily view combining overdue/today tasks, active sponsorship deals, scheduled routines, calendar/mail signals, and EN/HI/Hinglish briefings.',
      'New Settings tabs (My Day, Recall, Sentinel, Research, System) and Voice/Agent tools (recall_search, recall_control, sentinel_manage, research_topic, system_guardian, my_day_briefing).',
    ],
    improvements: [
      'Voice reliability hardening: Added 60 ms bounded JitterPlaybackBuffer, turn-ID fencing across Play/Cut/Drained transitions, PlaybackDiagnostics, and hardened "stop listening" standby flow.',
      'Schedule & routine persistence: Additive routine schema migrations with execution status/error/retry tracking and full Pause, Enable, Edit, Delete, and History controls in My Day.',
      'All 69 v0.9.3 capabilities preserved without breaking existing contracts.',
    ],
    bugFixes: [
      'Fixed edge-case audio turn overlap during rapid voice interruptions via explicit turn-ID fencing.',
      'Added automatic pre-migration SQLite backups (backups/pre-migrate-* and backups/pre-routine-migrate-*) before applying routine table upgrades.',
      'Resolved release-mode routing performance assertions across 138 executed C# Release tests (138/138 passed) and 5/5 Cloudflare Worker test suites.',
    ],
    securityUpdates: [
      'Recall strictly excludes Windows, Program Files, AppData/browser cookie & token stores, .env/.pem/.key/.pfx/.kdbx files, node_modules, bin, obj, $Recycle.Bin, and all symlinks/reparse points.',
      'Research Mode enforces SSRF-safe public retrieval (blocking loopback/private IP ranges) and wraps external pages in <untrusted_source> prompt-injection isolation.',
      'System Guardian restricts automatic maintenance to reversible Recycle Bin temp cleanup under GuardianService evaluation and respects global Guardian.Halted emergency stop.',
    ],
  },
  {
    version: '0.9.3',
    codename: 'Drex Intelligence & Commercial Licensing',
    releaseDate: '2026-12-24',
    status: 'milestone',
    summary:
      'Added Personal Brain local workflow skill learning, privacy-first opt-in Drex Intelligence controls, and commercial Ed25519 licensing with signed updates.',
    featuresAdded: [
      'Personal Brain local skill discovery and Voice Macro & Workflow Recorder (macro_recorder).',
      'Privacy Control Center with 4 independent default-OFF opt-in consent toggles, consent withdrawal, and cloud deletion requests.',
      'Commercial 1-Key-1-Device licensing wizard, 48-hour offline lease grace, and monotonic clock rollback protection.',
    ],
    improvements: [
      'Separated intelligence telemetry backend from licensing, key hashes, and customer credentials.',
      'Added Settings -> Learning, Privacy, and Feedback tabs with transparent payload previews.',
    ],
    bugFixes: [
      'Handled offline unreachable backend cleanly during local privacy consent withdrawal.',
    ],
    securityUpdates: [
      'SkillValidator blocks unknown capabilities, OwnerOnly capabilities, Risk.Irreversible actions, and shell injection fragments.',
      'Signed update manifests using Ed25519 (SIGNING_KEY_ID) alongside installer SHA-256 verification and HTTPS enforcement.',
      'ECDSA P-256 TPM-backed device identity with DPAPI fallback and DPAPI-encrypted secret storage.',
    ],
  },
  {
    version: '0.9.2',
    codename: 'Vision & Control',
    releaseDate: '2026-12-20',
    status: 'milestone',
    summary:
      'Introduced multi-monitor vision, precision mouse and keyboard automation, browser/file/developer tools, and centralized Drex brand identity.',
    featuresAdded: [
      'Multi-monitor DPI enumeration (monitors_list) and in-memory screen capture (ScreenCapture) with visible VISION LIVE / PAUSED HUD status.',
      '4-tier visual screen understanding (UI Automation -> Local OCR -> Coordinates -> Gemini Vision fallback).',
      'Full mouse_action, keyboard_shortcut, browser_navigate, file_manage, doc_read, and opt-in Developer & Accessibility modes.',
    ],
    improvements: [
      'TaskContext follow-up awareness for active windows, paths, and recent targets.',
      'Added Clear All memory management and HTTPS redirect support in the self-updater.',
    ],
    bugFixes: [
      'Guaranteed modifier key-up cleanup on keyboard shortcuts and immediate key release on emergency stop.',
    ],
    securityUpdates: [
      'Secret redaction in doc_read, clipboard_history, and Developer Mode outputs.',
      'Global emergency stop ("ITACHI STOP!", Ctrl+Alt+End, or Tray action) halts all automation.',
    ],
  },
  {
    version: '0.9.0',
    codename: 'Foundation Release',
    releaseDate: '2026-12-01',
    status: 'milestone',
    summary:
      'Initial Windows desktop release featuring natural multilingual voice, spatial floating eye cockpit, day planning, memory, and Guardian safety controls.',
    featuresAdded: [
      'Natural voice and text conversation in English, Hindi, and Hinglish with optional local wake-word detection.',
      'Floating Direct3D/Direct2D eye cockpit, visual spoken explainer (explain / guide), and synthesized sound cues.',
      'Support for Gemini, OpenAI, Anthropic, OpenRouter, Groq, OpenAI-compatible local endpoints, and offline NVIDIA GPU models.',
      'Google integrations (Gmail, Calendar, Drive, Sheets, YouTube), GitHub tracking, Companion Phone PWA, and local MCP server.',
    ],
    improvements: [
      'Self-contained Windows x64 Setup executable requiring no administrator rights.',
    ],
    bugFixes: [],
    securityUpdates: [
      '4-tier Guardian risk classification (Read, Reversible, Consequential, Irreversible) and exact-URL egress protection.',
      'Protected games, Windows sign-in, and UAC prompts from automated input.',
    ],
  },
];
