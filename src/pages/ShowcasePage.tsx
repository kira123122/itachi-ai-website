import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SHOWCASE_ITEMS, type ShowcaseItem } from '../config/showcase';

type FilterCat = 'All' | ShowcaseItem['category'];

export function ShowcasePage() {
  const [filter, setFilter] = useState<FilterCat>('All');
  const [selected, setSelected] = useState<ShowcaseItem | null>(null);

  const categories: FilterCat[] = ['All', 'Cockpit', 'Eye'];
  const items = SHOWCASE_ITEMS.filter((item) => filter === 'All' || item.category === filter);

  return (
    <>
      <PageMeta
        title="Showcase — ITACHI AI Cockpit & Sharingan Eye"
        description="Official ITACHI AI application captures: Normal Cockpit, Normal Eye, Sharingan Cockpit, and Sharingan Floating Eye."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Application Showcase</span>
          <h1>Cockpit &amp; Sharingan Eye Showcase</h1>
          <p>
            Genuine desktop captures of ITACHI AI in action: Normal Cockpit, Normal Eye, Sharingan Cockpit, and Sharingan Floating Eye. Click any frame to inspect full size.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`eye-state-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {items.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 55}>
                <article
                  className="card card-interactive card-crimson"
                  style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    aria-label={`Inspect ${item.title} full size`}
                    style={{
                      position: 'relative',
                      aspectRatio: '16 / 9',
                      width: '100%',
                      padding: 0,
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: '1px solid var(--border-strong)',
                      background: '#050608',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 'auto 10px 10px 10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 8,
                        pointerEvents: 'none',
                      }}
                    >
                      <span className="badge badge-crimson" style={{ background: 'rgba(6,7,9,0.84)' }}>
                        {item.accentTag}
                      </span>
                      <span
                        className="badge"
                        style={{ background: 'rgba(6,7,9,0.84)', color: 'var(--text-primary)' }}
                      >
                        <Maximize2 size={11} />
                        Zoom
                      </span>
                    </div>
                  </button>

                  <div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--crimson-bright)', marginBottom: 4 }}>
                      {item.category}
                    </div>
                    <h2 className="display-font" style={{ margin: '0 0 8px', fontSize: '1.2rem' }}>
                      {item.title}
                    </h2>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      {item.description}
                    </p>
                  </div>

                  <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {item.verifiedSpecs.map((spec) => (
                      <span key={spec} className="badge">
                        {spec}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="modal-panel" style={{ maxWidth: 960 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <span className="badge badge-crimson">{selected.accentTag}</span>
                <h3 className="display-font" style={{ margin: '8px 0 0', fontSize: '1.35rem' }}>
                  {selected.headline}
                </h3>
              </div>
              <button
                type="button"
                className="mobile-menu-btn"
                style={{ display: 'inline-flex' }}
                aria-label="Close modal"
                onClick={() => setSelected(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid var(--border-strong)',
                background: '#050608',
                marginBottom: 16,
              }}
            >
              <img
                src={selected.imageSrc}
                alt={selected.imageAlt}
                style={{ width: '100%', height: 'auto', maxHeight: '68vh', objectFit: 'contain' }}
              />
            </div>

            <p style={{ color: 'var(--text-secondary)', margin: '0 0 12px' }}>{selected.description}</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {selected.verifiedSpecs.map((spec) => (
                <span key={spec} className="badge">
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
