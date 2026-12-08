import { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import { TESTIMONIALS } from '@/content/site-content';
import { FadeInUp } from '@/components/ui/Reveal';
import { Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Testimonials | Nexus Doha',
  description: 'Read what our guests say about their experiences with Nexus Doha Tourism Services.',
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Guest Testimonials"
        subtitle="Real stories from travelers, families, and corporate clients"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Testimonials' }]}
      />
      <section className="section-padding">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            {TESTIMONIALS.map((t, i) => (
              <FadeInUp key={t.name} delay={i * 0.06}>
                <div className="feature-card" style={{ height: '100%' }}>
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} size={16} fill="var(--color-accent-500)" color="var(--color-accent-500)" />
                    ))}
                  </div>
                  <p style={{
                    color: 'var(--color-gray-700)',
                    lineHeight: 1.7,
                    fontSize: '0.9375rem',
                    marginBottom: '1.25rem',
                    fontStyle: 'italic',
                  }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <p style={{ fontWeight: 700, color: 'var(--color-primary-900)' }}>{t.name}</p>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>{t.role}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
