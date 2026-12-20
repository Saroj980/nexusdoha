import PageHero from '@/components/ui/PageHero';
import { FadeInUp } from '@/components/ui/Reveal';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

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
  let titledIndex = 0;

  return (
    <>
      <PageHero title={title} subtitle={subtitle} breadcrumbs={breadcrumbs} />
      <section className="section-padding" style={{ background: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="space-y-6">
            {sections.map((section, i) => {
              const num = section.title ? String(++titledIndex).padStart(2, '0') : null;
              return (
                <FadeInUp key={i} delay={Math.min(i * 0.05, 0.3)}>
                  <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6 sm:p-8 shadow-xs hover:shadow-md hover:border-[var(--color-primary-200)] transition-all duration-300">
                    {section.title && (
                      <div className="flex items-center gap-3.5 mb-4">
                        <span className="inline-flex h-8 min-w-[32px] items-center justify-center rounded-lg bg-[var(--color-primary-600)] px-2 text-xs font-extrabold text-[var(--color-accent-400)]">
                          {num}
                        </span>
                        <h2
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.45rem',
                            color: 'var(--color-primary-900)',
                            margin: 0,
                          }}
                        >
                          {section.title}
                        </h2>
                      </div>
                    )}
                    {section.content &&
                      (Array.isArray(section.content) ? section.content : [section.content]).map((para, j) => (
                        <p
                          key={j}
                          style={{
                            color: 'var(--color-gray-700)',
                            lineHeight: 1.8,
                            marginBottom: j === (Array.isArray(section.content) ? section.content.length - 1 : 0) ? 0 : '0.85rem',
                            fontSize: '1.025rem',
                          }}
                        >
                          {para}
                        </p>
                      ))}
                    {section.list && (
                      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0">
                        {section.list.map((item, k) => (
                          <li
                            key={k}
                            className="flex items-start gap-2.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] px-4 py-3 text-sm text-[var(--color-gray-700)] leading-relaxed"
                          >
                            <CheckCircle2 size={16} className="text-[var(--color-primary-600)] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </FadeInUp>
              );
            })}
          </div>

          {cta && (
            <FadeInUp>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--color-primary-600)] px-7 py-6 text-white shadow-md">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-400)]">
                    Nexus Doha Concierge
                  </p>
                  <p className="text-lg font-bold text-white mt-0.5">
                    Ready to plan your Doha experience?
                  </p>
                </div>
                <Link
                  href={cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-500)] px-6 py-3 text-sm font-extrabold text-[#030f24] shadow-sm hover:bg-[var(--color-accent-400)] transition-colors"
                >
                  {cta.label} <ArrowRight size={17} />
                </Link>
              </div>
            </FadeInUp>
          )}
        </div>
      </section>
    </>
  );
}
