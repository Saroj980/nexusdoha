'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';
import { TESTIMONIALS } from '@/content/site-content';
import Link from 'next/link';

const reviews = TESTIMONIALS.map((t) => ({
  name: t.name,
  location: t.role,
  text: t.text,
  avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=0B3D91&color=fff`,
}));

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: dir === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="section-padding" style={{ background: '#FFFFFF', overflow: 'hidden' }}>
      <div className="container">
        
        <FadeInUp>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'var(--spacing-10)', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ maxWidth: '600px' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem', display: 'block' }}>
                Traveler Stories
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--color-gray-900)', lineHeight: 1.1 }}>
                Guest Testimonials
              </h2>
              <Link href="/testimonials" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '1rem', color: 'var(--color-primary-600)', fontWeight: 600, fontSize: '0.875rem', textDecoration: 'none' }}>
                View all reviews <ArrowRight size={16} />
              </Link>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={() => scroll('left')} style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fff', border: '1px solid var(--color-gray-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--color-gray-700)' }}>
                <ArrowLeft size={18} />
              </button>
              <button onClick={() => scroll('right')} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-gray-900)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </FadeInUp>

        {/* Compact Horizontal Carousel */}
        <div 
          ref={scrollRef}
          className="hide-scrollbar" 
          style={{ 
            display: 'flex', gap: 'var(--spacing-6)', overflowX: 'auto', 
            paddingBottom: '2rem', scrollSnapType: 'x mandatory',
            margin: '0 calc(-50vw + 50%)', padding: '0 calc(50vw - 50%) 2rem calc(50vw - 50%)',
          }}
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ flex: '0 0 clamp(280px, 80vw, 380px)', scrollSnapAlign: 'start' }}
            >
              <div style={{ 
                background: '#F8FAFC', padding: '2rem', 
                borderRadius: '24px', border: '1px solid var(--color-gray-100)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.02)', height: '100%',
                display: 'flex', flexDirection: 'column'
              }}>
                <div style={{ display: 'flex', gap: '2px', color: 'var(--color-accent-500)', marginBottom: '1.25rem' }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                
                <p style={{ color: 'var(--color-gray-700)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem', flexGrow: 1 }}>
                  "{review.text}"
                </p>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={review.avatar} alt={review.name} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }} />
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--color-gray-900)', fontSize: '0.9375rem' }}>{review.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>{review.location}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
