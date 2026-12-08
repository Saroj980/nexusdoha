'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Plane, Calendar } from 'lucide-react';
import { FadeInUp, ScaleIn } from '@/components/ui/Reveal';

export default function InspirationCTA() {
  return (
    <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', background: '#FFFFFF' }}>
      
      {/* Subtle Corner Gradients */}
      <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '60vw', height: '60vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(11,61,145,0.04) 0%, transparent 60%)', filter: 'blur(60px)', zIndex: 0 }} />
      <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '50vw', height: '50vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 60%)', filter: 'blur(60px)', zIndex: 0 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <ScaleIn>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '64px', height: '64px', borderRadius: '50%', background: 'var(--color-gray-50)', border: '1px solid var(--color-gray-200)', color: 'var(--color-primary-600)', marginBottom: '2rem', boxShadow: '0 10px 25px rgba(0,0,0,0.02)' }}>
              <Plane size={28} />
            </div>
          </ScaleIn>

          <FadeInUp>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--color-gray-900)', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
              Request a Custom Tour
            </h2>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
              Your vision, our expertise. Tell us your dates, interests, and group size — we will craft a tailor-made Doha itinerary just for you.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
              <Link href="/custom-tour" style={{ textDecoration: 'none' }}>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ 
                    background: 'var(--color-accent-500)', color: '#fff', 
                    padding: '1.25rem 3rem', borderRadius: '99px', fontSize: '1.125rem', fontWeight: 600,
                    border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem',
                    boxShadow: '0 10px 30px rgba(245,166,35,0.25)'
                  }}
                >
                  Request Custom Tour <ArrowRight size={20} />
                </motion.button>
              </Link>
            </div>
          </FadeInUp>
        </div>

        {/* Floating Abstract Cards */}
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: 'absolute', top: '20%', left: '5%', background: '#fff', padding: '1rem', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', border: '1px solid var(--color-gray-100)', display: 'flex', alignItems: 'center', gap: '1rem' }}
        >
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-accent-50)', color: 'var(--color-accent-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Calendar size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-gray-900)' }}>Flexible Dates</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Free cancellation</div>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ position: 'absolute', bottom: '15%', right: '5%', background: '#fff', padding: '1rem', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', border: '1px solid var(--color-gray-100)', display: 'flex', alignItems: 'center', gap: '1rem' }}
        >
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-primary-50)', color: 'var(--color-primary-600)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>24/7</span>
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-gray-900)' }}>Local Concierge</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Always available</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
