'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { FadeInUp, ScaleIn } from '@/components/ui/Reveal';

export default function WorldMap() {
  return (
    <section className="section-padding" style={{ background: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        <FadeInUp>
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-16)' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem', display: 'block' }}>
              Global Reach, Local Expertise
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: 'var(--color-gray-900)', lineHeight: 1.1 }}>
              Connecting the World to Qatar
            </h2>
          </div>
        </FadeInUp>

        <div style={{ position: 'relative', width: '100%', maxWidth: '1000px', margin: '0 auto', aspectRatio: '16/9' }}>
          
          {/* Map Graphic */}
          <ScaleIn>
            <div style={{ width: '100%', height: '100%', opacity: 0.15, background: 'url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg") no-repeat center center', backgroundSize: 'contain', filter: 'grayscale(100%)' }} />
          </ScaleIn>

          {/* Animated Flight Paths (SVG Overlay) */}
          <svg 
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 5, pointerEvents: 'none' }}
            viewBox="0 0 1000 562.5"
            preserveAspectRatio="none"
          >
            {/* North America to Doha: M 200 168 Q 375 50 550 281.25 */}
            <motion.path 
              d="M 200 168 Q 375 50 550 281.25"
              fill="none"
              stroke="url(#gradient-path)"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.6 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
            />
            {/* Europe to Doha: M 480 140 Q 550 150 550 281.25 */}
            <motion.path 
              d="M 480 140 Q 560 150 550 281.25"
              fill="none"
              stroke="url(#gradient-path)"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.6 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
            />
            {/* Asia Pacific to Doha: M 800 393 Q 675 450 550 281.25 */}
            <motion.path 
              d="M 800 393 Q 675 450 550 281.25"
              fill="none"
              stroke="url(#gradient-path)"
              strokeWidth="2"
              strokeDasharray="5 5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.6 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, delay: 1.5, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="gradient-path" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--color-primary-400)" />
                <stop offset="100%" stopColor="var(--color-accent-500)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Central Hub: Nexus Doha */}
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
            style={{ position: 'absolute', top: '50%', left: '55%', transform: 'translate(-50%, -50%)', zIndex: 10 }}
          >
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--color-accent-500)', boxShadow: '0 0 20px var(--color-accent-500)', zIndex: 2 }} />
              {/* Expanding Ripple 1 */}
              <motion.div 
                animate={{ scale: [1, 4], opacity: [0.6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                style={{ position: 'absolute', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--color-accent-500)' }} 
              />
              {/* Expanding Ripple 2 */}
              <motion.div 
                animate={{ scale: [1, 4], opacity: [0.4, 0] }}
                transition={{ duration: 2.5, delay: 1.25, repeat: Infinity, ease: "easeOut" }}
                style={{ position: 'absolute', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--color-accent-500)' }} 
              />
              <div style={{ position: 'absolute', top: '-35px', background: '#fff', padding: '6px 16px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-primary-900)', boxShadow: 'var(--shadow-lg)', whiteSpace: 'nowrap' }}>
                Nexus Doha
              </div>
            </div>
          </motion.div>

          {/* Regional Connection Pins */}
          {[
            { top: '30%', left: '20%', label: 'North America', delay: 0.5 },
            { top: '25%', left: '48%', label: 'Europe', delay: 1.0 },
            { top: '70%', left: '80%', label: 'Asia Pacific', delay: 1.5 },
          ].map((pin, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: pin.delay }}
              style={{ position: 'absolute', top: pin.top, left: pin.left, transform: 'translate(-50%, -50%)', zIndex: 8 }}
            >
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--color-primary-500)', zIndex: 2 }} />
                <motion.div 
                  animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: pin.delay }}
                  style={{ position: 'absolute', top: 0, width: '12px', height: '12px', borderRadius: '50%', background: 'var(--color-primary-400)' }} 
                />
                <div style={{ position: 'absolute', top: '100%', marginTop: '8px', background: 'var(--color-gray-900)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '0.65rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {pin.label}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Floating Stats */}
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ position: 'absolute', bottom: '10%', left: '5%', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', padding: '1.25rem 1.5rem', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--color-gray-100)', zIndex: 20 }}
          >
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--color-primary-600)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>10k+</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Happy<br/>Travelers</div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{ position: 'absolute', top: '15%', right: '5%', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', padding: '1.25rem 1.5rem', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid var(--color-gray-100)', zIndex: 20 }}
          >
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--color-accent-500)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>50+</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-600)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>Luxury<br/>Partners</div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
