'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Reveal';

const insights = [
  { 
    title: 'A Guide to Fine Dining in Doha', 
    category: 'Gastronomy', 
    readTime: '5 min', 
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=800&q=80',
    featured: true,
    excerpt: 'Discover the Michelin-starred chefs and hidden culinary gems that make Qatar a global gastronomy hub.'
  },
  { 
    title: 'The Architecture of the National Museum', 
    category: 'Culture', 
    readTime: '4 min', 
    image: 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=600&q=80'
  },
  { 
    title: 'Secrets of the Inland Sea', 
    category: 'Adventure', 
    readTime: '6 min', 
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=600&q=80'
  },
  { 
    title: 'Luxury Shopping at Place Vendôme', 
    category: 'Lifestyle', 
    readTime: '3 min', 
    image: 'https://images.unsplash.com/photo-1567449303183-ae0d6ed1498e?auto=format&fit=crop&w=600&q=80'
  }
];

export default function TravelInsights() {
  const featured = insights[0];
  const standard = insights.slice(1);

  return (
    <section className="section-padding" style={{ background: '#FFFFFF' }}>
      <div className="container">
        
        <FadeInUp>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'var(--spacing-12)', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ maxWidth: '600px' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem', display: 'block' }}>
                Journal
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--color-gray-900)', lineHeight: 1.1 }}>
                Travel Insights
              </h2>
            </div>
            <Link href="/blog" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary-600)', fontWeight: 600, textDecoration: 'none' }}>
              Read All Articles <ArrowRight size={18} />
            </Link>
          </div>
        </FadeInUp>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--spacing-8)' }}>
          
          {/* Featured Article */}
          <FadeInUp delay={0.1}>
            <Link href="/blog/gastronomy" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
              <motion.div 
                className="group"
                whileHover={{ y: -8 }}
                style={{ height: '100%', borderRadius: '24px', overflow: 'hidden', background: '#F8FAFC', border: '1px solid var(--color-gray-100)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}
              >
                <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
                  <motion.img 
                    src={featured.image} alt={featured.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    whileHover={{ scale: 1.05 }}
                  />
                  <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: '#fff', color: 'var(--color-primary-600)', padding: '6px 14px', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {featured.category}
                  </div>
                </div>
                <div style={{ padding: '2.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-gray-500)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '1rem' }}>
                    <Clock size={16} /> {featured.readTime} read
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--color-gray-900)', marginBottom: '1rem', lineHeight: 1.2 }}>
                    {featured.title}
                  </h3>
                  <p style={{ color: 'var(--color-gray-600)', fontSize: '1.125rem', lineHeight: 1.6 }}>
                    {featured.excerpt}
                  </p>
                </div>
              </motion.div>
            </Link>
          </FadeInUp>

          {/* Standard Articles List */}
          <StaggerContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
              {standard.map((article, i) => (
                <StaggerItem key={i} style={{ flex: 1 }}>
                  <Link href="/blog/article" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                    <motion.div 
                      className="group"
                      whileHover={{ x: 8 }}
                      style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', padding: '1.5rem', background: '#fff', borderRadius: '24px', border: '1px solid var(--color-gray-100)', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', height: '100%' }}
                    >
                      <div style={{ width: '120px', height: '120px', borderRadius: '16px', overflow: 'hidden', flexShrink: 0 }}>
                        <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                          <span style={{ color: 'var(--color-accent-600)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{article.category}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-gray-400)', fontSize: '0.75rem', fontWeight: 500 }}><Clock size={12} /> {article.readTime}</span>
                        </div>
                        <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--color-gray-900)', lineHeight: 1.3 }}>
                          {article.title}
                        </h4>
                      </div>
                    </motion.div>
                  </Link>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

        </div>
      </div>
    </section>
  );
}
