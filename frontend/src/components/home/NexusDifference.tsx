'use client';

import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Reveal';
import { DIFFERENTIATORS } from '@/content/site-content';

export default function NexusDifference() {
  return (
    <section className="section-padding" style={{ background: 'linear-gradient(180deg, var(--color-primary-50) 0%, #fff 100%)' }}>
      <div className="container">
        <FadeInUp>
          <div style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: 640, margin: '0 auto 3rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              The Nexus Doha Difference
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--color-primary-900)', marginTop: '0.75rem', lineHeight: 1.15 }}>
              Care for Every Generation
            </h2>
            <p style={{ color: 'var(--color-gray-600)', marginTop: '1rem', lineHeight: 1.7 }}>
              We are a truly inclusive tour operator — family travel, senior comfort, and seamless logistics are at the heart of everything we do.
            </p>
          </div>
        </FadeInUp>
        <StaggerContainer>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {DIFFERENTIATORS.map((item) => (
              <StaggerItem key={item.title}>
                <div className="feature-card" style={{ height: '100%', textAlign: 'center', padding: '2rem 1.5rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{item.emoji}</div>
                  <h3 className="feature-title">{item.title}</h3>
                  <p className="feature-text">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
