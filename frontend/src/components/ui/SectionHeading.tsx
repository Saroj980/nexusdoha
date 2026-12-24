interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${centered ? 'centered text-center' : ''}`}>
      {label && (
        <span className="dt-eyebrow-pill mb-3">
          <span className="dt-eyebrow-dot" />
          {label}
        </span>
      )}
      <h2 className="section-heading-title">{title}</h2>
      <div className={`swotah-accent-bar mt-3 mb-4 ${centered ? 'justify-center' : ''}`}>
        <span style={{ width: '28px', background: 'var(--color-primary-600)' }} />
        <span style={{ width: '20px', background: 'var(--color-accent-500)' }} />
        <span style={{ width: '14px', background: 'var(--color-primary-400)' }} />
        <span style={{ width: '10px', background: 'var(--color-accent-300)' }} />
        <span style={{ width: '8px', background: 'var(--color-primary-800)' }} />
      </div>
      {subtitle && <p className="section-heading-subtitle">{subtitle}</p>}
    </div>
  );
}
