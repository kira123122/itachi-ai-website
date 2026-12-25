import { BookOpen } from 'lucide-react';
import { CodeCopyBlock } from '../components/CodeCopyBlock';
import { PageMeta } from '../components/PageMeta';
import { DOCUMENTATION_SECTIONS } from '../config/docs';

export function DocumentationPage() {
  return (
    <>
      <PageMeta
        title="Documentation — ITACHI AI User & Setup Guide"
        description="Official documentation for ITACHI AI v0.9.4: installation, hotkeys, voice controls, AI providers, offline models, Personal Intelligence Suite, and connectors."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Documentation</span>
          <h1>ITACHI AI User &amp; Setup Guide</h1>
          <p>
            Practical guides for installing, verifying, configuring AI providers, operating the five v0.9.4 intelligence modules, and connecting external tools safely.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="docs-layout">
            {/* Sticky Section Nav */}
            <aside className="docs-sidebar">
              <div className="card" style={{ padding: 18 }}>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.74rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--crimson-bright)',
                    marginBottom: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <BookOpen size={14} />
                  Contents
                </div>
                <nav aria-label="Documentation sections" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {DOCUMENTATION_SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="nav-link"
                      style={{ padding: '7px 10px', fontSize: '0.88rem' }}
                    >
                      {sec.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Documentation Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {DOCUMENTATION_SECTIONS.map((sec) => (
                <section key={sec.id} id={sec.id} className="card" style={{ padding: 28, scrollMarginTop: 94 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <h2 className="display-font" style={{ margin: 0, fontSize: '1.45rem' }}>
                      {sec.title}
                    </h2>
                    {sec.badge && <span className="badge badge-crimson">{sec.badge}</span>}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', margin: '10px 0 22px' }}>{sec.summary}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                    {sec.blocks.map((block) => (
                      <div key={block.heading}>
                        <h3 className="display-font" style={{ margin: '0 0 10px', fontSize: '1.08rem', color: 'var(--text-primary)' }}>
                          {block.heading}
                        </h3>
                        {block.paragraphs?.map((p) => (
                          <p key={p} style={{ color: 'var(--text-secondary)', margin: '0 0 12px', fontSize: '0.94rem' }}>
                            {p}
                          </p>
                        ))}
                        {block.bullets && (
                          <ul style={{ margin: '0 0 12px', paddingLeft: 20, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                            {block.bullets.map((b) => (
                              <li key={b} style={{ marginBottom: 6 }}>
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                        {block.code && <CodeCopyBlock label={block.code.label} code={block.code.content} />}
                        {block.table && (
                          <div className="data-table-wrap">
                            <table className="data-table">
                              <thead>
                                <tr>
                                  {block.table.headers.map((h) => (
                                    <th key={h}>{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {block.table.rows.map((row, idx) => (
                                  <tr key={idx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={cIdx === 0 ? 'mono' : undefined}
                                        style={
                                          cIdx === 0
                                            ? { color: 'var(--crimson-bright)', fontWeight: 600, whiteSpace: 'nowrap' }
                                            : { color: 'var(--text-secondary)' }
                                        }
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .docs-layout {
          display: grid;
          grid-template-columns: 270px 1fr;
          gap: 28px;
          align-items: start;
        }
        .docs-sidebar {
          position: sticky;
          top: 94px;
        }
        @media (max-width: 960px) {
          .docs-layout {
            grid-template-columns: 1fr;
          }
          .docs-sidebar {
            position: static;
          }
        }
      `}</style>
    </>
  );
}
