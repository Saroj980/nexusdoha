'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plane, Landmark, Mountain, Calendar, Sparkles } from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Reveal';
import { CORE_SERVICES } from '@/content/site-content';

const iconMap: Record<string, React.ElementType> = {
  plane: Plane,
  landmark: Landmark,
  mountain: Mountain,
  calendar: Calendar,
  sparkles: Sparkles,
};

export default function TravelCategories() {
  return (
    <section className="section-padding" style={{ background: '#F8FAFC' }}>
      <div className="container">
        <FadeInUp>
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-12)', maxWidth: 640, margin: '0 auto var(--spacing-12)' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              Our Services
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-gray-900)', lineHeight: 1.15, marginTop: '0.75rem' }}>
              Experiences for Every Schedule
            </h2>
          </div>
        </FadeInUp>

        <StaggerContainer>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-6)' }}>
            {CORE_SERVICES.map((cat, i) => {
              const Icon = iconMap[cat.icon] || Plane;
              return (
                <StaggerItem key={cat.title}>
                  <Link href={cat.href} style={{ textDecoration: 'none' }}>
                    <motion.div
                      className="group"
                      whileHover={{ y: -8 }}
                      style={{
                        background: i % 2 === 0 ? 'linear-gradient(135deg, #ebf0f8 0%, #ffffff 100%)' : 'linear-gradient(135deg, #fef6e9 0%, #ffffff 100%)',
                        borderRadius: '24px',
                        padding: '2rem 1.75rem',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                        border: '1px solid var(--color-gray-100)',
                        cursor: 'pointer',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                      }}
                    >
                      <div style={{
                        width: '56px', height: '56px', borderRadius: '14px',
                        background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.05)', marginBottom: '1.25rem',
                        color: i % 2 === 0 ? 'var(--color-primary-600)' : 'var(--color-accent-500)',
                      }}>
                        <Icon size={26} />
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--color-gray-900)', marginBottom: '0.625rem' }}>
                        {cat.title}
                      </h3>
                      <p style={{ color: 'var(--color-gray-600)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                        {cat.desc}
                      </p>
                    </motion.div>
                  </Link>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
