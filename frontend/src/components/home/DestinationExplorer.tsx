'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';

interface Destination {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
  region?: string;
}

export default function DestinationExplorer({ destinations = [] }: { destinations: Destination[] }) {
  const [activeRegion, setActiveRegion] = useState<string>('All');
  
  const regions = ['All', ...Array.from(new Set(destinations.map(d => d.region || 'Qatar')))];
  
  const filteredDestinations = activeRegion === 'All' 
    ? destinations.slice(0, 4) // Show 4 max for the layout
    : destinations.filter(d => (d.region || 'Qatar') === activeRegion).slice(0, 4);

  return (
    <section className="section-padding" style={{ background: '#FFFFFF' }}>
      <style>{`
        .dest-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--spacing-6);
        }
        .dest-card-large, .dest-card-small {
          grid-column: span 1;
        }
        @media (min-width: 1024px) {
          .dest-grid {
            grid-template-columns: repeat(12, 1fr);
          }
          .dest-card-large { grid-column: span 8; }
          .dest-card-small { grid-column: span 4; }
        }
      `}</style>
      <div className="container">
        
        <FadeInUp>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 'var(--spacing-10)' }}>
            <span className="dt-eyebrow-pill mb-3">
              <span className="dt-eyebrow-dot" />
              Curated Escapes
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: 'var(--color-gray-900)', lineHeight: 1.1, maxWidth: '640px', marginBottom: '1rem' }}>
              Discover the{' '}
              <img src="/hero-banner3.jpeg" alt="" aria-hidden="true" className="dt-inline-pill-img" />{' '}
              Extraordinary
            </h2>
            <div className="swotah-accent-bar mb-6">
              <span style={{ width: '28px', background: 'var(--color-primary-600)' }} />
              <span style={{ width: '20px', background: 'var(--color-accent-500)' }} />
              <span style={{ width: '14px', background: 'var(--color-primary-400)' }} />
              <span style={{ width: '10px', background: 'var(--color-accent-300)' }} />
              <span style={{ width: '8px', background: 'var(--color-primary-800)' }} />
            </div>
          </div>
          
          {/* Elegant Pill Filters */}
          <div 
            className="hide-scrollbar"
            style={{ 
              display: 'flex', gap: '0.75rem', marginBottom: 'var(--spacing-10)',
              overflowX: 'auto', paddingBottom: '0.5rem', justifyContent: 'center'
            }}
          >
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                style={{
                  padding: '0.6rem 1.5rem',
                  borderRadius: '99px',
                  border: '1px solid',
                  borderColor: activeRegion === region ? 'var(--color-primary-600)' : 'var(--color-gray-200)',
                  background: activeRegion === region ? 'var(--color-primary-600)' : '#FFFFFF',
                  color: activeRegion === region ? '#FFFFFF' : 'var(--color-gray-700)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: activeRegion === region ? '0 4px 15px rgba(11,61,145,0.2)' : 'none'
                }}
              >
                {region}
              </button>
            ))}
          </div>
        </FadeInUp>

        {/* Asymmetrical Destination Layout (1 Large, 3 Small) */}
        <div className="dest-grid">
          {filteredDestinations.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', padding: '4rem 0', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'var(--color-gray-100)', color: 'var(--color-gray-400)', marginBottom: '1.5rem' }}>
                <Search size={32} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--color-gray-900)', marginBottom: '0.5rem' }}>
                No Destinations Found
              </h3>
              <p style={{ color: 'var(--color-gray-500)' }}>Try selecting a different region.</p>
            </div>
          ) : (
            filteredDestinations.map((dest, index) => {
              const isLarge = index === 0;
              return (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={isLarge ? 'dest-card-large' : 'dest-card-small'}
                >
                  <Link href={`/packages?destination=${dest.slug}`} style={{ display: 'block', height: '100%', textDecoration: 'none' }}>
                    <motion.div 
                      className="group"
                      whileHover="hover"
                      style={{ position: 'relative', height: isLarge ? '500px' : '300px', borderRadius: '24px', overflow: 'hidden', background: '#F8FAFC', border: '1px solid var(--color-gray-100)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}
                    >
                      <motion.img 
                        src={dest.image} alt={dest.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        variants={{ hover: { scale: 1.05 } }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                      {/* Hover Content */}
                      <div style={{ position: 'absolute', inset: 0, padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'linear-gradient(to top, rgba(3, 15, 36, 0.85) 0%, rgba(3, 15, 36, 0.25) 55%, transparent 100%)' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1rem' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'inline-block', background: 'var(--color-accent-500)', color: '#030f24', padding: '5px 14px', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
                              {dest.region || 'Qatar'}
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: isLarge ? '2.5rem' : '1.5rem', color: '#fff', margin: 0, lineHeight: 1.1 }}>
                              {dest.name}
                            </h3>
                            {isLarge && (
                              <div className="mt-4 pt-3 border-t border-white/20 grid grid-cols-3 gap-4 max-w-md text-white">
                                <div>
                                  <div className="text-sm font-bold text-[var(--color-accent-400)]">Curated</div>
                                  <div className="text-[11px] text-white/75">Local Guides</div>
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-[var(--color-accent-400)]">Private</div>
                                  <div className="text-[11px] text-white/75">VIP Transfers</div>
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-[var(--color-accent-400)]">24/7</div>
                                  <div className="text-[11px] text-white/75">Doha Support</div>
                                </div>
                              </div>
                            )}
                          </div>
                          <motion.div 
                            variants={{ hover: { x: 4, scale: 1.05 }, initial: { x: 0, scale: 1 } }}
                            initial="initial"
                            style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'var(--color-accent-500)', color: '#030f24', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                          >
                            <ArrowRight size={20} />
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
