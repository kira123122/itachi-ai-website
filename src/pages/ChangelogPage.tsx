import { useState } from 'react';
import { Bug, PlusCircle, ShieldAlert, Sparkles, Wrench } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { CHANGELOG_ENTRIES } from '../config/changelog';

type ChangeFilter = 'all' | 'featuresAdded' | 'improvements' | 'bugFixes' | 'securityUpdates';

export function ChangelogPage() {
  const [filter, setFilter] = useState<ChangeFilter>('all');

  const filterOptions: { id: ChangeFilter; label: string }[] = [
    { id: 'all', label: 'All Changes' },
    { id: 'featuresAdded', label: 'Features Added' },
    { id: 'improvements', label: 'Improvements' },
    { id: 'bugFixes', label: 'Bug Fixes' },
    { id: 'securityUpdates', label: 'Security Updates' },
  ];

  return (
    <>
      <PageMeta
        title="Changelog — ITACHI AI Release History"
        description="Verified release notes, features added, improvements, bug fixes, and security updates for ITACHI AI starting with v0.9.4."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Release History</span>
          <h1>Changelog</h1>
          <p>
            Structured, automation-ready release history beginning with verified v0.9.4. New versions publish cleanly by appending an entry to <code className="mono">src/config/changelog.ts</code>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`eye-state-btn ${filter === opt.id ? 'active' : ''}`}
                onClick={() => setFilter(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {CHANGELOG_ENTRIES.map((entry, idx) => {
              const showFeatures = (filter === 'all' || filter === 'featuresAdded') && entry.featuresAdded.length > 0;
              const showImprovements = (filter === 'all' || filter === 'improvements') && entry.improvements.length > 0;
              const showBugs = (filter === 'all' || filter === 'bugFixes') && entry.bugFixes.length > 0;
              const showSecurity = (filter === 'all' || filter === 'securityUpdates') && entry.securityUpdates.length > 0;

              if (!showFeatures && !showImprovements && !showBugs && !showSecurity) {
                return null;
              }

              return (
                <Reveal key={entry.version} delayMs={idx * 50}>
                  <article
                    className={`card ${entry.status === 'verified-current' ? 'card-crimson' : ''}`}
                    style={{ padding: 28 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                        marginBottom: 14,
                        paddingBottom: 14,
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                        <h2 className="display-font" style={{ margin: 0, fontSize: '1.5rem' }}>
                          v{entry.version} — {entry.codename}
                        </h2>
                        {entry.status === 'verified-current' && (
                          <span className="badge badge-crimson">
                            <Sparkles size={11} />
                            Current Release
                          </span>
                        )}
                      </div>
                      <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                        {entry.releaseDate}
                      </span>
                    </div>

                    <p style={{ color: 'var(--text-secondary)', margin: '0 0 22px', fontSize: '1rem' }}>
                      {entry.summary}
                    </p>

                    <div className="grid-2">
                      {showFeatures && (
                        <div className="card" style={{ background: 'rgba(255,255,255,0.015)', padding: 18 }}>
                          <h3
                            className="display-font"
                            style={{
                              margin: '0 0 10px',
                              fontSize: '0.96rem',
                              color: 'var(--crimson-bright)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                            }}
                          >
                            <PlusCircle size={16} />
                            Features Added
                          </h3>
                          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.89rem' }}>
                            {entry.featuresAdded.map((item) => (
                              <li key={item} style={{ marginBottom: 6 }}>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {showImprovements && (
                        <div className="card" style={{ background: 'rgba(255,255,255,0.015)', padding: 18 }}>
                          <h3
                            className="display-font"
                            style={{
                              margin: '0 0 10px',
                              fontSize: '0.96rem',
                              color: '#60a5fa',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                            }}
                          >
                            <Wrench size={16} />
                            Improvements
                          </h3>
                          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.89rem' }}>
                            {entry.improvements.map((item) => (
                              <li key={item} style={{ marginBottom: 6 }}>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {showBugs && (
                        <div className="card" style={{ background: 'rgba(255,255,255,0.015)', padding: 18 }}>
                          <h3
                            className="display-font"
                            style={{
                              margin: '0 0 10px',
                              fontSize: '0.96rem',
                              color: '#fbbf24',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                            }}
                          >
                            <Bug size={16} />
                            Bug Fixes
                          </h3>
                          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.89rem' }}>
                            {entry.bugFixes.map((item) => (
                              <li key={item} style={{ marginBottom: 6 }}>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {showSecurity && (
                        <div className="card" style={{ background: 'rgba(255,255,255,0.015)', padding: 18 }}>
                          <h3
                            className="display-font"
                            style={{
                              margin: '0 0 10px',
                              fontSize: '0.96rem',
                              color: '#4ade80',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 8,
                            }}
                          >
                            <ShieldAlert size={16} />
                            Security Updates
                          </h3>
                          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.89rem' }}>
                            {entry.securityUpdates.map((item) => (
                              <li key={item} style={{ marginBottom: 6 }}>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
