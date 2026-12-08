import { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import { DOHA_ATTRACTIONS } from '@/content/site-content';
import { FadeInUp } from '@/components/ui/Reveal';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Doha Top Attractions | Nexus Doha',
  description: 'Discover the top 10 attractions and most visited places in Doha, Qatar.',
};

export default function AttractionsPage() {
  return (
    <>
      <PageHero
        title="Doha Top Attractions"
        subtitle="The most visited places and must-see experiences in Qatar's capital"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Attractions' }]}
      />
      <section className="section-padding">
        <div className="container">
          <FadeInUp>
            <p style={{
              color: 'var(--color-gray-600)',
              fontSize: '1.125rem',
              lineHeight: 1.7,
              maxWidth: 720,
              marginBottom: '3rem',
            }}>
              From ancient souqs to futuristic skylines, Doha offers a captivating blend of heritage and innovation.
              Explore these iconic destinations on our city tours, transit packages, and stopover itineraries.
            </p>
          </FadeInUp>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            {DOHA_ATTRACTIONS.map((place, i) => (
              <FadeInUp key={place.name} delay={i * 0.04}>
                <div className="feature-card" style={{ height: '100%' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--color-primary-600)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.75rem',
                  }}>
                    <MapPin size={14} />
                    Attraction {i + 1}
                  </div>
                  <h3 className="feature-title">{place.name}</h3>
                  <p className="feature-text">{place.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
          <FadeInUp>
            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <Link href="/packages" className="btn btn-primary" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                View Tours Including These Attractions <ArrowRight size={18} />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
