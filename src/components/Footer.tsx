import { Link } from 'react-router-dom';
import { ShieldCheck, Terminal, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { RELEASE_METADATA, getReleaseLinks } from '../config/release';

export function Footer() {
  const releaseLinks = getReleaseLinks();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: 14 }}>
              <img src="/favicon.svg" alt="" width={26} height={26} />
              <span>{SITE_CONFIG.productName}</span>
              <span className="brand-version">{RELEASE_METADATA.tagName}</span>
            </Link>
            <p
              className="mono"
              style={{
                fontSize: '0.76rem',
                letterSpacing: '0.1em',
                color: 'var(--crimson-bright)',
                margin: '10px 0',
              }}
            >
              {SITE_CONFIG.tagline}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 360, margin: '0 0 16px' }}>
              {SITE_CONFIG.shortDescription}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge-emerald">
                <ShieldCheck size={13} />
                Ed25519 Signed Updates
              </span>
              <span className="badge">
                <Terminal size={13} />
                Windows 10/11 x64
              </span>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Product</h3>
            <ul className="footer-links">
              <li><Link to="/features">Features (69 + 5 Suite)</Link></li>
              <li><Link to="/showcase">Showcase</Link></li>
              <li><Link to="/download">Download {RELEASE_METADATA.tagName}</Link></li>
              <li><Link to="/changelog">Changelog</Link></li>
              <li><Link to="/pricing">Pricing &amp; Licensing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Trust &amp; Guides</h3>
            <ul className="footer-links">
              <li><Link to="/portal">Customer Portal</Link></li>
              <li><Link to="/signin">Sign In</Link></li>
              <li><Link to="/signup">Create Account</Link></li>
              <li><Link to="/documentation">Documentation</Link></li>
              <li><Link to="/security">Security &amp; Privacy</Link></li>
              <li><Link to="/support">Support &amp; FAQ</Link></li>
              <li>
                {releaseLinks.isConfigured && releaseLinks.repoUrl ? (
                  <a href={releaseLinks.repoUrl} target="_blank" rel="noreferrer">
                    {RELEASE_METADATA.releaseRepoName} <ArrowUpRight size={13} style={{ display: 'inline' }} />
                  </a>
                ) : (
                  <Link to="/download">Releases: {RELEASE_METADATA.releaseRepoName} (Config)</Link>
                )}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Channels</h3>
            <ul className="footer-links">
              {SITE_CONFIG.supportChannels.map((ch) => (
                <li key={ch.id} style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  <div style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{ch.label}</div>
                  {ch.configuredUrl ? (
                    <a href={ch.configuredUrl} target="_blank" rel="noreferrer">
                      {ch.valuePlaceholder}
                    </a>
                  ) : (
                    <span className="mono" style={{ fontSize: '0.75rem' }}>
                      {ch.valuePlaceholder}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{SITE_CONFIG.copyrightNotice}</span>
          <span>{SITE_CONFIG.brandAttribution}</span>
        </div>
      </div>
    </footer>
  );
}
