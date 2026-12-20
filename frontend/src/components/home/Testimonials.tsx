'use client';

import React from 'react';
import { Star, ArrowRight, ShieldCheck } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';
import { TESTIMONIALS } from '@/content/site-content';
import Link from 'next/link';

const reviews = TESTIMONIALS.map((t) => ({
  name: t.name,
  location: t.role,
  text: t.text,
  avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0B3D91&color=fff`,
}));

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <div
      style={{
        width: 'clamp(290px, 30vw, 370px)',
        flexShrink: 0,
        background: '#F8FAFC',
        padding: '1.75rem',
        borderRadius: '20px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 6px 20px rgba(11, 61, 145, 0.04)',
        display: 'flex',
        flexDirection: 'column',
      }}
      className="hover:border-[var(--color-primary-300)] hover:bg-white transition-all duration-300"
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '3px', color: 'var(--color-accent-500)' }}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-primary-600)]">
          <ShieldCheck size={13} /> Verified
        </span>
      </div>

      <p style={{ color: 'var(--color-gray-700)', fontSize: '0.9375rem', lineHeight: 1.65, marginBottom: '1.5rem', flexGrow: 1 }}>
        &ldquo;{review.text}&rdquo;
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', paddingTop: '0.75rem', borderTop: '1px solid #e2e8f0' }}>
        <img
          src={review.avatar}
          alt={review.name}
          style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-accent-400)' }}
        />
        <div>
          <div style={{ fontWeight: 700, color: 'var(--color-gray-900)', fontSize: '0.9rem' }}>{review.name}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>{review.location}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const marqueeList = [...reviews, ...reviews];

  return (
    <section className="section-padding" style={{ background: '#FFFFFF', overflow: 'hidden' }}>
      <div className="container">
        <FadeInUp>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'var(--spacing-10)', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ maxWidth: '620px' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.75rem', display: 'block' }}>
                In Our Travellers&apos; Own Words
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', color: 'var(--color-gray-900)', lineHeight: 1.1, marginBottom: '0.75rem' }}>
                Guest Testimonials
              </h2>
              <div className="swotah-accent-bar mb-4">
                <span style={{ width: '28px', background: 'var(--color-primary-600)' }} />
                <span style={{ width: '20px', background: 'var(--color-accent-500)' }} />
                <span style={{ width: '14px', background: 'var(--color-primary-400)' }} />
                <span style={{ width: '10px', background: 'var(--color-accent-300)' }} />
                <span style={{ width: '8px', background: 'var(--color-primary-800)' }} />
              </div>
              <Link href="/testimonials" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-primary-600)', fontWeight: 600, fontSize: '0.875rem', textDecoration: 'none' }}>
                View all reviews <ArrowRight size={16} />
              </Link>
            </div>

            <div className="inline-flex items-center gap-3 rounded-full border border-[var(--color-gray-200)] bg-[#F8FAFC] px-5 py-2.5 shadow-xs">
              <div className="flex items-center gap-1 text-[var(--color-accent-500)]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm font-bold text-[var(--color-gray-900)]">4.9 / 5.0</span>
              <span className="text-xs text-[var(--color-gray-500)]">Verified Doha Guests</span>
            </div>
          </div>
        </FadeInUp>
      </div>

      {/* Swotah-style Dual-Row Infinite Marquee with Edge Fade */}
      <div className="swotah-marquee-wrap swotah-marquee-mask space-y-6">
        <div className="swotah-marquee-track gap-6 px-3">
          {marqueeList.map((review, index) => (
            <ReviewCard key={`row1-${index}`} review={review} />
          ))}
        </div>
        <div className="swotah-marquee-track-reverse gap-6 px-3">
          {[...marqueeList].reverse().map((review, index) => (
            <ReviewCard key={`row2-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
