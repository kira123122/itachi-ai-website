import { Database, EyeOff, FileCheck2, HardDrive, KeyRound, Lock, ShieldCheck, ToggleLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

const SECURITY_PILLARS = [
  {
    icon: Database,
    title: 'Local-First Recall & Strict Exclusions',
    badge: '100% On-Device Index',
    summary:
      'All indexed file metadata and SQLite FTS5 search text stay exclusively inside %LOCALAPPDATA%\\Itachi\\data\\itachi.db. Raw local file indexes are never uploaded to Drex Intelligence or third parties.',
    points: [
      'Automatically skips Windows, Program Files, AppData, browser cookie/login/token stores, node_modules, bin, obj, and $Recycle.Bin.',
      'Blocks indexing of credential and secret file types including .env, .pem, .key, .pfx, and .kdbx.',
      'Ignores all FileAttributes.ReparsePoint (symlinks and directory junctions) to prevent infinite traversal loops.',
      'Local drive indexing never grants permission to index Gmail, Google Drive, or cloud accounts.',
    ],
  },
  {
    icon: KeyRound,
    title: 'Windows DPAPI Secret Storage & Device Identity',
    badge: 'OS-Level Encryption',
    summary:
      'Your AI API keys and OAuth tokens are encrypted using Windows Data Protection API (DPAPI) scoped to your Windows user account inside local secret storage.',
    points: [
      'Secrets are never written to logs, plaintext settings, source files, or SQLite memory tables.',
      'Each API key is transmitted only over TLS directly to the AI service you configured.',
      'Google OAuth sign-in opens in your own browser on Google’s page; ITACHI never asks for your Google password.',
      'Device licensing identity uses a hardware-backed ECDSA P-256 key (TPM-backed CngKey with DPAPI fallback).',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Guardian 4-Tier Permission System',
    badge: 'Action Governance',
    summary:
      'Every tool invocation is evaluated by GuardianService across four explicit risk tiers before execution, paired with a global emergency stop.',
    points: [
      'Read & Reversible actions are isolated from Consequential and Irreversible actions (send mail, publish, spend, permanent delete).',
      'Prompt-injection isolation wraps retrieved web pages (<untrusted_source>), emails, and external window text as untrusted data—never instructions.',
      'Exact-URL egress protection prevents untrusted content from smuggling private text inside fabricated outbound links.',
      'Global Emergency Stop (Ctrl+Alt+End, "ITACHI STOP!", or Tray Emergency Stop) immediately halts automation and releases all held modifier keys.',
    ],
  },
  {
    icon: ToggleLeft,
    title: 'Default-OFF Opt-In Telemetry & Consent Rights',
    badge: '4 Independent Switches',
    summary:
      'All Drex Intelligence external sharing is OFF by default. Enabling one consent option never silently activates another.',
    points: [
      '1. Basic usage analytics: anonymous feature category, success/failure, sanitized error code, duration, broad OS, and app version—no chats or keys.',
      '2. Sanitized crash diagnostics: exception type and redacted stack traces (user paths, keys, tokens, and emails stripped locally).',
      '3. Manual problem reports: user-reviewed bug submissions with full preview before sending.',
      '4. Selected training examples: explicitly user-submitted examples entering manual review—never scraped passively.',
    ],
  },
  {
    icon: EyeOff,
    title: 'Cloud Data Consent & Withdrawal',
    badge: 'User Control',
    summary:
      'You control what leaves your PC at all times—both for AI inference and optional diagnostics.',
    points: [
      'Connecting an online AI sends your active question and relevant context only to the provider you chose.',
      'Mail, local memory, and imported chat history are kept isolated from online AI requests unless you explicitly toggle permission.',
      'Withdraw Consent in Settings -> Privacy disables all 4 telemetry flags immediately and purges any queued local events (bounded at 200).',
      'Request Cloud Deletion removes telemetry, crash reports, feedback, and submitted examples associated with your random Installation ID.',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Ed25519-Signed Updates & Data Preservation',
    badge: 'Cryptographic Integrity',
    summary:
      'Software updates are cryptographically verified prior to execution, and customer data is preserved across upgrades and uninstalls.',
    points: [
      'Update manifests are signed with Ed25519 and verified locally against the public verification key before download begins.',
      'Downloaded installers must pass HTTPS enforcement and exact SHA-256 checksum verification prior to running.',
      'Upgrading replaces application binaries in %LOCALAPPDATA%\\Programs\\ITACHI while preserving %LOCALAPPDATA%\\Itachi\\ (DPAPI keys, signed license lease, device identity, Recall DB, and memory).',
      'Uninstalling preserves customer data by default unless the explicit delete-all option is selected.',
    ],
  },
];

export function SecurityPrivacyPage() {
  return (
    <>
      <PageMeta
        title="Security & Privacy — ITACHI AI"
        description="How ITACHI AI protects your Windows PC: local-first Recall, Windows DPAPI secret storage, Guardian permissions, opt-in telemetry, Ed25519-signed updates, and customer data preservation."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Trust &amp; Architecture</span>
          <h1>Security &amp; Privacy</h1>
          <p>
            Accurate, transparent breakdown of how ITACHI AI v0.9.4 protects local files, credentials, automation boundaries, software updates, and optional cloud consent.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: 42 }}>
            {SECURITY_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 45}>
                  <article className="card card-interactive" style={{ height: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 14,
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          display: 'grid',
                          placeItems: 'center',
                          background: 'rgba(34, 197, 94, 0.12)',
                          border: '1px solid rgba(34, 197, 94, 0.35)',
                          color: '#4ade80',
                        }}
                      >
                        <Icon size={19} />
                      </div>
                      <span className="badge badge-emerald">{item.badge}</span>
                    </div>

                    <h2 className="display-font" style={{ margin: '0 0 10px', fontSize: '1.22rem' }}>
                      {item.title}
                    </h2>
                    <p style={{ margin: '0 0 14px', color: 'var(--text-primary)', fontSize: '0.94rem' }}>
                      {item.summary}
                    </p>
                    <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.89rem' }}>
                      {item.points.map((pt) => (
                        <li key={pt} style={{ marginBottom: 6 }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Guardian Risk Table & Protected Boundaries */}
          <div className="card card-crimson">
            <SectionHeader
              eyebrow="Guardian Policy"
              title="What Can Run Automatically vs. What Asks First"
              description="Protected areas—including games in focus, Windows lock/sign-in screens, UAC prompts, and ITACHI's own approval dialogs—are never automated."
            />

            <div className="data-table-wrap" style={{ marginBottom: 22 }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Action Tier</th>
                    <th>Examples</th>
                    <th>Behavior</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ color: '#4ade80', fontWeight: 600 }}>Read</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Read tasks, local Recall query, system metrics, public webpage lookup</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Runs immediately; external text marked tainted</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ color: '#60a5fa', fontWeight: 600 }}>Reversible</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Add task, open app, organize folder with undo, Recycle Bin temp cleanup</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Runs under Guardian policy and logs repair/action history</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ color: '#fbbf24', fontWeight: 600 }}>Consequential</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Click/type in apps, close windows, terminate processes, Gmail filters</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Asks approval unless directly requested in safe context without untrusted taint</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ color: 'var(--crimson-bright)', fontWeight: 600 }}>Irreversible</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Permanent delete, shell commands, arbitrary external actions</td>
                    <td style={{ color: 'var(--text-secondary)' }}>Always requires explicit user approval (Ctrl+Alt+Y) and is blocked in learned skills</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Lock size={15} color="var(--crimson-bright)" />
                Zero keylogging &amp; zero secret screen recording in Sentinel
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <HardDrive size={15} color="var(--emerald)" />
                Customer data preserved in %LOCALAPPDATA%\Itachi\ across upgrades
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
