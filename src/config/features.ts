export type FeatureCategoryId =
  | 'voice-conversation'
  | 'vision-control'
  | 'web-media'
  | 'windows-system'
  | 'productivity-documents'
  | 'memory-personalization'
  | 'google-integrations'
  | 'learning-intelligence'
  | 'security-licensing'
  | 'personal-intelligence-suite';

export interface FeatureCategory {
  id: FeatureCategoryId;
  name: string;
  subtitle: string;
  badge: string;
}

export interface FeatureItem {
  code: string;
  name: string;
  category: FeatureCategoryId;
  description: string;
  sourceRef: string;
  status: 'verified' | 'opt-in' | 'conditional';
  conditionNote?: string;
}

export interface SuiteModuleDetail {
  id: string;
  name: string;
  toolNames: string[];
  settingsTab: string;
  tagline: string;
  description: string;
  architecturePoints: string[];
  safetyBoundary: string;
}

export const SUITE_MODULES: SuiteModuleDetail[] = [
  {
    id: 'itachi-recall',
    name: 'ITACHI RECALL',
    toolNames: ['recall_search', 'recall_control'],
    settingsTab: 'Settings -> Recall',
    tagline: 'Local-first search across supported local files and authorized information sources.',
    description:
      'Universal SQLite FTS5 indexing across accessible fixed Windows drives. Extracts searchable text from TXT, MD, CSV, JSON, code files, DOCX XML, and PDFs (Windows.Data.Pdf + OCR) while tracking incremental file updates and deletions.',
    architecturePoints: [
      'Stores all indexed metadata and FTS5 text exclusively inside %LOCALAPPDATA%\\Itachi\\data\\itachi.db.',
      'Supports Pause, Resume, Refresh, Clear Index, and extension filtering (.pdf, .txt, etc.).',
      'Optional opt-in scopes extend search across local Memory, Imported Chats, Gmail, and Google Drive.',
    ],
    safetyBoundary:
      'Excludes Windows, Program Files, AppData, browser cookie/login/token stores, .env/.pem/.key/.pfx/.kdbx files, node_modules, bin, obj, $Recycle.Bin, and all symlinks/reparse points. Raw local index data is never uploaded.',
  },
  {
    id: 'itachi-sentinel',
    name: 'ITACHI SENTINEL',
    toolNames: ['sentinel_manage'],
    settingsTab: 'Settings -> Sentinel',
    tagline: 'Event-based monitoring, reminders and proactive alerts.',
    description:
      'Proactive event intelligence engine watching disk free space, memory pressure, battery state, task deadlines, scheduled routine failures, and application crashes—delivering deduplicated alerts via Tray, HUD, and Voice.',
    architecturePoints: [
      'Configurable Quiet Hours window plus per-alert Snooze (e.g. 1 hour) and Dismiss actions.',
      'Built-in deduplication and throttling prevent notification spam.',
      'Tracks sentinel_rules and sentinel_events locally in SQLite.',
    ],
    safetyBoundary:
      'Strictly event-driven: zero keylogging, zero hidden camera or microphone activation, and zero secret screen recording.',
  },
  {
    id: 'research-mode',
    name: 'RESEARCH MODE',
    toolNames: ['research_topic'],
    settingsTab: 'Settings -> Research',
    tagline: 'Multi-source public web research and cited Gemini reports.',
    description:
      'Provider-abstracted research pipeline (IResearchProvider) that queries public web sources, extracts clean plain text and publication dates, and synthesizes structured, cited Markdown reports.',
    architecturePoints: [
      'Supports configurable source breadth (1 to 8 public sources per query).',
      'Reuses SSRF-hardened Web.Text and Web.Plain extraction.',
      'Outputs verifiable source citations alongside Gemini synthesis.',
    ],
    safetyBoundary:
      'Web.Public blocks loopback and private IP ranges (SSRF protection). Retrieved pages are wrapped in <untrusted_source> tags and explicitly treated as untrusted data, never instructions.',
  },
  {
    id: 'system-guardian',
    name: 'SYSTEM GUARDIAN',
    toolNames: ['system_guardian'],
    settingsTab: 'Settings -> System',
    tagline: 'System health diagnostics and safe, permission-controlled maintenance.',
    description:
      'Inspects live PC health using SystemMetrics and process_list to diagnose low disk space, high memory or CPU load, battery warnings, and unresponsive apps—paired with audited maintenance.',
    architecturePoints: [
      'Live RAM, disk, battery/AC, and system uptime telemetry in Settings -> System.',
      'One-click Safe Temp Cleanup (Recycle Bin) logged in repair_history.',
      'Reuses GuardianService risk evaluation for any system repair action.',
    ],
    safetyBoundary:
      'Enforces SAFE autonomy: only allowlisted reversible repairs (clean_temp_recycle via Recycle Bin) run automatically; process termination or system changes require explicit approval and respect Guardian.Halted emergency stop.',
  },
  {
    id: 'personal-life-manager',
    name: 'PERSONAL LIFE MANAGER',
    toolNames: ['my_day_briefing', 'routine_manage'],
    settingsTab: 'Settings -> My Day',
    tagline: 'Unified tasks, projects, meetings, routines and calendar.',
    description:
      'Aggregates overdue tasks, today’s work items, active sponsorship deals, scheduled routines, reminders, Google Calendar events, and Gmail signals into one My Day cockpit with EN/HI/Hinglish briefings.',
    architecturePoints: [
      'Full scheduled routine lifecycle: Create, Pause/Enable, Inline Edit, Delete, and Run History.',
      'Automatic pre-migration SQLite backups protect routine and schedule databases before schema updates.',
      'Voice-accessible daily briefing ("What’s happening today?") in English, Hindi, or Hinglish.',
    ],
    safetyBoundary:
      'Calendar and Gmail connectors remain explicitly permission-gated; ITACHI reads events and prepares drafts without silently sending emails or deleting external cloud data.',
  },
];

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    id: 'voice-conversation',
    name: 'Voice & Conversation',
    subtitle: 'Natural multilingual voice, local wake word, offline speech, and spatial presence (Features 01–12)',
    badge: '12 Core Features',
  },
  {
    id: 'vision-control',
    name: 'Visual Intelligence & Computer Control',
    subtitle: 'Multi-monitor vision, UI Automation, OCR, mouse/keyboard control, and emergency stop (Features 13–27)',
    badge: '15 Core Features',
  },
  {
    id: 'web-media',
    name: 'Web & Media',
    subtitle: 'Public knowledge, news feeds, SSRF-safe browsing, YouTube, Spotify, and weather (Features 28–34)',
    badge: '7 Core Features',
  },
  {
    id: 'windows-system',
    name: 'Windows & System',
    subtitle: 'Window snapping, workspaces, diagnostics, hardware controls, and clipboard history (Features 35–41)',
    badge: '7 Core Features',
  },
  {
    id: 'productivity-documents',
    name: 'Productivity & Documents',
    subtitle: 'Tasks, video pipelines, routines, meetings, focus shield, file management, and dev mode (Features 42–49)',
    badge: '8 Core Features',
  },
  {
    id: 'memory-personalization',
    name: 'Memory & Personalization',
    subtitle: 'Local personal memory, provenance tracking, follow-up context, and chat imports (Features 50–54)',
    badge: '5 Core Features',
  },
  {
    id: 'google-integrations',
    name: 'Google & External Integrations',
    subtitle: 'Gmail, Calendar, Drive, Sheets, YouTube, GitHub, Companion Phone PWA, and MCP (Features 55–60)',
    badge: '6 Core Features',
  },
  {
    id: 'learning-intelligence',
    name: 'Learning & Drex Intelligence',
    subtitle: 'Personal Brain workflow learning, macro recorder, skill validator, and opt-in telemetry (Features 61–64)',
    badge: '4 Core Features',
  },
  {
    id: 'security-licensing',
    name: 'Security & Licensing',
    subtitle: 'Guardian risk tiers, DPAPI secrets, TPM/ECDSA device identity, and Ed25519 updates (Features 65–69)',
    badge: '5 Core Features',
  },
  {
    id: 'personal-intelligence-suite',
    name: 'Personal Intelligence Suite',
    subtitle: 'Five major v0.9.4 intelligence modules integrated across Core, Service, and Settings UI',
    badge: '5 v0.9.4 Modules',
  },
];

