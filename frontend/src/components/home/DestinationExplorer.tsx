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
            <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem', display: 'block' }}>
              Curated Escapes
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: 'var(--color-gray-900)', lineHeight: 1.1, maxWidth: '600px', marginBottom: '2rem' }}>
              Discover the Extraordinary
            </h2>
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
                      <div style={{ position: 'absolute', inset: 0, padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 80%)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div>
                            <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.9)', color: 'var(--color-primary-600)', padding: '6px 16px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', backdropFilter: 'blur(10px)' }}>
                              {dest.region || 'Qatar'}
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: isLarge ? '2.5rem' : '1.5rem', color: '#fff', margin: 0, lineHeight: 1.1 }}>
                              {dest.name}
                            </h3>
                          </div>
                          <motion.div 
                            variants={{ hover: { x: 5, opacity: 1 }, initial: { x: 0, opacity: 0 } }}
                            initial="initial"
                            style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-accent-500)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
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
