import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  Download,
  ExternalLink,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Mail,
  Settings,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { getReleaseLinks, RELEASE_METADATA } from '../config/release';
import { PRICING_CONFIG } from '../config/pricing';
import { LICENSING_API_URL, useAuth } from '../context/AuthContext';

type PortalTab = 'overview' | 'subscription' | 'licenses' | 'orders' | 'downloads' | 'settings' | 'support';

const TABS: Array<{ id: PortalTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'subscription', label: 'My Subscription', icon: Sparkles },
  { id: 'licenses', label: 'My Licenses', icon: KeyRound },
  { id: 'orders', label: 'Orders & Payments', icon: CreditCard },
  { id: 'downloads', label: 'Downloads', icon: Download },
  { id: 'settings', label: 'Account Settings', icon: Settings },
  { id: 'support', label: 'Help & Support', icon: LifeBuoy },
];

export function PortalPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loading, customer, orders, licenses, refreshSession, logout, logoutAll, updateProfileName } = useAuth();

  const initialTab = (TABS.some((t) => t.id === searchParams.get('tab'))
    ? (searchParams.get('tab') as PortalTab)
    : 'overview');
  const [tab, setTab] = useState<PortalTab>(initialTab);
  const isWelcome = searchParams.get('welcome') === '1';

  // Trial state
  const [trialName, setTrialName] = useState('');
  const [trialEmail, setTrialEmail] = useState('');
  const [trialDevice, setTrialDevice] = useState('');
  const [trialResult, setTrialResult] = useState<{ license_key?: string; message?: string; error?: string } | null>(null);
  const [issuingTrial, setIssuingTrial] = useState(false);

  // Settings state
  const [displayName, setDisplayName] = useState('');
  const [profileMsg, setProfileMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!loading && !customer) {
      navigate('/signin?next=%2Fportal', { replace: true });
    }
  }, [loading, customer, navigate]);

  useEffect(() => {
    if (customer) {
      setDisplayName(customer.name || '');
      setTrialName((prev) => prev || customer.name || '');
      setTrialEmail(customer.email);
    }
  }, [customer]);

  useEffect(() => {
    const qTab = searchParams.get('tab') as PortalTab | null;
    if (qTab && TABS.some((t) => t.id === qTab)) {
      setTab(qTab);
    }
  }, [searchParams]);

  function selectTab(next: PortalTab) {
    setTab(next);
    setSearchParams({ tab: next });
  }

  async function handleSignOut() {
    await logout();
    navigate('/signin', { replace: true });
  }

  async function handleSignOutAll() {
    await logoutAll();
    navigate('/signin', { replace: true });
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileMsg(null);
    setSavingProfile(true);
    const res = await updateProfileName(displayName.trim());
    setSavingProfile(false);
    setProfileMsg(
      res.ok
        ? { ok: true, text: 'Display name updated.' }
        : { ok: false, text: res.message || 'Could not update profile.' }
    );
  }

  async function requestTrial(e: React.FormEvent) {
    e.preventDefault();
    setTrialResult(null);
    setIssuingTrial(true);
    try {
      const r = await fetch(`${LICENSING_API_URL}/v1/trials/issue`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: (trialName || customer?.name || '').trim(),
          email: customer?.email || trialEmail,
          device_fingerprint: trialDevice.trim(),
        }),
      });
      const d = await r.json();
      if (d?.ok) {
        setTrialResult({ license_key: d.license_key, message: d.message });
        void refreshSession();
      } else {
        setTrialResult({ error: d?.message || 'Could not issue free trial.' });
      }
    } catch {
      setTrialResult({ error: 'Network error while requesting trial.' });
    } finally {
      setIssuingTrial(false);
    }
  }

  if (loading || !customer) {
    return (
      <>
        <PageMeta title="Customer Portal — ITACHI AI" description="ITACHI AI Customer Dashboard." />
        <section className="section">
          <div className="container" style={{ maxWidth: 680 }}>
            <div className="card">Loading your ITACHI AI account...</div>
          </div>
        </section>
      </>
    );
  }

  const primaryLicense = licenses.find((l) => l.status === 'active') || licenses[0] || null;
  const latestPaidOrder = orders.find((o) => o.status === 'verified') || orders[0] || null;
  const releaseLinks = getReleaseLinks();
  const profileComplete = Boolean(customer.name && customer.email && customer.email_verified);

  return (
    <>
      <PageMeta
        title="Customer Portal — ITACHI AI"
        description="Manage your ITACHI AI subscription, licenses, order history, downloads, and account settings."
      />

      <section className="page-hero" style={{ paddingBottom: 32 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
          <div>
            <span className="eyebrow">
              <UserCheck size={12} /> Verified Customer Portal
            </span>
            <h1 style={{ marginBottom: 6 }}>Welcome, {customer.name}</h1>
            <p className="mono" style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0 }}>
              {customer.email} · {profileComplete ? 'Account verified' : 'Profile ready'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/pricing" className="btn btn-primary btn-sm">
              <Sparkles size={14} /> Upgrade / Renew Plan
            </Link>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => void handleSignOut()}>
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          {isWelcome && (
            <div className="notice-banner emerald" style={{ marginBottom: 24 }}>
              <CheckCircle2 size={18} color="var(--emerald)" style={{ flexShrink: 0 }} />
              <span>
                Your ITACHI AI account is verified and ready. Choose a plan on <Link to="/pricing" className="auth-link">Pricing</Link> or claim a 7-day Pro trial under <strong>My Licenses</strong>.
              </span>
            </div>
          )}

          <div className="portal-layout">
            {/* Sidebar Navigation */}
            <aside className="portal-sidebar card" aria-label="Customer portal navigation">
              <nav style={{ display: 'grid', gap: 6 }}>
                {TABS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`portal-nav-btn ${tab === item.id ? 'active' : ''}`}
                      onClick={() => selectTab(item.id)}
                    >
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                <button type="button" className="portal-nav-btn danger" onClick={() => void handleSignOut()}>
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </nav>
            </aside>

            {/* Main Content */}
            <div style={{ display: 'grid', gap: 24 }}>
              {tab === 'overview' && (
                <>
                  <div className="grid-3">
                    <div className="card">
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>CURRENT SUBSCRIPTION</div>
                      <div className="display-font" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 6 }}>
                        {primaryLicense ? primaryLicense.plan_id.toUpperCase() : 'No Active Plan'}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                        {primaryLicense
                          ? `Status: ${primaryLicense.status} · ${primaryLicense.license_type}`
                          : 'Start a 7-day trial or choose Starter, Pro, or Ultimate.'}
                      </div>
                    </div>

                    <div className="card">
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>LICENSE EXPIRY</div>
                      <div className="display-font" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 6 }}>
                        {primaryLicense?.expires_at
                          ? new Date(primaryLicense.expires_at).toLocaleDateString()
                          : primaryLicense
                            ? 'Starts on activation'
                            : '—'}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                        {primaryLicense?.device_name ? `Bound to ${primaryLicense.device_name}` : '1-Key-1-Device binding'}
                      </div>
                    </div>

                    <div className="card">
                      <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>RECENT PAYMENT</div>
                      <div className="display-font" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 6 }}>
                        {latestPaidOrder ? `₹${(latestPaidOrder.final_amount_paise / 100).toFixed(2)}` : '₹0.00'}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                        {latestPaidOrder ? `${latestPaidOrder.product_name} (${latestPaidOrder.status})` : 'No orders placed yet'}
                      </div>
                    </div>
                  </div>

                  <div className="card">
                    <h2 className="display-font" style={{ marginTop: 0, fontSize: '1.2rem' }}>Quick Actions</h2>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <Link to="/pricing" className="btn btn-primary btn-sm">
                        <Sparkles size={14} /> Choose or Upgrade Plan
                      </Link>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => selectTab('licenses')}>
                        <KeyRound size={14} /> View Licenses / Free Trial
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => selectTab('downloads')}>
                        <Download size={14} /> Download {RELEASE_METADATA.tagName}
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => selectTab('orders')}>
                        <CreditCard size={14} /> Order History ({orders.length})
                      </button>
                    </div>
                  </div>
                </>
              )}

              {tab === 'subscription' && (
                <div className="card">
                  <h2 className="display-font" style={{ marginTop: 0, fontSize: '1.25rem' }}>My Subscription</h2>
                  {!primaryLicense ? (
                    <div style={{ display: 'grid', gap: 14 }}>
                      <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                        You do not have an active ITACHI AI subscription yet. Choose a 30-day plan or start a 7-day Pro free trial with no automatic charge.
                      </p>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <Link to="/pricing" className="btn btn-primary btn-sm">Compare Plans</Link>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => selectTab('licenses')}>
                          Claim 7-Day Free Trial
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gap: 16 }}>
                      <div className="grid-2">
                        <div>
                          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>PLAN</div>
                          <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                            {PRICING_CONFIG.tiers.find((t) => t.id === primaryLicense.plan_id)?.name || primaryLicense.plan_id.toUpperCase()} ({primaryLicense.license_type})
                          </div>
                        </div>
                        <div>
                          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>PRICE PAID</div>
                          <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                            {primaryLicense.license_type === 'trial'
                              ? '₹0 (7-Day Free Trial)'
                              : latestPaidOrder
                                ? `₹${(latestPaidOrder.final_amount_paise / 100).toFixed(2)}`
                                : 'Legacy / Manual'}
                          </div>
                        </div>
                        <div>
                          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>PURCHASE / CREATED DATE</div>
                          <div>{primaryLicense.created_at ? new Date(primaryLicense.created_at).toLocaleDateString() : '—'}</div>
                        </div>
                        <div>
                          <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>ACTIVATION &amp; EXPIRY</div>
                          <div>
                            {primaryLicense.activated_at ? `Started ${new Date(primaryLicense.activated_at).toLocaleDateString()}` : 'Not activated yet'}
                            {primaryLicense.expires_at ? ` · Expires ${new Date(primaryLicense.expires_at).toLocaleDateString()}` : ''}
                          </div>
                        </div>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                        ITACHI AI uses manual UPI renewal (no automatic recurring charges). Renewing issues a new license key while preserving your local Recall index, routines, and DPAPI-encrypted API keys.
                      </p>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <Link to={`/checkout?plan=${primaryLicense.plan_id === 'trial' ? 'pro' : primaryLicense.plan_id}`} className="btn btn-primary btn-sm">
                          {primaryLicense.plan_id === 'trial' ? 'Upgrade to Pro (₹699)' : 'Renew Current Plan'}
                        </Link>
                        <Link to="/pricing" className="btn btn-secondary btn-sm">
                          Switch Plan
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {tab === 'licenses' && (
                <>
                  <div className="card">
                    <h2 className="display-font" style={{ marginTop: 0, fontSize: '1.25rem' }}>
                      My Licenses ({licenses.length})
                    </h2>
                    {licenses.length === 0 ? (
                      <p style={{ color: 'var(--text-muted)' }}>No licenses linked to {customer.email} yet.</p>
                    ) : (
                      <div style={{ display: 'grid', gap: 12 }}>
                        {licenses.map((lic) => (
                          <div
                            key={lic.id}
                            style={{
                              padding: 16,
                              borderRadius: 'var(--radius-md)',
                              border: '1px solid var(--border-subtle)',
                              display: 'flex',
                              justifyContent: 'space-between',
                              flexWrap: 'wrap',
                              gap: 12,
                            }}
                          >
                            <div>
                              <div className="mono" style={{ fontWeight: 700 }}>
                                {lic.key_prefix} · {lic.plan_id.toUpperCase()} ({lic.license_type})
                              </div>
                              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                                Status: <strong>{lic.status}</strong> ·{' '}
                                {lic.device_name ? `Bound to ${lic.device_name} (${lic.os_version || 'Windows'})` : 'Not activated yet'}
                                {lic.expires_at ? ` · Expires ${new Date(lic.expires_at).toLocaleDateString()}` : ''}
                              </div>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
                                Full license keys are delivered encrypted once at checkout claim and never stored in plaintext. Paste your key in ITACHI Settings → License to activate.
                              </div>
                            </div>
                            <Link to={`/checkout?plan=${lic.plan_id === 'trial' ? 'pro' : lic.plan_id}`} className="btn btn-secondary btn-sm" style={{ alignSelf: 'center' }}>
                              {lic.plan_id === 'trial' ? 'Upgrade to Paid' : 'Renew'}
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div id="trial" className="card card-crimson">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <Sparkles size={20} color="var(--crimson-bright)" />
                      <h3 className="display-font" style={{ margin: 0, fontSize: '1.2rem' }}>
                        7-Day Pro Free Trial (₹0)
                      </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      One trial per verified Windows PC. No payment method required and no automatic paid conversion. Copy your Device Fingerprint from ITACHI Settings → License.
                    </p>
                    <form onSubmit={requestTrial} style={{ display: 'grid', gap: 12, maxWidth: 460 }}>
                      <input
                        className="input mono"
                        required
                        minLength={16}
                        placeholder="Windows Device Fingerprint (16+ chars)"
                        value={trialDevice}
                        onChange={(e) => setTrialDevice(e.target.value)}
                      />
                      <button type="submit" className="btn btn-primary" disabled={issuingTrial}>
                        <KeyRound size={15} /> {issuingTrial ? 'Issuing Trial...' : 'Issue 7-Day Trial Key'}
                      </button>
                    </form>
                    {trialResult?.error && (
                      <div className="notice-banner crimson" style={{ marginTop: 14 }}>{trialResult.error}</div>
                    )}
                    {trialResult?.license_key && (
                      <div className="notice-banner emerald" style={{ marginTop: 14, display: 'grid', gap: 6 }}>
                        <strong>{trialResult.message}</strong>
                        <div className="mono" style={{ fontSize: '1.05rem', fontWeight: 700 }}>{trialResult.license_key}</div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {tab === 'orders' && (
                <div className="card">
                  <h2 className="display-font" style={{ marginTop: 0, fontSize: '1.25rem' }}>
                    Orders &amp; Payments ({orders.length})
                  </h2>
                  {orders.length === 0 ? (
                    <div style={{ display: 'grid', gap: 12 }}>
                      <p style={{ color: 'var(--text-muted)', margin: 0 }}>You have not placed any orders yet.</p>
                      <Link to="/pricing" className="btn btn-primary btn-sm" style={{ width: 'fit-content' }}>
                        Browse Plans
                      </Link>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gap: 10 }}>
                      {orders.map((ord) => (
                        <div
                          key={ord.id}
                          style={{
                            padding: 14,
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-subtle)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: 10,
                          }}
                        >
                          <div>
                            <strong>{ord.product_name}</strong>{' '}
                            <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>({ord.id})</span>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                              Plan: {ord.plan_id?.toUpperCase()} · Date: {new Date(ord.created_at).toLocaleString()}
                              {ord.submitted_utr ? ` · UTR: ${ord.submitted_utr}` : ''}
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div className="mono" style={{ fontWeight: 700 }}>
                              ₹{(ord.final_amount_paise / 100).toFixed(2)}
                            </div>
                            <span className={`badge ${ord.status === 'verified' ? 'badge-emerald' : ''}`} style={{ marginTop: 4 }}>
                              {ord.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'downloads' && (
                <div className="card card-crimson">
                  <h2 className="display-font" style={{ marginTop: 0, fontSize: '1.25rem' }}>
                    Download ITACHI AI {RELEASE_METADATA.tagName}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    {RELEASE_METADATA.installerFileName} ({RELEASE_METADATA.installerSizeLabel}) · {RELEASE_METADATA.releaseTitle}
                  </p>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', wordBreak: 'break-all', marginBottom: 16 }}>
                    SHA-256: {RELEASE_METADATA.sha256}
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
                    {releaseLinks.installerDownloadUrl && (
                      <a href={releaseLinks.installerDownloadUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                        <Download size={14} /> Download Installer
                      </a>
                    )}
                    {releaseLinks.releaseTagUrl && (
                      <a href={releaseLinks.releaseTagUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                        GitHub Release Notes <ExternalLink size={13} />
                      </a>
                    )}
                    <Link to="/download" className="btn btn-secondary btn-sm">
                      Full Checksum &amp; Install Guide
                    </Link>
                  </div>
                </div>
              )}

              {tab === 'settings' && (
                <div className="card">
                  <h2 className="display-font" style={{ marginTop: 0, fontSize: '1.25rem' }}>Account Settings</h2>
                  <form onSubmit={handleSaveProfile} style={{ display: 'grid', gap: 14, maxWidth: 460 }}>
                    <label className="field-label">
                      <span>Display Name</span>
                      <input
                        className="input"
                        required
                        minLength={2}
                        maxLength={120}
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                      />
                    </label>
                    <label className="field-label">
                      <span>Verified Email Address</span>
                      <input className="input" readOnly value={customer.email} style={{ opacity: 0.8 }} />
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Email changes require re-verification of the new address. Contact support if you need to migrate your account email.
                      </span>
                    </label>
                    {profileMsg && (
                      <div className={`notice-banner ${profileMsg.ok ? 'emerald' : 'crimson'}`}>
                        {profileMsg.text}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <button type="submit" className="btn btn-primary btn-sm" disabled={savingProfile}>
                        {savingProfile ? 'Saving...' : 'Save Display Name'}
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => void handleSignOutAll()}>
                        <ShieldCheck size={14} /> Sign Out All Sessions
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {tab === 'support' && (
                <div className="card">
                  <h2 className="display-font" style={{ marginTop: 0, fontSize: '1.25rem' }}>Help &amp; Support</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    Need help with licensing, UTR verification, or Windows installation? Reach out through our official channels:
                  </p>
                  <div style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
                    <a href="mailto:zalag0644@gmail.com" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>
                      <Mail size={16} /> Support Email: zalag0644@gmail.com
                    </a>
                    <a
                      href="https://github.com/kira123122/itachi-ai-releases/issues"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ justifyContent: 'flex-start' }}
                    >
                      <ExternalLink size={16} /> Community &amp; Issue Tracker (GitHub Issues)
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
