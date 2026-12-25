import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found — ITACHI AI" description="The requested ITACHI AI page could not be found." />
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: 560, padding: '64px 0' }}>
          <span className="eyebrow">404 · Route Not Found</span>
          <h1 className="display-font" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '18px 0 12px' }}>
            Page Not Found
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>
            The requested route does not exist on this ITACHI AI site. Return home or jump to Download or Documentation.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} />
              Back to Home
            </Link>
            <Link to="/download" className="btn btn-secondary">
              Download v0.9.4
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
