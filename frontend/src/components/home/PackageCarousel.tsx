'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Clock, Star, Heart, CheckCircle } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';
import { TOUR_PACKAGE_FILTERS } from '@/content/site-content';
import { matchesTourFilter, TourFilterType } from '@/lib/tour-filters';

interface Package {
  id: number;
  name: string;
  slug: string;
  image: string;
  price: string;
  duration: number;
  duration_type?: string;
  overview: string;
  category: string;
}

interface Props {
  packages: Package[];
}

const filterCategories = TOUR_PACKAGE_FILTERS.map(f => ({ id: f.id, label: f.label }));

const MagneticButton = ({ children, onClick }: { children: React.ReactNode, onClick: () => void }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = e.currentTarget.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.4, y: middleY * 0.4 });
  };

  return (
    <motion.button
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      style={{
        width: '48px', height: '48px', borderRadius: '50%',
        background: '#fff', border: '1px solid var(--color-gray-200)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
        color: 'var(--color-gray-900)', zIndex: 10
      }}
      whileHover={{ scale: 1.05, backgroundColor: 'var(--color-gray-50)' }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

export default function PackageCarousel({ packages }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  
  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: dir === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const displayPackages = activeFilter === 'all'
    ? packages
    : packages.filter(p => matchesTourFilter(p, activeFilter as TourFilterType));

  // Fallback to all if empty for demo purposes, so it doesn't break
  const finalPackages = displayPackages.length > 0 ? displayPackages : packages;

  return (
    <section className="section-padding overflow-hidden" style={{ background: 'var(--color-gray-100)' }}>
      <div className="container">
        
        <FadeInUp>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'var(--spacing-10)', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ maxWidth: '720px' }}>
              <span className="dt-eyebrow-pill mb-3">
                <span className="dt-eyebrow-dot" />
                Tour Packages
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: 'var(--color-gray-900)', lineHeight: 1.15, marginBottom: '0.75rem' }}>
                Best Things to Do in{' '}
                <img src="/hero-banner1.jpeg" alt="" aria-hidden="true" className="dt-inline-pill-img" />{' '}
                Doha During Layover, Stopover or Multi-Day Trip
              </h2>
              <div className="swotah-accent-bar mb-4">
                <span style={{ width: '28px', background: 'var(--color-primary-600)' }} />
                <span style={{ width: '20px', background: 'var(--color-accent-500)' }} />
                <span style={{ width: '14px', background: 'var(--color-primary-400)' }} />
                <span style={{ width: '10px', background: 'var(--color-accent-300)' }} />
                <span style={{ width: '8px', background: 'var(--color-primary-800)' }} />
              </div>
              <p style={{ color: 'var(--color-gray-600)', fontSize: '1.0625rem', lineHeight: 1.6 }}>
                Transit tours from Hamad Airport, stopover packages, desert safaris, and tailor-made holidays.
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <MagneticButton onClick={() => scroll('left')}>
                <ArrowLeft size={20} />
              </MagneticButton>
              <MagneticButton onClick={() => scroll('right')}>
                <ArrowRight size={20} />
              </MagneticButton>
            </div>
          </div>
        </FadeInUp>

        {/* Filters */}
        <FadeInUp delay={0.1}>
          <div className="hide-scrollbar" style={{ display: 'flex', gap: '0.5rem', marginBottom: 'var(--spacing-10)', overflowX: 'auto', paddingBottom: '1rem' }}>
            {filterCategories.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '99px',
                  border: 'none',
                  background: activeFilter === filter.id ? 'var(--color-primary-600)' : '#fff',
                  color: activeFilter === filter.id ? '#fff' : 'var(--color-gray-600)',
                  fontWeight: 600,
                  fontSize: '0.8125rem',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap'
                }}
              >
                {filter.label}
              </button>
            ))}
            <Link href="/custom-tour" style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '99px',
              border: '2px solid var(--color-accent-500)',
              background: 'var(--color-accent-50)',
              color: 'var(--color-accent-700)',
              fontWeight: 600,
              fontSize: '0.8125rem',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}>
              Request Custom Tour
            </Link>
          </div>
        </FadeInUp>

        {/* Horizontal Carousel */}
        <div 
          ref={scrollRef}
          className="hide-scrollbar" 
          style={{ 
            display: 'flex', gap: 'var(--spacing-6)', overflowX: 'auto', 
            paddingBottom: 'var(--spacing-10)', scrollSnapType: 'x mandatory',
            margin: '0 calc(-50vw + 50%)', padding: '0 calc(50vw - 50%) 3rem calc(50vw - 50%)',
          }}
        >
          {finalPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              style={{ flex: '0 0 clamp(300px, 30vw, 400px)', scrollSnapAlign: 'start', position: 'relative' }}
            >
              <div className="swotah-tour-card group h-full flex flex-col">
                {/* Image Area */}
                <Link href={`/packages/${pkg.slug}`} style={{ display: 'block', textDecoration: 'none' }}>
                  <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="swotah-tour-card-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(3, 15, 36, 0.72) 0%, rgba(3, 15, 36, 0.12) 45%, transparent 100%)',
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Top-left Gold Price Pill (Swotah style) */}
                    <div style={{
                      position: 'absolute', top: '0.875rem', left: '0.875rem',
                      background: 'var(--color-accent-500)', color: '#030f24',
                      padding: '5px 12px', borderRadius: '99px',
                      fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.02em',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.18)', zIndex: 2
                    }}>
                      From {parseFloat(pkg.price).toLocaleString()} QAR
                    </div>

                    {/* Top-right Category Pill */}
                    <div style={{
                      position: 'absolute', top: '0.875rem', right: '0.875rem',
                      background: 'rgba(11, 61, 145, 0.9)', backdropFilter: 'blur(6px)',
                      color: '#fff', padding: '5px 12px', borderRadius: '99px',
                      fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', zIndex: 2
                    }}>
                      {pkg.category}
                    </div>

                    {/* Bottom Image Duration Overlay */}
                    <div style={{
                      position: 'absolute', bottom: '0.875rem', left: '1rem', right: '1rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      color: '#fff', fontSize: '0.75rem', fontWeight: 600, zIndex: 2
                    }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Clock size={14} className="text-[var(--color-accent-400)]" />
                        {pkg.duration} {pkg.duration_type === 'hours' ? 'Hours' : 'Days'}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--color-accent-300)' }}>
                        <CheckCircle size={13} /> Available
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Content Area */}
                <div style={{ padding: '1.35rem 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-primary-600)', fontWeight: 700, fontSize: '0.8125rem' }}>
                      <Star size={14} fill="var(--color-accent-500)" color="var(--color-accent-500)" /> 4.9
                      <span style={{ color: 'var(--color-gray-500)', fontWeight: 400 }}>(Verified)</span>
                    </div>
                    <Heart size={16} className="text-[var(--color-gray-400)] group-hover:text-[var(--color-accent-500)] transition-colors" />
                  </div>

                  <Link href={`/packages/${pkg.slug}`} style={{ textDecoration: 'none' }}>
                    <h3 style={{
                      fontFamily: 'var(--font-display)', fontSize: '1.3rem',
                      color: 'var(--color-gray-900)', marginBottom: '0.65rem', lineHeight: 1.25
                    }} className="group-hover:text-[var(--color-primary-600)] transition-colors">
                      {pkg.name}
                    </h3>
                  </Link>

                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    borderTop: '1px solid var(--color-gray-200)', paddingTop: '1rem', marginTop: 'auto'
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ color: 'var(--color-gray-500)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Starting from</span>
                      <span style={{ color: 'var(--color-primary-700)', fontWeight: 800, fontSize: '1.125rem' }}>
                        {parseFloat(pkg.price).toLocaleString()} QAR
                      </span>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-primary-600)] px-4 py-1.5 text-xs font-bold text-[var(--color-primary-600)] transition-all duration-300 group-hover:bg-[var(--color-primary-600)] group-hover:text-white"
                    >
                      View Tour
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
                <div className="swotah-tour-card-bar" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
