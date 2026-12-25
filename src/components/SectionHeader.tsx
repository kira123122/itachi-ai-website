interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({ eyebrow, title, description, align = 'left' }: SectionHeaderProps) {
  return (
    <div
      style={{
        textAlign: align,
        maxWidth: align === 'center' ? 760 : 800,
        margin: align === 'center' ? '0 auto 44px' : '0 0 36px',
      }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className="display-font"
        style={{
          fontSize: 'clamp(1.65rem, 3vw, 2.35rem)',
          margin: '14px 0 10px',
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>
      {description && (
        <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.02rem' }}>{description}</p>
      )}
    </div>
  );
}