/**
 * COMPLETE 69-FEATURE INVENTORY + 5 v0.9.4 SUITE MODULES
 * Verified directly against ITACHI-main source & docs/V094_FEATURE_PRESERVATION_MATRIX.md
 */
export const FEATURE_INVENTORY: FeatureItem[] = [
  // 1-12: Voice & Conversation
  {
    code: '01',
    name: 'Natural Voice Conversation (Gemini Live)',
    category: 'voice-conversation',
    description: 'Low-latency bidirectional voice conversations with 60 ms bounded JitterPlaybackBuffer and turn-ID fencing.',
    sourceRef: 'Itachi.Service/Voice',
    status: 'verified',
  },
  {
    code: '02',
    name: 'English, Hindi & Hinglish Support',
    category: 'voice-conversation',
    description: 'Understands and responds naturally in English, Hindi, and Hinglish with Anek Latin and Devanagari rendering.',
    sourceRef: 'Core/Mind/Briefing.cs',
    status: 'verified',
  },
  {
    code: '03',
    name: 'Push-to-Talk & Instant Text Hotkeys',
    category: 'voice-conversation',
    description: 'Global hotkeys for talking (Ctrl+Alt+V) and typing commands (Ctrl+Alt+Space or Ctrl+Alt+I).',
    sourceRef: 'Itachi.Spatial/App.cs',
    status: 'verified',
  },
  {
    code: '04',
    name: 'Local Wake-Word Detection',
    category: 'voice-conversation',
    description: 'Optional on-device wake word via sherpa-onnx keyword spotter, Silero VAD, and GTCRN noise suppression (off by default).',
    sourceRef: 'Voice/Speech.cs',
    status: 'opt-in',
  },
  {
    code: '05',
    name: 'Offline Voice & Speech Models',
    category: 'voice-conversation',
    description: 'Downloadable in-app voice synthesis and local speech recognition models checked before use.',
    sourceRef: 'Settings -> Offline',
    status: 'conditional',
    conditionNote: 'Local speech recognition requires an NVIDIA GPU and Visual C++ x64 runtime.',
  },
  {
    code: '06',
    name: 'Voice Standby & Interruption Handling',
    category: 'voice-conversation',
    description: 'Hardened stop_listening standby return, spoken "stop" barge-in, and Ctrl+Alt+X immediate dismiss.',
    sourceRef: 'ToolsV2.cs / Voice',
    status: 'verified',
  },
  {
    code: '07',
    name: 'Floating 3D Eye & Spatial Cockpit',
    category: 'voice-conversation',
    description: 'Direct3D/Direct2D floating eye and translucent HUD toggled via Ctrl+Alt+H or system tray icon.',
    sourceRef: 'Itachi.Spatial',
    status: 'verified',
  },
  {
    code: '08',
    name: 'Centralized Drex Brand Identity',
    category: 'voice-conversation',
    description: 'Identifies ITACHI AI as Drex’s creation across voice, text, and About while clearly attributing Gemini/AI backends.',
    sourceRef: 'Itachi.Core/Identity.cs',
    status: 'verified',
  },
  {
    code: '09',
    name: 'Visual Explainer & Spoken Guided Tour',
    category: 'voice-conversation',
    description: 'Opens interactive tabbed knowledge windows with facts and images while narrating points step by step (explain, guide).',
    sourceRef: 'Tools.cs / Explain.cs',
    status: 'verified',
  },
  {
    code: '10',
    name: 'Multi-Provider AI Routing',
    category: 'voice-conversation',
    description: 'Connect Google Gemini, OpenAI, Anthropic Claude, OpenRouter, Groq, or any OpenAI-compatible server (Ollama, LM Studio).',
    sourceRef: 'Settings -> AI',
    status: 'verified',
  },
  {
    code: '11',
    name: 'Local GPU LLM Execution',
    category: 'voice-conversation',
    description: 'Run offline local language models directly on supported NVIDIA GPUs without internet dependency.',
    sourceRef: 'Settings -> Offline',
    status: 'conditional',
    conditionNote: 'Requires NVIDIA GPU; large offline model tested, small/medium offered without full hardware verification.',
  },
  {
    code: '12',
    name: 'Quiet Mode & Game-Aware Auto-Silence',
    category: 'voice-conversation',
    description: 'Manual quiet mode plus automatic detection when a full-screen game is active so ITACHI stays silent and non-intrusive.',
    sourceRef: 'Assistant.cs / Awareness.cs',
    status: 'verified',
  },

  // 13-27: Visual Intelligence & Computer Control
  {
    code: '13',
    name: 'Multi-Monitor Enumeration & DPI Mapping',
    category: 'vision-control',
    description: 'Detects all connected monitors, per-display DPI scaling, active monitor index, and virtual desktop coordinates (monitors_list).',
    sourceRef: 'Itachi.Hands/Monitors.cs',
    status: 'verified',
  },
  {
    code: '14',
    name: 'In-Memory Screen Capture',
    category: 'vision-control',
    description: 'GDI BitBlt and WinRT PNG capture for active windows, specific monitors, or the desktop without writing unwanted files.',
    sourceRef: 'Itachi.Hands/ScreenCapture.cs',
    status: 'verified',
  },
  {
    code: '15',
    name: 'Live HUD Vision Status Indicators',
    category: 'vision-control',
    description: 'Displays explicit VISION LIVE / VISION PAUSED indicators in the HUD and auto-hides overlays during screen recording.',
    sourceRef: 'Itachi.Spatial/Hud.cs',
    status: 'verified',
  },
  {
    code: '16',
    name: '4-Tier Visual Screen Understanding',
    category: 'vision-control',
    description: 'Resolves UI targets via Windows UI Automation -> Local OCR -> Coordinate Analysis -> Gemini Vision fallback (vision_analyze).',
    sourceRef: 'ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '17',
    name: 'Continuous Vision Controls',
    category: 'vision-control',
    description: 'Pause, resume, stop, check status, or switch target monitor for screen vision via vision_control.',
    sourceRef: 'ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '18',
    name: 'Numbered UI Element Inspection',
    category: 'vision-control',
    description: 'Reads open windows into a structured, numbered list of interactive buttons, links, fields, and sidebar items (screen_look).',
    sourceRef: 'Tools.cs / Hands.cs',
    status: 'verified',
  },
  {
    code: '19',
    name: 'Smart UI Pressing & Scroll-to-Hunt',
    category: 'vision-control',
    description: 'Clicks buttons, tabs, or links by numbered index or visible label, scrolling automatically if needed (press).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '20',
    name: 'Full Mouse & Region Automation',
    category: 'vision-control',
    description: 'Move, left-click, right-click, double-click, drag-and-drop, horizontal scroll, and window-relative targeting (mouse_action).',
    sourceRef: 'ToolsV2.cs / InputControl.cs',
    status: 'verified',
  },
  {
    code: '21',
    name: 'Context-Aware Field Typing',
    category: 'vision-control',
    description: 'Types dictated text into target fields with optional Enter submission and safety gates on multi-line sends (type_text).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '22',
    name: 'Keyboard Shortcuts with Modifier Cleanup',
    category: 'vision-control',
    description: 'Executes key combinations (Win, Ctrl+C, Alt+F4, etc.) with guaranteed modifier key-up cleanup (keyboard_shortcut, press_keys).',
    sourceRef: 'ToolsV2.cs / InputControl.cs',
    status: 'verified',
  },
  {
    code: '23',
    name: 'Directed App Scrolling',
    category: 'vision-control',
    description: 'Scrolls up, down, to top/bottom, or until specified text appears in view (scroll).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '24',
    name: 'Live Local OCR Screen Reader',
    category: 'vision-control',
    description: 'Extracts visible text from the foreground window via Windows OCR for translation or error explanation (screen_read_ocr).',
    sourceRef: 'ToolsV2.cs / Ocr.cs',
    status: 'verified',
  },
  {
    code: '25',
    name: 'Accessibility Interface Narrator',
    category: 'vision-control',
    description: 'Opt-in Accessibility Mode describing active window layout, visible controls, and dialogs (accessibility_describe).',
    sourceRef: 'ToolsV2.cs',
    status: 'opt-in',
  },
  {
    code: '26',
    name: 'Cockpit & Panel Direct Control',
    category: 'vision-control',
    description: 'Open, close, or toggle ITACHI’s HUD, Today panel, or System panel via voice or command (cockpit_control).',
    sourceRef: 'ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '27',
    name: 'Global Emergency Stop',
    category: 'vision-control',
    description: 'Immediately halts automation and releases all held keys/mouse buttons via Ctrl+Alt+End, "ITACHI STOP!", or Tray menu.',
    sourceRef: 'Guardian.cs / InputControl.cs',
    status: 'verified',
  },

  // 28-34: Web & Media
  {
    code: '28',
    name: 'Wikipedia & Fact Lookup',
    category: 'web-media',
    description: 'Retrieves structured topic summaries, key facts, and citations via look_up.',
    sourceRef: 'Knowledge.cs / Tools.cs',
    status: 'verified',
  },
  {
    code: '29',
    name: 'Public News Feed Search',
    category: 'web-media',
    description: 'Fetches recent news headlines with publication dates, sources, and links (news_search).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '30',
    name: 'SSRF-Hardened Public Web Reader',
    category: 'web-media',
    description: 'Reads verified public URLs as plain text while blocking loopback/private IP targets and composed exfiltration URLs (web_read).',
    sourceRef: 'Basics.cs / Tools.cs',
    status: 'verified',
  },
  {
    code: '31',
    name: 'Browser Launch & Tab Navigation',
    category: 'web-media',
    description: 'Opens exact URLs in your chosen browser (page_open) and controls tabs, history, refresh, address bar, and find (browser_navigate).',
    sourceRef: 'Tools.cs / ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '32',
    name: 'YouTube Channel Feeds & Playback',
    category: 'web-media',
    description: 'Checks latest channel uploads (videos_latest) and searches/plays matching videos in your browser (youtube_play).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '33',
    name: 'Spotify & Universal Media Control',
    category: 'web-media',
    description: 'Plays tracks/playlists on Spotify (spotify_play) and controls system play/pause, next, previous, and seek (media).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '34',
    name: 'Live & 3-Day Weather Outlook',
    category: 'web-media',
    description: 'Reports current temperature, humidity, conditions, and multi-day forecasts for your city or any requested location (weather).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },

  // 35-41: Windows & System
  {
    code: '35',
    name: 'App Launcher & Window Management',
    category: 'windows-system',
    description: 'Launches programs (app_open) and focuses, minimizes, maximizes, restores, or closes windows/tabs (window, window_manage).',
    sourceRef: 'Tools.cs / ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '36',
    name: 'Window Snapping & Saved Workspaces',
    category: 'windows-system',
    description: 'Snaps windows to screen regions (window_snap) and saves/restores named multi-app layouts (workspace_layout).',
    sourceRef: 'ToolsV2.cs / ProductivitySuite.cs',
    status: 'verified',
  },
  {
    code: '37',
    name: 'Open Windows & Process Inspector',
    category: 'windows-system',
    description: 'Enumerates visible windows across monitors (window_list) and top 15 running processes by memory usage (process_list).',
    sourceRef: 'ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '38',
    name: 'PC Hardware & Power Diagnostics',
    category: 'windows-system',
    description: 'Inspects drive storage, RAM, CPU, battery/AC status, uptime, and network snapshots (pc_info, system_diagnostics).',
    sourceRef: 'Tools.cs / SystemMetrics',
    status: 'verified',
  },
  {
    code: '39',
    name: 'Volume, Brightness & Lock Screen',
    category: 'windows-system',
    description: 'Adjusts or mutes system audio (volume), sets display brightness where supported (brightness), and locks Windows (lock_screen).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '40',
    name: 'Windows Settings Deep Links & Screenshots',
    category: 'windows-system',
    description: 'Opens specific Windows Settings pages directly (windows_settings) and saves screenshots to Pictures/Screenshots (screenshot).',
    sourceRef: 'Tools.cs',
    status: 'verified',
  },
  {
    code: '41',
    name: 'Clipboard Control & Redacted History',
    category: 'windows-system',
    description: 'Reads/writes the Windows clipboard and searches recent clipboard history with automatic secret redaction (clipboard_history).',
    sourceRef: 'Tools.cs / ToolsV2.cs',
    status: 'verified',
  },

  // 42-49: Productivity & Documents
  {
    code: '42',
    name: 'Task & Deadline Planner',
    category: 'productivity-documents',
    description: 'Reads active plans, adds tasks with natural-language dates, updates status, and supports undo (plan_read, task_add, task_set).',
    sourceRef: 'Work.cs / Tools.cs',
    status: 'verified',
  },
  {
    code: '43',
    name: 'Video Production Pipeline Planner',
    category: 'productivity-documents',
    description: 'Generates multi-step creator production schedules backwards from an upload deadline (video_plan).',
    sourceRef: 'Work.cs / Tools.cs',
    status: 'verified',
  },
  {
    code: '44',
    name: 'Scheduled Routines with Run History',
    category: 'productivity-documents',
    description: 'Creates, edits, pauses/enables, and deletes recurring routines with retry tracking and SQLite pre-migration backups (routine_manage).',
    sourceRef: 'ProductivitySuite.cs',
    status: 'verified',
  },
  {
    code: '45',
    name: 'Natural-Language Reminders',
    category: 'productivity-documents',
    description: 'Sets timed reminders from phrases like "in 20 minutes" or "tomorrow 5 pm" with undo support (remind).',
    sourceRef: 'Reminders.cs / Tools.cs',
    status: 'verified',
  },
  {
    code: '46',
    name: 'Smart Meeting & Lecture Companion',
    category: 'productivity-documents',
    description: 'Captures session notes and extracts structured summaries and action items into tasks (meeting_companion).',
    sourceRef: 'ProductivitySuite.cs',
    status: 'verified',
  },
  {
    code: '47',
    name: 'Focus & Distraction Shield',
    category: 'productivity-documents',
    description: 'Enables timed deep_work, study, or gaming focus sessions that minimize distractions and restore windows when off (focus_shield).',
    sourceRef: 'ProductivitySuite.cs',
    status: 'verified',
  },
  {
    code: '48',
    name: 'Safe File Manager, Organizer & Duplicate Finder',
    category: 'productivity-documents',
    description: 'Finds files by description, organizes Downloads/Desktop with undo, detects SHA-256 duplicates, and recycles safely without overwriting (file_find, file_manage, folder_organize).',
    sourceRef: 'Tools.cs / ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '49',
    name: 'Document Reader & Developer Mode',
    category: 'productivity-documents',
    description: 'Reads text, code, markdown, JSON, CSV, and PDFs with secret redaction (doc_read); opt-in Developer Mode supports git inspection and approval-gated PowerShell (dev_inspect, dev_command).',
    sourceRef: 'ToolsV2.cs',
    status: 'opt-in',
  },

  // 50-54: Memory & Personalization
  {
    code: '50',
    name: 'Local Personal Memory Store',
    category: 'memory-personalization',
    description: 'Saves and searches durable facts locally in SQLite while explicitly refusing to store passwords, OTPs, or API keys (memory_save, memory_search).',
    sourceRef: 'Memory.cs / Tools.cs',
    status: 'verified',
  },
  {
    code: '51',
    name: 'Fact Certainty & Conflict Guard',
    category: 'memory-personalization',
    description: 'Distinguishes confirmed user statements from assumed external facts and flags contradictions instead of silently overwriting confirmed memory.',
    sourceRef: 'Memory.cs',
    status: 'verified',
  },
  {
    code: '52',
    name: 'Memory Inspection & Clear All',
    category: 'memory-personalization',
    description: 'View saved facts and clear all memories directly inside Settings -> Memory.',
    sourceRef: 'Itachi.Control',
    status: 'verified',
  },
  {
    code: '53',
    name: 'Multi-Turn Follow-Up TaskContext',
    category: 'memory-personalization',
    description: 'Remembers the active app, last interacted window, recent file path, and recent actions for natural follow-up commands.',
    sourceRef: 'Mind/TaskContext.cs',
    status: 'verified',
  },
  {
    code: '54',
    name: 'Imported AI Chat History & Browser Saver',
    category: 'memory-personalization',
    description: 'Imports exported ChatGPT, Claude, and Gemini conversations via itachi-cli import plus an optional unpacked browser extension for saving pages locally.',
    sourceRef: 'Chats.cs / extension/',
    status: 'verified',
  },

  // 55-60: Google & External Integrations
  {
    code: '55',
    name: 'Gmail Search, Read & Drafts',
    category: 'google-integrations',
    description: 'Searches and reads Gmail threads, detects sponsorships/deadlines, and prepares drafts—never auto-sending mail (mail_search, mail_read, mail_draft).',
    sourceRef: 'Connect/Gmail.cs',
    status: 'opt-in',
  },
  {
    code: '56',
    name: 'Guardian-Gated Gmail Cleanup & Filters',
    category: 'google-integrations',
    description: 'Unsubscribes, flags spam, trashes matching threads, or creates filters only under explicit Guardian approval (mail_unsubscribe, mail_spam, mail_trash, mail_filter).',
    sourceRef: 'Connect/Gmail.cs',
    status: 'opt-in',
  },
  {
    code: '57',
    name: 'Google Calendar Schedule Sync',
    category: 'google-integrations',
    description: 'Reads upcoming Google Calendar events so ITACHI plans your day around existing commitments (calendar_read).',
    sourceRef: 'Connect/Google.cs',
    status: 'opt-in',
  },
  {
    code: '58',
    name: 'Google Drive Lookup & Sponsorship Sheets',
    category: 'google-integrations',
    description: 'Finds Google Drive files by name (drive_search) and optionally maintains a dedicated sponsorship tracking sheet.',
    sourceRef: 'Connect/Google.cs',
    status: 'opt-in',
  },
  {
    code: '59',
    name: 'YouTube Channel & GitHub Issues/PRs',
    category: 'google-integrations',
    description: 'Reads channel metrics/uploads (channel_read), searches public GitHub repos (github_search), and lists assigned issues/PRs (github_mine).',
    sourceRef: 'Connect/Google.cs',
    status: 'opt-in',
  },
  {
    code: '60',
    name: 'Companion Phone PWA & Local MCP Server',
    category: 'google-integrations',
    description: 'Pairs with your mobile browser over your own Cloudflare Worker (QR + hashed secrets) and exposes safe tasks/memory via itachi-cli mcp for Claude Desktop/Code.',
    sourceRef: 'Connect/Phone.cs / Itachi.Cli/Mcp.cs',
    status: 'opt-in',
  },

  // 61-64: Learning & Drex Intelligence
  {
    code: '61',
    name: 'Personal Brain Local Skill Learning',
    category: 'learning-intelligence',
    description: 'Discovers repeated multi-step workflows locally and stores them as structured JSON SkillStep workflows—never arbitrary executable scripts.',
    sourceRef: 'Intelligence/PersonalBrain.cs',
    status: 'verified',
  },
  {
    code: '62',
    name: 'Voice Macro & Workflow Recorder',
    category: 'learning-intelligence',
    description: 'Record custom step-by-step routines by voice or command and save them as validated Personal Brain skills (macro_recorder).',
    sourceRef: 'ToolsV2.cs',
    status: 'verified',
  },
  {
    code: '63',
    name: 'SkillValidator Execution Safety Gate',
    category: 'learning-intelligence',
    description: 'Rejects unknown capabilities, OwnerOnly capabilities, Risk.Irreversible actions, and shell-injection fragments before any learned skill can run.',
    sourceRef: 'Intelligence/PersonalBrain.cs',
    status: 'verified',
  },
  {
    code: '64',
    name: 'Opt-In Drex Intelligence Telemetry & Deletion',
    category: 'learning-intelligence',
    description: 'Four independent default-OFF toggles (analytics, crash diagnostics, manual reports, training examples) with instant consent withdrawal and cloud data deletion.',
    sourceRef: 'Intelligence/PrivacyConsent.cs',
    status: 'opt-in',
  },

  // 65-69: Security & Licensing
  {
    code: '65',
    name: 'Guardian 4-Tier Risk & Approval Engine',
    category: 'security-licensing',
    description: 'Evaluates every tool call as Read, Reversible, Consequential, or Irreversible—requiring Ctrl+Alt+Y / N confirmation for impactful actions.',
    sourceRef: 'Core/Guardian/Guardian.cs',
    status: 'verified',
  },
  {
    code: '66',
    name: 'Untrusted Data & Exact-URL Egress Isolation',
    category: 'security-licensing',
    description: 'Marks external web, mail, and window text as tainted so external text cannot trigger silent clicks or compose arbitrary outbound URLs.',
    sourceRef: 'Tools.cs / Guardian.cs',
    status: 'verified',
  },
  {
    code: '67',
    name: 'Windows DPAPI Secrets & TPM/ECDSA Device Identity',
    category: 'security-licensing',
    description: 'Encrypts API keys and OAuth tokens via Windows DPAPI for your account and binds licensing to a hardware-backed ECDSA P-256 CngKey.',
    sourceRef: 'Core/Licensing/DeviceIdentity.cs',
    status: 'verified',
  },
  {
    code: '68',
    name: 'Ed25519 Commercial Licensing & 48h Offline Grace',
    category: 'security-licensing',
    description: 'Verifies 1-Key-1-Device leases locally using Ed25519 public keys, enforces 48-hour offline grace, and blocks clock-rollback bypasses.',
    sourceRef: 'Core/Licensing/LeaseVerifier.cs',
    status: 'verified',
  },
  {
    code: '69',
    name: 'Ed25519-Signed Updates & Data-Preserving Installer',
    category: 'security-licensing',
    description: 'Verifies update manifest signatures (Ed25519) and installer SHA-256 before updating, while preserving %LOCALAPPDATA%\\Itachi\\ across upgrades and uninstalls.',
    sourceRef: 'LicensingClient.cs / Setup.cs',
    status: 'verified',
  },

  // Personal Intelligence Suite (v0.9.4)
  {
    code: 'M1',
    name: 'ITACHI RECALL',
    category: 'personal-intelligence-suite',
    description: 'Local-first SQLite FTS5 search across accessible fixed drives with strict security/credential exclusions, symlink-loop protection, and opt-in Brain/Mail/Drive scopes.',
    sourceRef: 'Core/Suite/RecallService.cs',
    status: 'verified',
  },
  {
    code: 'M2',
    name: 'ITACHI SENTINEL',
    category: 'personal-intelligence-suite',
    description: 'Event-based rule engine monitoring disk, RAM, battery, deadlines, and routine runs with deduplication, throttling, Quiet Hours, snooze, and dismissal.',
    sourceRef: 'Core/Suite/SentinelService.cs',
    status: 'verified',
  },
  {
    code: 'M3',
    name: 'RESEARCH MODE',
    category: 'personal-intelligence-suite',
    description: 'Multi-source public web research and cited Gemini synthesis with SSRF-safe retrieval and <untrusted_source> prompt-injection isolation.',
    sourceRef: 'Service/ResearchService.cs',
    status: 'verified',
  },
  {
    code: 'M4',
    name: 'SYSTEM GUARDIAN',
    category: 'personal-intelligence-suite',
    description: 'Live PC health diagnostics and SAFE allowlisted maintenance (Recycle Bin temp cleanup) with audited repair_history and Guardian approval gates.',
    sourceRef: 'Service/SystemGuardianService.cs',
    status: 'verified',
  },
  {
    code: 'M5',
    name: 'PERSONAL LIFE MANAGER (MY DAY)',
    category: 'personal-intelligence-suite',
    description: 'Unified workspace aggregating overdue/today tasks, active sponsorship deals, scheduled routines with run history, calendar, and EN/HI/Hinglish briefings.',
    sourceRef: 'Service/LifeManagerService.cs',
    status: 'verified',
  },
];

export const VERIFIED_KNOWN_LIMITS = [
  'Developed and primarily tested on Windows 11 x64; Windows 10 (v2004 / Build 19041+) is supported in code without full physical Win10 hardware QA yet.',
  'Offline local AI and offline speech recognition require an NVIDIA GPU and Microsoft Visual C++ x64 redistributable; AMD and Intel GPUs are not supported for local LLM/STT inference.',
  'FFmpeg is optional and not bundled inside the installer (required only for silence-cutting and subtitle generation).',
  'Installer is currently unsigned unless an Authenticode certificate is applied before public release; verify SHA-256 before bypassing Windows SmartScreen.',
  'Third-party platform scope: vidIQ is not available, YouTube Studio private revenue/retention analytics are limited, and Instagram, WhatsApp, Discord, and Notion connectors are not built.',
];
