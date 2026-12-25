import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Download, Menu, X, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { RELEASE_METADATA } from '../config/release';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="horizon-line" aria-hidden="true" />
      <header className="site-header">
        <div className="container nav-inner">
          <Link to="/" className="brand-link" aria-label="ITACHI AI Home">
            <img src="/favicon.svg" alt="" width={28} height={28} />
            <span>{SITE_CONFIG.productName}</span>
            <span className="brand-version">{RELEASE_METADATA.tagName}</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {SITE_CONFIG.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/download" className="btn btn-primary btn-sm btn-desktop-only">
              <Download size={15} />
              Download {RELEASE_METADATA.tagName}
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {SITE_CONFIG.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            >
              <span>{item.label}</span>
              <ChevronRight size={17} />
            </NavLink>
          ))}
          <div style={{ marginTop: 14 }}>
            <Link to="/download" className="btn btn-primary" style={{ width: '100%' }}>
              <Download size={16} />
              Download ITACHI AI {RELEASE_METADATA.tagName}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
