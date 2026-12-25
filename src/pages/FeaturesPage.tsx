import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Search, Shield, SlidersHorizontal } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import {
  FEATURE_CATEGORIES,
  FEATURE_INVENTORY,
  SUITE_MODULES,
  VERIFIED_KNOWN_LIMITS,
  type FeatureCategoryId,
} from '../config/features';

export function FeaturesPage() {
  const [selectedCategory, setSelectedCategory] = useState<FeatureCategoryId | 'all'>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return FEATURE_CATEGORIES.filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        const items = FEATURE_INVENTORY.filter((item) => {
          if (item.category !== cat.id) return false;
          if (!normalizedQuery) return true;
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            item.sourceRef.toLowerCase().includes(normalizedQuery) ||
            item.code.toLowerCase().includes(normalizedQuery)
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const totalMatching = filteredCategories.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <>
      <PageMeta
        title="Features — ITACHI AI v0.9.4 (69 Capabilities + 5 Intelligence Modules)"
        description="Complete verified 69-feature inventory and the five v0.9.4 Personal Intelligence Suite modules in ITACHI AI."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Verified Feature Catalogue · v0.9.4</span>
          <h1>69 Preserved Features + 5 Intelligence Modules</h1>
          <p>
            Every existing capability from v0.9.0–v0.9.3 is preserved alongside the five v0.9.4 Personal Intelligence Suite modules. Features are labeled honestly by default status and hardware conditions.
          </p>
        </div>
      </section>

      {/* Five Major v0.9.4 Modules */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="v0.9.4 Personal Intelligence Suite"
            title="Five Integrated Intelligence Modules"
            description="Built onto the shared SQLite WAL database, GuardianService risk engine, and Itachi.Control settings tabs."
          />

          <div className="grid-2">
            {SUITE_MODULES.map((mod, idx) => (
              <Reveal key={mod.id} delayMs={idx * 50}>
                <article
                  className="card card-interactive card-crimson"
                  style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <h3 className="display-font" style={{ margin: '0 0 4px', fontSize: '1.24rem' }}>
                        {mod.name}
                      </h3>
                      <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--crimson-bright)' }}>
                        {mod.settingsTab}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {mod.toolNames.map((t) => (
                        <span key={t} className="badge mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>{mod.tagline}</p>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                    {mod.description}
                  </p>

                  <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    {mod.architecturePoints.map((pt) => (
                      <li key={pt} style={{ marginBottom: 5 }}>
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div
                    className="notice-banner emerald"
                    style={{ marginTop: 'auto', padding: '12px 14px', fontSize: '0.84rem' }}
                  >
                    <Shield size={16} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{mod.safetyBoundary}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 10-Category Filterable Inventory */}
      <section
        className="section"
        style={{ borderTop: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.01)' }}
      >
        <div className="container">
          <SectionHeader
            eyebrow="Complete Inventory"
            title="All 10 Capability Categories"
            description="Search by capability name, tool identifier, or filter by category."
          />

          {/* Search + Category Filter Bar */}
          <div className="card" style={{ marginBottom: 28, padding: 18 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 14,
              }}
            >
              <div style={{ position: 'relative', flex: '1 1 280px' }}>
                <Search
                  size={16}
                  color="var(--text-muted)"
                  style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter features (e.g. Recall, DPAPI, Gmail, mouse_action, OCR)..."
                  aria-label="Filter features"
                  style={{
                    width: '100%',
                    padding: '10px 14px 10px 38px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-obsidian)',
                    color: 'var(--text-primary)',
                    fontSize: '0.92rem',
                  }}
                />
              </div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <SlidersHorizontal size={14} style={{ display: 'inline', marginRight: 6 }} />
                Showing {totalMatching} of {FEATURE_INVENTORY.length} items
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className={`eye-state-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Categories (74)
              </button>
              {FEATURE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`eye-state-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Category Groups */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {filteredCategories.map(({ category, items }) => (
              <div key={category.id}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    flexWrap: 'wrap',
                    gap: 10,
                    marginBottom: 16,
                    paddingBottom: 10,
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <h3 className="display-font" style={{ margin: '0 0 4px', fontSize: '1.35rem' }}>
                      {category.name}
                    </h3>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="badge badge-crimson">{category.badge}</span>
                </div>

                <div className="grid-3">
                  {items.map((item) => (
                    <article
                      key={item.code}
                      className="card"
                      style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--crimson-bright)' }}>
                          #{item.code}
                        </span>
                        <span
                          className={`badge ${
                            item.status === 'verified'
                              ? 'badge-emerald'
                              : item.status === 'opt-in'
                                ? 'badge-crimson'
                                : 'badge-amber'
                          }`}
                        >
                          {item.status === 'verified' && <CheckCircle2 size={11} />}
                          {item.status === 'verified'
                            ? 'Verified'
                            : item.status === 'opt-in'
                              ? 'Opt-In'
                              : 'Hardware Conditional'}
                        </span>
                      </div>

                      <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{item.name}</h4>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        {item.description}
                      </p>
                      {item.conditionNote && (
                        <p
                          style={{
                            margin: 0,
                            fontSize: '0.8rem',
                            color: '#fbbf24',
                            background: 'var(--amber-soft)',
                            padding: '6px 9px',
                            borderRadius: 6,
                          }}
                        >
                          {item.conditionNote}
                        </p>
                      )}
                      <div
                        className="mono"
                        style={{
                          marginTop: 'auto',
                          paddingTop: 6,
                          fontSize: '0.72rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        Module: {item.sourceRef}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Verified Known Limits */}
          <div className="notice-banner amber" style={{ marginTop: 48 }}>
            <AlertTriangle size={20} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <h3 className="display-font" style={{ margin: '0 0 8px', fontSize: '1.1rem' }}>
                Verified Boundaries &amp; Known Release Limits (v0.9.4)
              </h3>
              <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {VERIFIED_KNOWN_LIMITS.map((lim) => (
                  <li key={lim} style={{ marginBottom: 5 }}>
                    {lim}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
