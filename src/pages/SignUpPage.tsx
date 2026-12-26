import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2, Mail, RefreshCw, ShieldCheck, User } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { OtpInput } from '../components/OtpInput';
import { LICENSING_API_URL, sanitizeReturnTo, useAuth } from '../context/AuthContext';

export function SignUpPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { customer, loading: authLoading, refreshSession } = useAuth();
  const nextRaw = searchParams.get('next');
  const nextPath = sanitizeReturnTo(nextRaw, '/portal?welcome=1');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [code, setCode] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (!authLoading && customer) {
      navigate(sanitizeReturnTo(nextRaw, '/portal'), { replace: true });
    }
  }, [authLoading, customer, navigate, nextRaw]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  async function handleRegister(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setError('');
    setInfo('');
    const nameTrimmed = fullName.trim();
    const emailNorm = email.trim().toLowerCase();
    if (nameTrimmed.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!acceptTerms || !acceptPrivacy) {
      setError('Please accept the Terms of Service and Privacy Policy to continue.');
      return;
    }

    setSubmitting(true);
    try {
      const r = await fetch(`${LICENSING_API_URL}/v1/portal/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          full_name: nameTrimmed,
          email: emailNorm,
          accept_terms: acceptTerms,
          accept_privacy: acceptPrivacy,
        }),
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
      setError('Network error while creating account. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerify(e: React.FormEvent) {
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
      setError('Network error while verifying your email. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const signinHref = nextRaw ? `/signin?next=${encodeURIComponent(sanitizeReturnTo(nextRaw, '/portal'))}` : '/signin';

  return (
    <>
      <PageMeta
        title="Create Account — ITACHI AI"
        description="Create your ITACHI AI customer account with passwordless email OTP verification."
      />

      <section className="section" style={{ paddingTop: 56, paddingBottom: 72 }}>
        <div className="container" style={{ maxWidth: 500 }}>
          <div className="auth-card card card-crimson">
            <span className="eyebrow" style={{ marginBottom: 14 }}>
              <ShieldCheck size={12} /> Passwordless Registration
            </span>
            <h1 className="display-font" style={{ margin: '0 0 8px', fontSize: '2rem', lineHeight: 1.15 }}>
              Create Your ITACHI AI Account.
            </h1>
            <p style={{ margin: '0 0 24px', color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              One account for your AI assistant, subscription and license.
            </p>

            {step === 'details' ? (
              <form onSubmit={handleRegister} style={{ display: 'grid', gap: 15 }}>
                <label className="field-label">
                  <span>Full name</span>
                  <div className="input-icon-wrap">
                    <User size={16} className="input-icon" aria-hidden="true" />
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      autoFocus
                      minLength={2}
                      maxLength={120}
                      className="input input-with-icon"
                      placeholder="Your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                </label>

                <label className="field-label">
                  <span>Email address</span>
                  <div className="input-icon-wrap">
                    <Mail size={16} className="input-icon" aria-hidden="true" />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      className="input input-with-icon"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                </label>

                <div style={{ display: 'grid', gap: 10, paddingTop: 4 }}>
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      disabled={submitting}
                    />
                    <span>
                      I accept the ITACHI AI{' '}
                      <Link to="/security" className="auth-link">
                        Terms of Service &amp; Licensing Terms
                      </Link>
                      .
                    </span>
                  </label>
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={acceptPrivacy}
                      onChange={(e) => setAcceptPrivacy(e.target.checked)}
                      disabled={submitting}
                    />
                    <span>
                      I accept the{' '}
                      <Link to="/security" className="auth-link">
                        Privacy Policy
                      </Link>{' '}
                      (OTP authentication uses server-managed HttpOnly sessions).
                    </span>
                  </label>
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      disabled={submitting}
                    />
                    <span>Keep me signed in on this browser (30 days)</span>
                  </label>
                </div>

                {error && (
                  <div className="notice-banner crimson" role="alert">
                    {error}
                  </div>
                )}

                <button type="submit" className="btn btn-primary" disabled={submitting} style={{ width: '100%' }}>
                  {submitting ? <Loader2 size={16} className="spin" /> : <ArrowRight size={16} />}
                  {submitting ? 'Sending verification code...' : 'Create Account'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerify} style={{ display: 'grid', gap: 16 }}>
                <div className="otp-email-bar">
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Verify email to activate account</div>
                    <div className="mono" style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                      {email.trim().toLowerCase()}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setStep('details');
                      setCode('');
                      setError('');
                      setInfo('');
                    }}
                  >
                    Edit details
                  </button>
                </div>

                <div style={{ display: 'grid', gap: 8 }}>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    Enter 6-digit verification code
                  </span>
                  <OtpInput value={code} onChange={setCode} disabled={submitting} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Expires in 5 minutes. Paste support enabled.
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
                  {submitting ? 'Creating account...' : 'Verify & Open Dashboard'}
                </button>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Did not receive the email?'}
                  </span>
                  <button
                    type="button"
                    className="link-btn"
                    disabled={cooldown > 0 || submitting}
                    onClick={() => void handleRegister()}
                  >
                    <RefreshCw size={13} /> Resend code
                  </button>
                </div>
              </form>
            )}

            <div className="auth-footer">
              <span>Already have an account?</span>{' '}
              <Link to={signinHref} className="auth-link">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
