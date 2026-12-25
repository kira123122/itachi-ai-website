import { AlertTriangle, CheckCircle2, Download, ExternalLink, HardDrive, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CodeCopyBlock } from '../components/CodeCopyBlock';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { getReleaseLinks, RELEASE_METADATA } from '../config/release';

export function DownloadPage() {
  const links = getReleaseLinks();
  const psVerifyCommand = `Get-FileHash .\\${RELEASE_METADATA.installerFileName} -Algorithm SHA256`;

  return (
    <>
      <PageMeta
        title={`Download ITACHI AI ${RELEASE_METADATA.tagName} for Windows`}
        description={`Download ITACHI AI ${RELEASE_METADATA.tagName} (${RELEASE_METADATA.installerFileName}, ${RELEASE_METADATA.installerSizeLabel}). Includes verified SHA-256 checksum, Windows system requirements, and update guide.`}
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Official Windows Distribution</span>
          <h1>Download ITACHI AI {RELEASE_METADATA.tagName}</h1>
          <p>
            Self-contained Windows x64 installer ({RELEASE_METADATA.installerSizeLabel} download,{' '}
            {RELEASE_METADATA.installedSizeLabel} installed). Distributed via the{' '}
            <code className="mono">{RELEASE_METADATA.releaseRepoName}</code> GitHub Releases repository to stay lightweight on Cloudflare Pages Free.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Release Card */}
          <div className="card card-crimson" style={{ padding: 30, marginBottom: 28 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 24,
              }}
            >
              <div style={{ maxWidth: 650 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  <span className="badge badge-crimson">Version {RELEASE_METADATA.version}</span>
                  <span className="badge badge-emerald">
                    <CheckCircle2 size={12} />
                    Released {RELEASE_METADATA.releaseDateDisplay}
                  </span>
                  <span className="badge">{RELEASE_METADATA.installerSizeLabel}</span>
                </div>
                <h2 className="display-font" style={{ margin: '0 0 8px', fontSize: '1.65rem' }}>
                  {RELEASE_METADATA.installerFileName} — {RELEASE_METADATA.releaseTitle}
                </h2>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 14px' }}>
                  Built UTC: <code className="mono">{RELEASE_METADATA.buildTimestampUtc}</code>. No separate .NET runtime or administrator privileges required.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 260 }}>
                {links.isConfigured && links.installerDownloadUrl ? (
                  <>
                    <a
                      href={links.installerDownloadUrl}
                      className="btn btn-primary"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Download size={17} />
                      Download {RELEASE_METADATA.installerFileName}
                    </a>
                    {links.releaseTagUrl && (
                      <a
                        href={links.releaseTagUrl}
                        className="btn btn-secondary btn-sm"
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Release on GitHub
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </>
                ) : (
                  <div
                    className="notice-banner amber"
                    style={{ flexDirection: 'column', gap: 8, padding: 14, maxWidth: 340 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.9rem' }}>
                      <AlertTriangle size={16} color="var(--amber)" />
                      Release URL Pending Owner Configuration
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Set <code className="mono">githubOwner</code> in <code className="mono">src/config/release.ts</code> to activate the live <code className="mono">{RELEASE_METADATA.releaseRepoName}</code> link. Expected pattern:
                    </p>
                    <code className="mono" style={{ fontSize: '0.73rem', wordBreak: 'break-all', color: '#fbbf24' }}>
                      {links.expectedTemplateUrl}
                    </code>
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginTop: 22 }} className="grid-2">
              <CodeCopyBlock label="Verified SHA-256 Checksum" code={RELEASE_METADATA.sha256} />
              <CodeCopyBlock label="PowerShell Verification Command" code={psVerifyCommand} />
            </div>
          </div>

          {/* System Requirements & Runtime Notes */}
          <div className="grid-2" style={{ marginBottom: 42 }}>
            <div className="card">
              <SectionHeader
                eyebrow="System Requirements"
                title="Windows Hardware & OS"
                description="Verified baseline requirements for ITACHI AI v0.9.4."
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {RELEASE_METADATA.systemRequirements.map((req) => (
                  <div
                    key={req.label}
                    style={{
                      paddingBottom: 12,
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--crimson-bright)' }}>
                      {req.label}
                    </div>
                    <div style={{ fontWeight: 700, margin: '2px 0' }}>{req.requirement}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{req.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <SectionHeader
                eyebrow="Runtime & Packaging"
                title="What’s Included"
                description="Clean, self-contained installation with zero bundled owner or test tooling."
              />
              <ul style={{ margin: '0 0 20px', paddingLeft: 18, color: 'var(--text-secondary)' }}>
                {RELEASE_METADATA.runtimeNotes.map((note) => (
                  <li key={note} style={{ marginBottom: 10 }}>
                    {note}
                  </li>
                ))}
              </ul>
              <div className="notice-banner emerald" style={{ fontSize: '0.88rem' }}>
                <ShieldCheck size={18} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ color: 'var(--text-secondary)' }}>
                  Cloudflare Pages Free enforces a 25 MiB asset limit, so the 92 MB installer is never stored in static website assets and always stays on GitHub Releases.
                </span>
              </div>
            </div>
          </div>

          {/* Installation & Update Instructions */}
          <div className="grid-2">
            <div className="card">
              <SectionHeader eyebrow="Step-by-Step" title="Installation Instructions" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {RELEASE_METADATA.installSteps.map((s) => (
                  <div key={s.step} style={{ display: 'flex', gap: 14 }}>
                    <span
                      className="mono"
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        background: 'rgba(225, 29, 72, 0.16)',
                        border: '1px solid var(--border-crimson)',
                        color: 'var(--crimson-bright)',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                      }}
                    >
                      {s.step}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, marginBottom: 2 }}>{s.title}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{s.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <SectionHeader eyebrow="Safe Upgrades" title="Update & Data Preservation" />
              <ul style={{ margin: '0 0 22px', paddingLeft: 18, color: 'var(--text-secondary)' }}>
                {RELEASE_METADATA.updateNotes.map((note) => (
                  <li key={note} style={{ marginBottom: 12 }}>
                    {note}
                  </li>
                ))}
              </ul>
              <div className="notice-banner" style={{ fontSize: '0.88rem' }}>
                <HardDrive size={18} color="var(--crimson-bright)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ color: 'var(--text-secondary)' }}>
                  Want to read how signed updates and DPAPI secrets protect your machine?{' '}
                  <Link to="/security" style={{ color: 'var(--crimson-bright)', textDecoration: 'underline' }}>
                    Read Security &amp; Privacy
                  </Link>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
