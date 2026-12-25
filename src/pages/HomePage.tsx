import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  Brain,
  CalendarCheck2,
  Cpu,
  Database,
  Download,
  Globe2,
  Lock,
  Mic,
  Monitor,
  Play,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { SharinganEye } from '../components/SharinganEye';
import { RELEASE_METADATA } from '../config/release';
import { SHOWCASE_ITEMS } from '../config/showcase';
import { SITE_CONFIG } from '../config/site';

const CORE_PILLARS = [
  {
    icon: Mic,
    title: 'Natural Voice AI',
    tag: 'EN / HI / Hinglish',
    description:
      'Low-latency voice conversations with 60 ms bounded JitterPlaybackBuffer, turn-ID fencing, push-to-talk (Ctrl+Alt+V), or optional local sherpa-onnx wake word.',
  },
  {
    icon: Monitor,
    title: 'Windows Computer Control',
    tag: '4-Tier Vision & Hands',
    description:
      'Multi-monitor UI Automation, local OCR, coordinate targeting, and Gemini Vision fallback paired with Guardian-gated mouse, keyboard, and window control.',
  },
  {
    icon: Database,
    title: 'ITACHI Recall',
    tag: 'v0.9.4 Local FTS5',
    description:
      'Local-first SQLite FTS5 search across accessible fixed drives for PDFs, DOCX, code, and notes—excluding system folders and sensitive credential files automatically.',
  },
  {
    icon: BellRing,
    title: 'ITACHI Sentinel',
    tag: 'v0.9.4 Event Engine',
    description:
      'Proactive event-driven alerts for disk, RAM, battery, task deadlines, and routine runs with Quiet Hours, snooze, throttling, and zero keylogging.',
  },
  {
    icon: Globe2,
    title: 'Research Mode',
    tag: 'v0.9.4 Cited Reports',
    description:
      'Multi-source public web research through SSRF-hardened retrieval and <untrusted_source> prompt-injection isolation, synthesized into cited Gemini reports.',
  },
  {
    icon: Wrench,
    title: 'System Guardian',
    tag: 'v0.9.4 SAFE Repairs',
    description:
      'Live PC diagnostics for RAM, storage, battery, and top processes—plus audited, reversible Recycle Bin temp cleanup controlled by Guardian permissions.',
  },
  {
    icon: CalendarCheck2,
    title: 'Personal Life Manager',
    tag: 'v0.9.4 My Day',
    description:
      'Unifies overdue and today tasks, sponsorship deals, scheduled routines with run history, calendar, and EN/HI/Hinglish daily briefings.',
  },
  {
    icon: Brain,
    title: 'Drex Intelligence',
    tag: 'Personal Brain & Opt-In',
    description:
      'Learns repeated workflows locally as validated JSON SkillSteps via Personal Brain, while external analytics and crash diagnostics remain strictly OFF by default.',
  },
];

