import { CheckCircle2, KeyRound, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { PRICING_CONFIG } from '../config/pricing';

export function PricingPage() {
  return (
    <>
      <PageMeta
        title="Pricing & Licensing — ITACHI AI"
        description="Commercial licensing structure for ITACHI AI. Configurable plan placeholders ready for official pricing publication."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Commercial Licensing</span>
          <h1>Pricing &amp; License Plans</h1>
          <p>
            Prepared for integration with ITACHI AI’s commercial licensing architecture. Plan prices and checkout destinations are held as configurable placeholders until officially published.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {!PRICING_CONFIG.isPricingConfigured && (
            <div className="notice-banner emerald" style={{ marginBottom: 32 }}>
              <CheckCircle2 size={20} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, width: '100%', alignItems: 'center' }}>
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>ITACHI AI — 30-Day License: ₹500 INR</strong> (Serverless UPI Checkout ready; active once <code className="mono">CHECKOUT_ENABLED</code> is enabled after final verification).
                </div>
                <Link to="/checkout" className="btn btn-primary btn-sm">
                  Go to Checkout
                </Link>
              </div>
            </div>
          )}

          <div className="grid-3" style={{ marginBottom: 48 }}>
            {PRICING_CONFIG.tiers.map((tier, idx) => (
              <Reveal key={tier.id} delayMs={idx * 55}>
                <article
                  className={`card ${tier.isHighlighted ? 'card-crimson' : ''}`}
                  style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <h2 className="display-font" style={{ margin: 0, fontSize: '1.3rem' }}>
                      {tier.name}
                    </h2>
                    <span className={`badge ${tier.isHighlighted ? 'badge-crimson' : ''}`}>{tier.badge}</span>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>{tier.audience}</p>

                  <div
                    style={{
                      padding: '14px 16px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px dashed var(--border-strong)',
                    }}
                  >
                    <div className="display-font" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fbbf24' }}>
                      {tier.pricePlaceholder}
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      {tier.billingCyclePlaceholder}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{tier.summary}</p>

                  <div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--crimson-bright)', marginBottom: 8 }}>
                      LICENSE MECHANICS
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      {tier.licenseMechanics.map((m) => (
                        <li key={m} style={{ marginBottom: 5 }}>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--emerald)', marginBottom: 8 }}>
                      INCLUDED CAPABILITIES
                    </div>
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {tier.includedCapabilities.map((cap) => (
                        <li
                          key={cap}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 8,
                            fontSize: '0.88rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <CheckCircle2 size={15} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 3 }} />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                    <Link
                      to={tier.id === 'evaluation' ? '/support' : '/download'}
                      className={`btn ${tier.isHighlighted ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ width: '100%' }}
                    >
                      <KeyRound size={15} />
                      {tier.ctaLabel}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="card">
            <SectionHeader
              eyebrow="Licensing Architecture"
              title="How ITACHI AI Commercial Licensing Works"
              description="Zero AI token markup and clean separation between public website assets and licensing infrastructure."
            />
            <div className="grid-2">
              {PRICING_CONFIG.licensingArchitectureSummary.map((point) => (
                <div
                  key={point}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    padding: 14,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    background: 'rgba(255,255,255,0.015)',
                  }}
                >
                  <ShieldCheck size={18} color="var(--crimson-bright)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
