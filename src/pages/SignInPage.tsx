import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2, Lock, Mail, RefreshCw } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { OtpInput } from '../components/OtpInput';
import { LICENSING_API_URL, sanitizeReturnTo, useAuth } from '../context/AuthContext';

export function SignInPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { customer, loading: authLoading, refreshSession } = useAuth();
  const nextPath = sanitizeReturnTo(searchParams.get('next'), '/portal');

  const [email, setEmail] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [code, setCode] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (!authLoading && customer) {
      navigate(nextPath, { replace: true });
    }
  }, [authLoading, customer, navigate, nextPath]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  async function requestOtp(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError('');
    setInfo('');
    const normalized = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitting(true);
    try {
      const r = await fetch(`${LICENSING_API_URL}/v1/portal/auth/request`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: normalized }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d?.ok) {
        setError(d?.message || 'Unable to send verification code right now.');
        return;
      }
      setStep('otp');
      setCooldown(60);
      setInfo(d.dev_code ? `Verification code sent (dev code: ${d.dev_code}).` : d.message || 'Verification code sent.');
    } catch {
      setError('Network error while contacting ITACHI Licensing API. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!/^\d{6}$/.test(code.trim())) {
      setError('Please enter the 6-digit verification code sent to your email.');
      return;
    }
    setSubmitting(true);
    try {
      const r = await fetch(`${LICENSING_API_URL}/v1/portal/auth/verify`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          code: code.trim(),
          remember_me: rememberMe,
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d?.ok) {
        setError(d?.message || 'Verification code is invalid or expired.');
        return;
      }
      await refreshSession();
      navigate(nextPath, { replace: true });
    } catch {
      setError('Network error while verifying code. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const signupHref = searchParams.get('next')
    ? `/signup?next=${encodeURIComponent(nextPath)}`
    : '/signup';

  return (
    <>
      <PageMeta
        title="Sign In — ITACHI AI"
        description="Sign in to your ITACHI AI account to manage subscriptions, licenses, downloads, and checkout."
      />

      <section className="section" style={{ paddingTop: 56, paddingBottom: 72 }}>
        <div className="container" style={{ maxWidth: 480 }}>
          <div className="auth-card card card-crimson">
            <span className="eyebrow" style={{ marginBottom: 14 }}>
              <Lock size={12} /> Customer Account
            </span>
            <h1 className="display-font" style={{ margin: '0 0 8px', fontSize: '2rem', lineHeight: 1.15 }}>
              Welcome Back.
            </h1>
            <p style={{ margin: '0 0 24px', color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              Sign in to your ITACHI AI account and continue where you left off.
            </p>

            {step === 'email' ? (
              <form onSubmit={requestOtp} style={{ display: 'grid', gap: 16 }}>
                <label className="field-label">
                  <span>Email address</span>
                  <div className="input-icon-wrap">
                    <Mail size={16} className="input-icon" aria-hidden="true" />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      autoFocus
                      className="input input-with-icon"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                </label>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={submitting}
                  />
                  <span>Remember my session on this browser (30 days)</span>
                </label>

                {error && (
                  <div className="notice-banner crimson" role="alert">
                    {error}
                  </div>
                )}

                <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                  {submitting ? <Loader2 size={16} className="spin" /> : <ArrowRight size={16} />}
                  {submitting ? 'Sending code...' : 'Continue with Email'}
                </button>
              </form>
            ) : (
              <form onSubmit={verifyOtp} style={{ display: 'grid', gap: 16 }}>
                <div className="otp-email-bar">
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Code sent to</div>
                    <div className="mono" style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                      {email.trim().toLowerCase()}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setStep('email');
                      setCode('');
                      setError('');
                      setInfo('');
                    }}
                  >
                    Change email
                  </button>
                </div>

                <div style={{ display: 'grid', gap: 8 }}>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Enter 6-digit verification code
                  </span>
                  <OtpInput value={code} onChange={setCode} disabled={submitting} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Expires in 5 minutes. You can paste the 6-digit code directly.
                  </span>
                </div>

                {info && (
                  <div className="notice-banner emerald" role="status">
                    <CheckCircle2 size={16} color="var(--emerald)" style={{ flexShrink: 0 }} />
                    <span>{info}</span>
                  </div>
                )}
                {error && (
                  <div className="notice-banner crimson" role="alert">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting || code.length < 6}
                  style={{ width: '100%' }}
                >
                  {submitting ? <Loader2 size={16} className="spin" /> : <CheckCircle2 size={16} />}
                  {submitting ? 'Verifying...' : 'Verify & Sign In'}
                </button>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Did not receive the email?'}
                  </span>
                  <button
                    type="button"
                    className="link-btn"
                    disabled={cooldown > 0 || submitting}
                    onClick={() => void requestOtp()}
                  >
                    <RefreshCw size={13} /> Resend code
                  </button>
                </div>
              </form>
            )}

            <div className="auth-footer">
              <span>New to ITACHI AI?</span>{' '}
              <Link to={signupHref} className="auth-link">
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
