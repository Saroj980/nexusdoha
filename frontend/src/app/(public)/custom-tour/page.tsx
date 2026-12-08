import { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import ContactForm from '@/components/ui/ContactForm';
import { FadeInUp } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Request Custom Tour | Nexus Doha',
  description: 'Tell us your vision and we will craft a tailor-made itinerary for your Doha, Qatar trip.',
};

export default function CustomTourPage() {
  return (
    <>
      <PageHero
        title="Request a Custom Tour"
        subtitle="Your vision, our expertise — tailor-made itineraries for Doha and Qatar"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Custom Tour' }]}
      />
      <section className="section-padding">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}>
            <FadeInUp>
              <div>
                <h2 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  color: 'var(--color-primary-900)',
                  marginBottom: '1rem',
                }}>
                  Tell Us About Your Trip
                </h2>
                <p style={{ color: 'var(--color-gray-600)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                  Whether you have a few hours on a layover, are planning a family holiday, or organizing
                  a corporate incentive — share your dates, group size, interests, and budget. Our team
                  will design a personalized itinerary within 24 hours.
                </p>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  color: 'var(--color-gray-700)',
                  fontSize: '0.9375rem',
                }}>
                  {[
                    'Transit & layover tours from Hamad Airport',
                    'Multi-day stopover and holiday packages',
                    'Family-friendly and senior-accessible routes',
                    'Corporate events and incentive travel',
                    'Complimentary transfers included',
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--color-accent-500)' }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <div className="feature-card" style={{ padding: '2rem' }}>
                <ContactForm defaultSubject="Custom Package" />
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}
