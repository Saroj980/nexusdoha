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
      <section className="section-padding" style={{ background: '#FAF8F5' }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="divide-y divide-[#E5E0D8] rounded-2xl border border-[#E5E0D8] bg-white px-6 sm:px-10 py-2">
            {sections.map((section, i) => {
              const num = section.title ? String(++titledIndex).padStart(2, '0') : null;
              return (
                <FadeInUp key={i} delay={Math.min(i * 0.04, 0.24)}>
                  <div className="py-7">
                    {section.title && (
                      <div className="flex items-baseline gap-3.5 mb-3">
                        <span className="text-xs font-extrabold tracking-wider text-[#0B3D91]">
                          {num}
                        </span>
                        <h2
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.55rem',
                            color: '#061A3A',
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
                            color: '#334155',
                            lineHeight: 1.8,
                            marginBottom: j === (Array.isArray(section.content) ? section.content.length - 1 : 0) ? 0 : '0.85rem',
                            fontSize: '1rem',
                          }}
                        >
                          {para}
                        </p>
                      ))}
                    {section.list && (
                      <ul className="mt-4 space-y-2.5 list-none p-0">
                        {section.list.map((item, k) => (
                          <li
                            key={k}
                            className="flex items-start gap-2.5 text-sm text-[#334155] leading-relaxed"
                          >
                            <CheckCircle2 size={16} className="text-[#0B3D91] shrink-0 mt-0.5" />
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
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#061A3A] px-7 py-6 text-white shadow-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
                    Nexus Doha Operations Desk
                  </p>
                  <p className="text-lg font-bold text-white mt-0.5">
                    Questions about your Doha itinerary or booking?
                  </p>
                </div>
                <Link
                  href={cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-6 py-3 text-sm font-extrabold text-[#061A3A] hover:bg-[#f7ad4d] transition-colors"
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
