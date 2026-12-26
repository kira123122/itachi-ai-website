import { CheckCircle2, KeyRound, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { PRICING_CONFIG } from '../config/pricing';
import { useAuth } from '../context/AuthContext';

export function PricingPage() {
  const { customer } = useAuth();
  return (
    <>
      <PageMeta
        title="Pricing & Licensing — ITACHI AI"
        description="Commercial licensing structure for ITACHI AI. Configurable plan placeholders ready for official pricing publication."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Commercial Licensing</span>
          <h1>Simple, Transparent Plans</h1>
          <p>
            Choose Starter (₹499), Pro (₹699), or Ultimate (₹1,399) for 30 days from first activation — or start with a 7-day Pro Free Trial with no payment method required.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="notice-banner" style={{ marginBottom: 18, justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, borderColor: 'var(--border-strong)' }}>
            {customer ? (
              <>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Signed in as <strong className="mono" style={{ color: 'var(--text-primary)' }}>{customer.email}</strong>. Select any plan to continue to authenticated checkout.
                </span>
                <Link to="/portal" className="btn btn-secondary btn-sm">
                  Open Customer Dashboard
                </Link>
              </>
            ) : (
              <>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Account sign-in is required before purchase so every license is securely bound to your account. Selected plans survive sign-in.
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Link to="/signin" className="btn btn-secondary btn-sm">Sign In</Link>
                  <Link to="/signup" className="btn btn-primary btn-sm">Create Account</Link>
                </div>
              </>
            )}
          </div>
          <div className="notice-banner emerald" style={{ marginBottom: 32 }}>
            <CheckCircle2 size={20} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, width: '100%', alignItems: 'center' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>{PRICING_CONFIG.trial.name} ({PRICING_CONFIG.trial.badge})</strong> — {PRICING_CONFIG.trial.summary}
              </div>
              <Link to="/portal#trial" className="btn btn-primary btn-sm">
                Start 7-Day Free Trial
              </Link>
            </div>
          </div>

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
                      border: '1px solid var(--border-strong)',
                    }}
                  >
                    <div className="display-font" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      {tier.priceInr} <span style={{ fontSize: '0.88rem', fontWeight: 500, color: 'var(--text-muted)' }}>/ 30 days</span>
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      {tier.billingCycle}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{tier.summary}</p>

                  <div>
                    <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--crimson-bright)', marginBottom: 8 }}>
                      RESOURCE LIMITS
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
                      {tier.limitsSummary.map((m) => (
                        <li key={m} style={{ marginBottom: 4 }}>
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
                      to={customer ? `/checkout?plan=${tier.id}` : `/signin?next=${encodeURIComponent(`/checkout?plan=${tier.id}`)}`}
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

          <div className="card" style={{ marginBottom: 36, overflowX: 'auto' }}>
            <SectionHeader
              eyebrow="Plan Comparison"
              title="Feature &amp; Limit Comparison"
              description="Compare Starter, Pro, Ultimate, and the 7-day Pro Free Trial side by side."
            />
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', minWidth: 640 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                  <th style={{ padding: '10px 12px' }}>Capability / Limit</th>
                  <th style={{ padding: '10px 12px' }}>Starter (₹499)</th>
                  <th style={{ padding: '10px 12px', color: 'var(--crimson-bright)' }}>Pro (₹699)</th>
                  <th style={{ padding: '10px 12px' }}>Ultimate (₹1,399)</th>
                  <th style={{ padding: '10px 12px' }}>7-Day Trial (₹0)</th>
                </tr>
              </thead>
              <tbody>
                {PRICING_CONFIG.comparisonRows.map((row) => (
                  <tr key={row.label} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '10px 12px', color: 'var(--text-primary)', fontWeight: 500 }}>{row.label}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--text-secondary)' }}>{row.starter}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--text-primary)', fontWeight: 600 }}>{row.pro}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--text-secondary)' }}>{row.ultimate}</td>
                    <td style={{ padding: '10px 12px', color: 'var(--text-muted)' }}>{row.trial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
