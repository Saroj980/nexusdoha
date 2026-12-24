'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plane, Landmark, Compass, Calendar, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Reveal';
import { CORE_SERVICES } from '@/content/site-content';

const iconMap: Record<string, React.ElementType> = {
  plane: Plane,
  landmark: Landmark,
  mountain: Compass,
  calendar: Calendar,
  sparkles: SlidersHorizontal,
};

const RIBBON_ITEMS = [
  'Hamad Airport Meet & Assist',
  '8+ & 12+ Hour Transit Tours',
  'Khor Al Adaid Desert Safaris',
  'VIP Corporate & MICE Events',
  'Tailor-Made Doha Stopovers',
  'Senior & Family Friendly Care',
];

export default function TravelCategories() {
  const ribbonLoop = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <section className="section-padding" style={{ background: '#F8FAFC', overflow: 'hidden' }}>
      <div className="container">
        <FadeInUp>
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto var(--spacing-12)' }}>
            <span className="dt-eyebrow-pill mb-3">
              <span className="dt-eyebrow-dot" />
              Our Services
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: 'var(--color-gray-900)',
                lineHeight: 1.15,
                marginTop: '0.5rem',
              }}
            >
              Experiences for{' '}
              <img src="/herobanner2.jpeg" alt="" aria-hidden="true" className="dt-inline-pill-img" />{' '}
              Every Schedule
            </h2>
            <div className="swotah-accent-bar justify-center mt-4 mb-4">
              <span style={{ width: '28px', background: 'var(--color-primary-600)' }} />
              <span style={{ width: '20px', background: 'var(--color-accent-500)' }} />
              <span style={{ width: '14px', background: 'var(--color-primary-400)' }} />
              <span style={{ width: '10px', background: 'var(--color-accent-300)' }} />
            </div>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '1rem', lineHeight: 1.65 }}>
              From swift layover adventures to multi-day cultural escapes and executive retreats.
            </p>
          </div>
        </FadeInUp>

        <StaggerContainer>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-6)' }}>
            {CORE_SERVICES.map((cat, i) => {
              const Icon = iconMap[cat.icon] || Plane;
              const isGold = i % 2 === 1;
              return (
                <StaggerItem key={cat.title}>
                  <Link href={cat.href} style={{ textDecoration: 'none' }} className="block h-full">
                    <motion.div
                      className="swotah-tour-card group h-full flex flex-col p-7"
                      whileHover={{ y: -6 }}
                    >
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className={`flex h-13 w-13 items-center justify-center rounded-2xl ${
                            isGold
                              ? 'bg-[var(--color-accent-50)] text-[var(--color-accent-600)]'
                              : 'bg-[var(--color-primary-50)] text-[var(--color-primary-600)]'
                          }`}
                        >
                          <Icon size={24} />
                        </div>
                        <span className="text-xs font-extrabold text-[var(--color-gray-400)]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3
                        style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '0.6rem' }}
                        className="font-bold text-[var(--color-gray-900)] group-hover:text-[var(--color-primary-600)] transition-colors"
                      >
                        {cat.title}
                      </h3>
                      <p className="text-sm text-[var(--color-gray-600)] leading-relaxed flex-1 mb-5">
                        {cat.desc}
                      </p>
                      <div className="pt-3 border-t border-[var(--color-gray-200)] flex items-center justify-between text-xs font-bold text-[var(--color-primary-600)]">
                        <span>Explore</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                      <div className="swotah-tour-card-bar" />
                    </motion.div>
                  </Link>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>
      </div>

      {/* DreamsTour-Inspired Angled Dual-Track Marquee Ribbon */}
      <div className="mt-14 space-y-2.5 select-none">
        <div className="swotah-marquee-wrap bg-[var(--color-primary-600)] py-2.5 text-white -rotate-1 scale-[1.02] shadow-sm">
          <div className="swotah-marquee-track gap-8 text-xs font-bold uppercase tracking-[0.16em]">
            {ribbonLoop.map((label, idx) => (
              <span key={`r1-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
                <span>{label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)]" />
              </span>
            ))}
          </div>
        </div>
        <div className="swotah-marquee-wrap bg-[var(--color-accent-500)] py-2.5 text-[#030f24] rotate-1 scale-[1.02] shadow-sm">
          <div className="swotah-marquee-track-reverse gap-8 text-xs font-extrabold uppercase tracking-[0.16em]">
            {ribbonLoop.map((label, idx) => (
              <span key={`r2-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
                <span>{label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-700)]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