export function HomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState(0);
  const activeShowcase = SHOWCASE_ITEMS[activeShowcaseIdx];

  return (
    <>
      <PageMeta
        title="ITACHI AI — Your PC. Your Commands. Your AI."
        description="Official website for ITACHI AI v0.9.4, a commercial Windows AI assistant created by Drex."
      />

      {/* Cinematic Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <Sparkles size={13} />
              Created by {SITE_CONFIG.creator} · Release {RELEASE_METADATA.tagName}
            </span>
            <h1 className="hero-title">{SITE_CONFIG.productName}</h1>
            <p className="hero-tagline">{SITE_CONFIG.tagline}</p>
            <p className="hero-lead">{SITE_CONFIG.shortDescription}</p>

            <div className="hero-cta-row">
              <Link to="/download" className="btn btn-primary">
                <Download size={17} />
                Download ITACHI AI
              </Link>
              <Link to="/features" className="btn btn-secondary">
                Explore Features
                <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setDemoModalOpen(true)}
              >
                <Play size={16} />
                Watch Demo
              </button>
            </div>

            <div className="hero-meta-strip">
              <span>
                <Cpu size={15} color="var(--crimson-bright)" />
                Windows 10/11 x64 ({RELEASE_METADATA.installerSizeLabel} installer)
              </span>
              <span>
                <ShieldCheck size={15} color="var(--emerald)" />
                DPAPI Secrets &amp; Ed25519 Signed Updates
              </span>
              <span>
                <Lock size={15} color="var(--crimson-bright)" />
                69 Core Features + 5 Intelligence Modules
              </span>
            </div>
          </div>

          <SharinganEye />
        </div>
      </section>

      {/* 8 Core Pillars */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Architecture & Capabilities"
            title="Built to Command Windows Safely"
            description="Every capability in ITACHI AI v0.9.4 combines spatial speed with Guardian permission boundaries—keeping your credentials, local files, and automation under your control."
          />

          <div className="grid-4">
            {CORE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={index * 45}>
                  <article className="card card-interactive" style={{ height: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 14,
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          display: 'grid',
                          placeItems: 'center',
                          background: 'rgba(225, 29, 72, 0.14)',
                          border: '1px solid var(--border-crimson)',
                          color: 'var(--crimson-bright)',
                        }}
                      >
                        <Icon size={19} />
                      </div>
                      <span className="badge">{pillar.tag}</span>
                    </div>
                    <h3
                      className="display-font"
                      style={{ fontSize: '1.08rem', margin: '0 0 8px' }}
                    >
                      {pillar.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
                      {pillar.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Product Showcase Preview */}
      <section
        className="section"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.015) 0%, transparent 100%)',
        }}
      >
        <div className="container">
          <SectionHeader
            eyebrow="Product Showcase"
            title="Cockpit &amp; Sharingan Eye Showcase"
            description="Genuine desktop captures of Normal Cockpit, Normal Eye, Sharingan Cockpit, and Sharingan Floating Eye."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(240px, 320px) 1fr',
              gap: 24,
              alignItems: 'stretch',
            }}
            className="showcase-home-grid"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SHOWCASE_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveShowcaseIdx(idx)}
                  className="card"
                  style={{
                    padding: '13px 16px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderColor:
                      idx === activeShowcaseIdx ? 'var(--crimson)' : 'var(--border-subtle)',
                    background:
                      idx === activeShowcaseIdx
                        ? 'rgba(225, 29, 72, 0.12)'
                        : 'var(--bg-surface)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <strong style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                      {item.title}
                    </strong>
                    <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--crimson-bright)' }}>
                      {item.accentTag}
                    </span>
                  </div>
                </button>
              ))}
              <Link to="/showcase" className="btn btn-secondary btn-sm" style={{ marginTop: 6 }}>
                Open Full Showcase
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="card card-crimson" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 9',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-strong)',
                  background: '#050608',
                }}
              >
                <img
                  src={activeShowcase.imageSrc}
                  alt={activeShowcase.imageAlt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    right: 12,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="badge badge-crimson" style={{ background: 'rgba(6,7,9,0.85)' }}>
                    {activeShowcase.accentTag}
                  </span>
                  <span className="badge badge-emerald" style={{ background: 'rgba(6,7,9,0.85)' }}>
                    Live Capture
                  </span>
                </div>
              </div>

              <div>
                <h3 className="display-font" style={{ margin: '0 0 8px', fontSize: '1.2rem' }}>
                  {activeShowcase.headline}
                </h3>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 12px' }}>
                  {activeShowcase.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {activeShowcase.verifiedSpecs.map((spec) => (
                    <span key={spec} className="badge">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div
              className="card card-crimson"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 24,
                padding: '34px 32px',
              }}
            >
              <div style={{ maxWidth: 640 }}>
                <span className="badge badge-emerald" style={{ marginBottom: 12 }}>
                  Verified Build · {RELEASE_METADATA.tagName} ({RELEASE_METADATA.releaseDateDisplay})
                </span>
                <h2 className="display-font" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', margin: '0 0 10px' }}>
                  Ready for {SITE_CONFIG.productName} on Windows?
                </h2>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  Review the SHA-256 verification steps, system requirements, and Guardian security architecture before installing.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/download" className="btn btn-primary">
                  <Download size={16} />
                  Go to Download
                </Link>
                <Link to="/security" className="btn btn-secondary">
                  Security &amp; Privacy
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Demo Placeholder Modal */}
      {demoModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="ITACHI AI Demo Preview"
          onClick={() => setDemoModalOpen(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 18,
              }}
            >
              <div>
                <span className="badge badge-amber">VIDEO CAPTURE PENDING</span>
                <h3 className="display-font" style={{ margin: '8px 0 0', fontSize: '1.35rem' }}>
                  ITACHI AI {RELEASE_METADATA.tagName} Walkthrough
                </h3>
              </div>
              <button
                type="button"
                className="mobile-menu-btn"
                style={{ display: 'inline-flex' }}
                aria-label="Close demo dialog"
                onClick={() => setDemoModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="placeholder-frame" style={{ marginBottom: 18 }}>
              <div className="placeholder-grid-lines" aria-hidden="true" />
              <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between' }}>
                <span className="badge badge-crimson">DEMO REEL PLACEHOLDER</span>
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  16:9 · 1080p Target
                </span>
              </div>
              <div style={{ position: 'relative', textAlign: 'center' }}>
                <Play size={40} color="var(--crimson-bright)" style={{ margin: '0 auto 10px' }} />
                <p style={{ margin: '0 0 6px', fontWeight: 600 }}>
                  Official v0.9.4 demo recording will be embedded here once supplied.
                </p>
                <p className="mono" style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  No synthetic or staged screen captures are presented as genuine product footage.
                </p>
              </div>
              <div style={{ position: 'relative', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge">Cockpit Showcase</span>
                <span className="badge">Eye Showcase</span>
                <span className="badge">Sharingan Cockpit</span>
                <span className="badge">Sharingan Floating Eye</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/showcase" className="btn btn-secondary btn-sm" onClick={() => setDemoModalOpen(false)}>
                View Showcase Gallery
              </Link>
              <Link to="/features" className="btn btn-primary btn-sm" onClick={() => setDemoModalOpen(false)}>
                Explore All 69+5 Features
              </Link>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .showcase-home-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
