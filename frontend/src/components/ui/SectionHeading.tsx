interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ label, title, subtitle, centered = false }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${centered ? 'centered' : ''}`}>
      {label && <span className="section-heading-label">{label}</span>}
      <h2 className="section-heading-title">{title}</h2>
      <div className="section-heading-line" />
      {subtitle && <p className="section-heading-subtitle">{subtitle}</p>}
    </div>
  );
}
