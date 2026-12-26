import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import QRCode from 'qrcode';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  Download,
  KeyRound,
  LayoutDashboard,
  RefreshCw,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { RELEASE_METADATA } from '../config/release';
import { PRICING_CONFIG } from '../config/pricing';
import { LICENSING_API_URL, useAuth } from '../context/AuthContext';

interface CheckoutPlanOption {
  plan_id: 'starter' | 'pro' | 'ultimate';
  product_id: string;
  name: string;
  tagline: string;
  duration_days: number;
  base_amount_paise: number;
  price_inr: number;
}

interface CheckoutConfig {
  checkout_enabled: boolean;
  product: {
    id: string;
    plan_id?: string;
    name: string;
    duration_days: number;
    base_amount_paise: number;
    currency: string;
  };
  plans?: CheckoutPlanOption[];
}

interface OrderState {
  order_id: string;
  status: string;
  is_complimentary: boolean;
  base_amount_paise: number;
  discount_paise: number;
  final_amount_paise: number;
  upi_uri?: string;
  expires_at?: string;
  claim_token?: string;
}

interface ClaimedLicense {
  order_id: string;
  product_name: string;
  duration_days: number;
  payment_reference: string;
  license_key: string;
}

function formatInr(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}

export function CheckoutPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { customer, loading: authLoading, refreshSession } = useAuth();
  const initialPlan = (['starter', 'pro', 'ultimate'].includes((searchParams.get('plan') || '').toLowerCase())
    ? (searchParams.get('plan') || '').toLowerCase()
    : 'pro') as 'starter' | 'pro' | 'ultimate';
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | 'ultimate'>(initialPlan);
  const [config, setConfig] = useState<CheckoutConfig | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [configError, setConfigError] = useState('');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [discountCode, setDiscountCode] = useState('');
  const [consent, setConsent] = useState(false);

  const [quote, setQuote] = useState<{
    base_amount_paise: number;
    discount_paise: number;
    final_amount_paise: number;
    is_complimentary: boolean;
  } | null>(null);
  const [quoteMessage, setQuoteMessage] = useState('');

  const [order, setOrder] = useState<OrderState | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [utr, setUtr] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{ kind: 'emerald' | 'amber' | 'crimson'; text: string } | null>(null);
  const [claimed, setClaimed] = useState<ClaimedLicense | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);

  useEffect(() => {
    if (!authLoading && !customer) {
      const returnTo = `/checkout?plan=${selectedPlan}`;
      navigate(`/signin?next=${encodeURIComponent(returnTo)}`, { replace: true });
    }
  }, [authLoading, customer, navigate, selectedPlan]);

  useEffect(() => {
    if (customer) {
      setEmail(customer.email);
      setFullName((prev) => prev || customer.name || '');
      if (customer.phone) setPhone((prev) => prev || customer.phone || '');
    }
  }, [customer]);

  useEffect(() => {
    let active = true;
    fetch(`${LICENSING_API_URL}/v1/checkout/config`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (data?.ok) {
          setConfig(data);
        } else {
          setConfigError('Unable to load checkout configuration.');
        }
      })
      .catch(() => {
        if (active) setConfigError('Checkout service is currently unreachable.');
      })
      .finally(() => {
        if (active) setLoadingConfig(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!order?.upi_uri) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(order.upi_uri, {
      width: 260,
      margin: 2,
      color: { dark: '#07080a', light: '#ffffff' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [order?.upi_uri]);

  async function handleApplyDiscount() {
    setQuoteMessage('');
    if (!discountCode.trim()) {
      setQuote(null);
      return;
    }
    try {
      const res = await fetch(`${LICENSING_API_URL}/v1/checkout/quote`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ plan_id: selectedPlan, discount_code: discountCode.trim(), email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setQuote(null);
        setQuoteMessage(data.message || 'Invalid discount code.');
        return;
      }
      setQuote(data);
      setQuoteMessage(
        data.discount_paise > 0
          ? `Discount applied: -${formatInr(data.discount_paise)} (Payable: ${formatInr(data.final_amount_paise)})`
          : 'No discount applied.'
      );
    } catch {
      setQuoteMessage('Could not validate discount code.');
    }
  }

  async function claimLicense(orderId: string, claimToken: string) {
    const res = await fetch(`${LICENSING_API_URL}/v1/checkout/orders/${encodeURIComponent(orderId)}/claim`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ claim_token: claimToken }),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setClaimed(data);
      void refreshSession();
      setStatusBanner({
        kind: 'emerald',
        text: 'Payment confirmed and Ed25519 license generated. Save your license key below.',
      });
    } else {
      setStatusBanner({
        kind: 'amber',
        text: data.message || 'License issued, but retrieval failed. Please contact support with your Order ID.',
      });
    }
  }

  async function handleCreateOrder(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setStatusBanner(null);
    setSubmitting(true);
    try {
      const res = await fetch(`${LICENSING_API_URL}/v1/checkout/orders`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          plan_id: selectedPlan,
          full_name: fullName.trim(),
          email: (customer?.email || email).trim(),
          phone: phone.trim(),
          discount_code: discountCode.trim() || undefined,
          consent,
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        navigate(`/signin?next=${encodeURIComponent(`/checkout?plan=${selectedPlan}`)}`, { replace: true });
        return;
      }
      if (!res.ok || !data.ok) {
        setStatusBanner({ kind: 'crimson', text: data.message || 'Could not create order.' });
        return;
      }
      setOrder(data);
      if (data.is_complimentary && data.claim_token) {
        await claimLicense(data.order_id, data.claim_token);
      }
    } catch {
      setStatusBanner({ kind: 'crimson', text: 'Network error while creating order.' });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyUtr(e: React.FormEvent) {
    e.preventDefault();
    if (!order || verifying) return;
    setStatusBanner(null);
    setVerifying(true);
    try {
      const res = await fetch(
        `${LICENSING_API_URL}/v1/checkout/orders/${encodeURIComponent(order.order_id)}/verify`,
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ utr: utr.trim() }),
        }
      );
      const data = await res.json();
      if (data.ok && data.outcome === 'verified' && data.claim_token) {
        await claimLicense(order.order_id, data.claim_token);
        return;
      }
      const kind = data.outcome === 'pending' || data.outcome === 'mailbox_error' ? 'amber' : 'crimson';
      setStatusBanner({
        kind,
        text: data.message || 'Verification did not complete yet. Your order is preserved.',
      });
    } catch {
      setStatusBanner({
        kind: 'amber',
        text: 'Network interruption while verifying UTR. Your order is preserved; please retry.',
      });
    } finally {
      setVerifying(false);
    }
  }

  async function copyLicenseKey() {
    if (!claimed?.license_key) return;
    try {
      await navigator.clipboard.writeText(claimed.license_key);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 1800);
    } catch {
      setCopiedKey(false);
    }
  }

  return (
    <>
      <PageMeta
        title="Authenticated Checkout — ITACHI AI"
        description="Serverless UPI checkout and automatic Ed25519 license delivery for ITACHI AI."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Authenticated UPI Checkout</span>
          <h1>Complete Your ITACHI AI Purchase</h1>
          <p>
            30 days starting on first activation · 1-Key-1-Device binding · Verified serverlessly via Cloudflare Python Workers &amp; FamPay Gmail IMAP.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          {(authLoading || !customer) ? (
            <div className="card">Verifying customer session...</div>
          ) : (
          <>
          {customer && (
            <div className="notice-banner emerald" style={{ marginBottom: 20, justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <span>
                Signed in as <strong className="mono">{customer.email}</strong> — license will be linked directly to your account.
              </span>
              <Link to="/pricing" className="link-btn" style={{ fontSize: '0.84rem' }}>
                <ArrowLeft size={13} /> Change plan on Pricing
              </Link>
            </div>
          )}
          {loadingConfig && (
            <div className="card">Loading checkout status...</div>
          )}

          {!loadingConfig && configError && (
            <div className="notice-banner crimson">
              <AlertTriangle size={20} color="var(--crimson-bright)" />
              <span>{configError}</span>
            </div>
          )}

          {!loadingConfig && config && !config.checkout_enabled && (
            <div className="card card-crimson">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <ShieldCheck size={22} color="var(--amber)" />
                <h2 className="display-font" style={{ margin: 0, fontSize: '1.3rem' }}>
                  Checkout Pending Final Production Verification
                </h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 16px' }}>
                Public checkout is intentionally disabled (<code className="mono">CHECKOUT_ENABLED = false</code>) until live FamPay IMAP &amp; Ed25519 fulfillment verification completes.
              </p>
              <Link to="/pricing" className="btn btn-secondary btn-sm">
                Back to Pricing
              </Link>
            </div>
          )}

          {!loadingConfig && config && config.checkout_enabled && !order && (() => {
            const activePlan = config.plans?.find((p) => p.plan_id === selectedPlan) || {
              plan_id: selectedPlan,
              product_id: config.product.id,
              name: selectedPlan === 'starter' ? 'ITACHI AI Starter' : selectedPlan === 'ultimate' ? 'ITACHI AI Ultimate' : 'ITACHI AI Pro',
              tagline: '',
              duration_days: 30,
              base_amount_paise: selectedPlan === 'starter' ? 49900 : selectedPlan === 'ultimate' ? 139900 : 69900,
              price_inr: selectedPlan === 'starter' ? 499 : selectedPlan === 'ultimate' ? 1399 : 699,
            };
            return (
            <form className="card card-crimson" onSubmit={handleCreateOrder}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
                {(['starter', 'pro', 'ultimate'] as const).map((pid) => {
                  const p = config.plans?.find((x) => x.plan_id === pid);
                  const price = p ? p.price_inr : pid === 'starter' ? 499 : pid === 'ultimate' ? 1399 : 699;
                  return (
                    <button
                      key={pid}
                      type="button"
                      className={`btn btn-sm ${selectedPlan === pid ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => {
                        setSelectedPlan(pid);
                        setSearchParams({ plan: pid });
                        setQuote(null);
                        setQuoteMessage('');
                      }}
                    >
                      {pid.toUpperCase()} · ₹{price}
                    </button>
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <div>
                  <h2 className="display-font" style={{ margin: '0 0 4px', fontSize: '1.4rem' }}>
                    {activePlan.name}
                  </h2>
                  <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Duration: {activePlan.duration_days} days (starts on first PC activation)
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="display-font" style={{ fontSize: '1.65rem', fontWeight: 800 }}>
                    {formatInr(quote ? quote.final_amount_paise : activePlan.base_amount_paise)}
                  </div>
                  {quote && quote.discount_paise > 0 && (
                    <div className="mono" style={{ fontSize: '0.76rem', color: '#4ade80' }}>
                      Base {formatInr(quote.base_amount_paise)} − {formatInr(quote.discount_paise)}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ marginBottom: 18, padding: 12, borderRadius: 'var(--radius-sm)', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-subtle)' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--crimson-bright)', marginBottom: 6 }}>
                  INCLUDED IN {activePlan.name.toUpperCase()}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {(PRICING_CONFIG.tiers.find((t) => t.id === selectedPlan)?.limitsSummary || []).map((lim) => (
                    <span key={lim}>• {lim}</span>
                  ))}
                </div>
              </div>

              {statusBanner && (
                <div className={`notice-banner ${statusBanner.kind}`} style={{ marginBottom: 18 }}>
                  <span>{statusBanner.text}</span>
                </div>
              )}

              <div className="grid-2" style={{ marginBottom: 16 }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>Full Name *</span>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    style={inputStyle}
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>Authenticated Account Email</span>
                  <input
                    required
                    readOnly
                    type="email"
                    value={customer?.email || email}
                    style={{ ...inputStyle, opacity: 0.85, cursor: 'not-allowed' }}
                  />
                </label>
              </div>

              <div className="grid-2" style={{ marginBottom: 16 }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>Mobile Phone Number *</span>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    style={inputStyle}
                  />
                </label>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>Discount Code (Optional)</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                      placeholder="PROMO CODE"
                      style={{ ...inputStyle, flex: 1 }}
                    />
                    <button type="button" className="btn btn-secondary btn-sm" onClick={handleApplyDiscount}>
                      <Tag size={14} />
                      Apply
                    </button>
                  </div>
                  {quoteMessage && (
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      {quoteMessage}
                    </span>
                  )}
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 20, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  style={{ marginTop: 4 }}
                />
                <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  I agree to the 1-Key-1-Device license terms, 30-day duration starting on first activation, and confirm I will pay the exact INR amount via UPI and submit my genuine 12-digit UTR.
                </span>
              </label>

              <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                {submitting ? 'Creating Order...' : 'Proceed to UPI Payment'}
              </button>
            </form>
            );
          })()}

          {order && !claimed && (
            <div className="card card-crimson">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
                <div>
                  <span className="badge badge-crimson">Order {order.order_id}</span>
                  <h2 className="display-font" style={{ margin: '8px 0 0', fontSize: '1.45rem' }}>
                    Pay {formatInr(order.final_amount_paise)} via UPI
                  </h2>
                </div>
                <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <Clock size={14} style={{ display: 'inline', marginRight: 5 }} />
                  30-minute payment window
                </div>
              </div>

              {statusBanner && (
                <div className={`notice-banner ${statusBanner.kind}`} style={{ marginBottom: 18 }}>
                  <span>{statusBanner.text}</span>
                </div>
              )}

              <div className="grid-2" style={{ alignItems: 'center', marginBottom: 22 }}>
                <div style={{ textAlign: 'center', background: '#fff', padding: 16, borderRadius: 14, width: 'fit-content', margin: '0 auto' }}>
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt="FamPay UPI QR Code" width={230} height={230} />
                  ) : (
                    <div style={{ color: '#111', padding: 40 }}>Generating QR...</div>
                  )}
                </div>

                <div>
                  <p style={{ marginTop: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    1. Scan the QR code with any UPI app and pay the exact amount: <strong>{formatInr(order.final_amount_paise)}</strong>.
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    2. Copy the <strong>12-digit UTR / Reference Number</strong> from your UPI receipt and submit it below.
                  </p>
                  {order.upi_uri && (
                    <a href={order.upi_uri} className="btn btn-secondary btn-sm" style={{ marginBottom: 12 }}>
                      Open in UPI App
                    </a>
                  )}
                </div>
              </div>

              <form onSubmit={handleVerifyUtr} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  required
                  maxLength={12}
                  pattern="\d{12}"
                  value={utr}
                  onChange={(e) => setUtr(e.target.value.replace(/\D/g, '').slice(0, 12))}
                  placeholder="Enter 12-digit UTR (e.g. 635912345678)"
                  className="mono"
                  style={{ ...inputStyle, flex: '1 1 260px' }}
                />
                <button type="submit" className="btn btn-primary" disabled={verifying || utr.length !== 12}>
                  <RefreshCw size={15} />
                  {verifying ? 'Verifying with Gmail...' : 'Verify Payment & Issue License'}
                </button>
              </form>
            </div>
          )}

          {claimed && (
            <div className="card card-crimson">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <CheckCircle2 size={24} color="#4ade80" />
                <h2 className="display-font" style={{ margin: 0, fontSize: '1.5rem' }}>
                  Payment Confirmed &amp; License Issued
                </h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 18px' }}>
                Order <code className="mono">{claimed.order_id}</code> · Reference <code className="mono">{claimed.payment_reference}</code> · {claimed.duration_days}-Day License
              </p>

              <div
                style={{
                  padding: 18,
                  borderRadius: 'var(--radius-md)',
                  background: '#08090d',
                  border: '1px solid var(--border-crimson)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                  marginBottom: 20,
                }}
              >
                <div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--crimson-bright)' }}>
                    YOUR ITACHI AI LICENSE KEY
                  </div>
                  <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 4 }}>
                    <KeyRound size={16} style={{ display: 'inline', marginRight: 8 }} />
                    {claimed.license_key}
                  </div>
                </div>
                <button type="button" className="btn btn-secondary btn-sm" onClick={copyLicenseKey}>
                  {copiedKey ? <Check size={14} /> : <Copy size={14} />}
                  {copiedKey ? 'Copied' : 'Copy Key'}
                </button>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/portal" className="btn btn-primary">
                  <LayoutDashboard size={16} />
                  Open Customer Dashboard
                </Link>
                <Link to="/download" className="btn btn-secondary">
                  <Download size={16} />
                  Download ITACHI AI {RELEASE_METADATA.tagName}
                </Link>
                <Link to="/documentation" className="btn btn-secondary">
                  Activation Instructions
                </Link>
              </div>
            </div>
          )}
          </>
          )}
        </div>
      </section>
    </>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '10px 13px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border-strong)',
  background: 'var(--bg-obsidian)',
  color: 'var(--text-primary)',
  fontSize: '0.94rem',
};
