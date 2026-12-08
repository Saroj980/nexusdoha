import PageHero from '@/components/ui/PageHero';
import { FadeInUp } from '@/components/ui/Reveal';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface Section {
  title?: string;
  content?: string | string[];
  list?: string[];
}

interface Props {
  title: string;
  subtitle?: string;
  breadcrumbs: { label: string; href?: string }[];
  sections: Section[];
  cta?: { label: string; href: string };
}

export default function PublicStaticPage({ title, subtitle, breadcrumbs, sections, cta }: Props) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} breadcrumbs={breadcrumbs} />
      <section className="section-padding">
        <div className="container" style={{ maxWidth: 800 }}>
          {sections.map((section, i) => (
            <FadeInUp key={i} delay={i * 0.05}>
              <div style={{ marginBottom: '2.5rem' }}>
                {section.title && (
                  <h2 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    color: 'var(--color-primary-900)',
                    marginBottom: '1rem',
                  }}>
                    {section.title}
                  </h2>
                )}
                {section.content && (Array.isArray(section.content) ? section.content : [section.content]).map((para, j) => (
                  <p key={j} style={{
                    color: 'var(--color-gray-700)',
                    lineHeight: 1.8,
                    marginBottom: '1rem',
                    fontSize: '1.0625rem',
                  }}>
                    {para}
                  </p>
                ))}
                {section.list && (
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.625rem',
                  }}>
                    {section.list.map((item, k) => (
                      <li key={k} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.625rem',
                        color: 'var(--color-gray-700)',
                        lineHeight: 1.6,
                      }}>
                        <span style={{ color: 'var(--color-accent-500)', fontWeight: 700 }}>•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </FadeInUp>
          ))}
          {cta && (
            <FadeInUp>
              <Link href={cta.href} className="btn btn-primary" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1rem',
              }}>
                {cta.label} <ArrowRight size={18} />
              </Link>
            </FadeInUp>
          )}
        </div>
      </section>
    </>
  );
}
