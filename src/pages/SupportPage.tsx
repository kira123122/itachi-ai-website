import { useState } from 'react';
import { AlertCircle, Bug, ChevronDown, LifeBuoy, Mail, Wrench } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';
import { SITE_CONFIG } from '../config/site';
import { SUPPORT_DATA } from '../config/support';

export function SupportPage() {
  const [openFaq, setOpenFaq] = useState<string | null>(SUPPORT_DATA.faqs[0].id);
  const [faqFilter, setFaqFilter] = useState<string>('All');

  const categories = ['All', 'Installation', 'Licensing', 'AI & Models', 'Privacy & Security'];
  const visibleFaqs = SUPPORT_DATA.faqs.filter((f) => faqFilter === 'All' || f.category === faqFilter);

  return (
    <>
      <PageMeta
        title="Support & FAQ — ITACHI AI"
        description="Frequently asked questions, installation and SmartScreen troubleshooting, bug reporting checklist, and official support channels for ITACHI AI."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Customer Help Center</span>
          <h1>Support &amp; Troubleshooting</h1>
          <p>
            Answers for installation, SmartScreen hash verification, AI provider setup, commercial licensing, and safe bug reporting.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* FAQ Section */}
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Filter by topic or expand any question below."
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`eye-state-btn ${faqFilter === cat ? 'active' : ''}`}
                onClick={() => setFaqFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 56 }}>
            {visibleFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    style={{
                      width: '100%',
                      padding: '18px 22px',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--crimson-bright)', display: 'block', marginBottom: 4 }}>
                        {faq.category}
                      </span>
                      <span style={{ fontWeight: 700, fontSize: '1rem' }}>{faq.question}</span>
                    </div>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 200ms ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '0 22px 20px',
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                        borderTop: '1px solid var(--border-subtle)',
                        paddingTop: 14,
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Troubleshooting & Bug Reporting */}
          <div className="grid-2" style={{ marginBottom: 48 }}>
            <div className="card">
              <SectionHeader eyebrow="Diagnostics" title="Installation Troubleshooting" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {SUPPORT_DATA.troubleshootingSteps.map((step) => (
                  <div
                    key={step.title}
                    style={{
                      paddingBottom: 14,
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 4 }}>
                      <Wrench size={15} color="var(--crimson-bright)" />
                      {step.title}
                    </div>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card card-crimson">
              <SectionHeader eyebrow="Issue Intake" title="Bug Reporting Guidance" />
              <p style={{ color: 'var(--text-secondary)', marginTop: 0, fontSize: '0.93rem' }}>
                Before submitting an issue or contacting support, gather these details—and verify no secrets are included:
              </p>
              <ul style={{ margin: '0 0 18px', paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {SUPPORT_DATA.bugReportChecklist.map((item) => (
                  <li key={item} style={{ marginBottom: 8 }}>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="notice-banner amber" style={{ fontSize: '0.85rem' }}>
                <Bug size={17} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ color: 'var(--text-secondary)' }}>
                  You can also submit sanitized diagnostic reports directly inside the app via{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>Settings -&gt; Feedback</strong> (requires enabling Manual problem reports in Settings -&gt; Privacy).
                </span>
              </div>
            </div>
          </div>

          {/* Configurable Contact & Official Support Channels */}
          <div className="card">
            <SectionHeader
              eyebrow="Contact & Channels"
              title="Official Support Channels"
              description="Channel URLs and contact addresses are centralized in src/config/site.ts so no unverified emails or social handles are published."
            />

            <div className="grid-3">
              {SITE_CONFIG.supportChannels.map((channel) => (
                <div
                  key={channel.id}
                  style={{
                    padding: 18,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-strong)',
                    background: 'rgba(255,255,255,0.02)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    {channel.id === 'support-email' ? (
                      <Mail size={16} color="var(--crimson-bright)" />
                    ) : (
                      <LifeBuoy size={16} color="var(--crimson-bright)" />
                    )}
                    <strong style={{ fontSize: '0.96rem' }}>{channel.label}</strong>
                  </div>

                  {channel.configuredUrl ? (
                    <a
                      href={channel.configuredUrl}
                      className="mono"
                      style={{ color: 'var(--crimson-bright)', fontSize: '0.84rem', wordBreak: 'break-all' }}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {channel.valuePlaceholder}
                    </a>
                  ) : (
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.78rem',
                        color: '#fbbf24',
                        background: 'var(--amber-soft)',
                        padding: '6px 9px',
                        borderRadius: 6,
                        marginBottom: 8,
                        wordBreak: 'break-word',
                      }}
                    >
                      {channel.valuePlaceholder}
                    </div>
                  )}

                  <p style={{ margin: '8px 0 0', fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                    <AlertCircle size={12} style={{ display: 'inline', marginRight: 5 }} />
                    {channel.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
