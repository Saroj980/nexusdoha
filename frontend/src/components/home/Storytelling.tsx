'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, MapPin, Compass } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';
import { WHY_NEXUS_STEPS } from '@/content/site-content';

const stepIcons = [Compass, Sparkles, Shield, MapPin];

const journeySteps = WHY_NEXUS_STEPS.map((step, i) => ({
  icon: stepIcons[i] || Compass,
  title: step.title,
  desc: step.desc,
}));

export default function Storytelling() {
  return (
    <section className="section-padding" style={{ background: '#FFFFFF', borderTop: '1px solid var(--color-gray-100)' }}>
      {/* Self-contained responsive style sheet */}
      <style dangerouslySetInnerHTML={{__html: `
        .storytelling-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: flex-start;
        }
        .storytelling-left {
          position: relative;
        }
        .storytelling-right {
          position: relative;
          padding-left: 1.75rem;
        }
        .storytelling-card {
          background: #fff;
          padding: 1.25rem;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.03);
          border: 1px solid var(--color-gray-100);
        }
        .storytelling-node {
          position: absolute;
          left: -1.75rem;
          transform: translateX(-50%);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #fff;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .storytelling-line {
          position: absolute;
          top: 1.5rem;
          bottom: 1.5rem;
          left: 0;
          width: 2px;
          background: linear-gradient(to bottom, var(--color-accent-500) 0%, var(--color-gray-200) 50%);
        }
        .storytelling-br {
          display: none;
        }
        
        @media (min-width: 992px) {
          .storytelling-grid {
            grid-template-columns: 1fr 1.1fr;
            gap: 5rem;
          }
          .storytelling-left {
            position: sticky;
            top: 120px;
          }
          .storytelling-right {
            padding-left: 2.5rem;
          }
          .storytelling-card {
            padding: 2rem;
            border-radius: 24px;
          }
          .storytelling-node {
            left: -2.5rem;
            width: 32px;
            height: 32px;
          }
          .storytelling-line {
            top: 2rem;
            bottom: 2rem;
          }
          .storytelling-br {
            display: inline;
          }
        }
      `}} />

      <div className="container">
        <div className="storytelling-grid">
          
          {/* Left: Editorial Story */}
          <div className="storytelling-left">
            <FadeInUp>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem', display: 'block' }}>
                Why Choose Nexus
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4.5vw, 4rem)', lineHeight: 1.15, marginBottom: '1.5rem', color: 'var(--color-gray-900)' }}>
                Effortless, Inspiring &<br className="storytelling-br" />Meticulously Planned
              </h2>
              <p style={{ fontSize: 'clamp(1.05rem, 1.5vw, 1.25rem)', color: 'var(--color-gray-600)', lineHeight: 1.65, marginBottom: '2rem', maxWidth: '480px' }}>
                At Nexus Doha, we set ourselves apart through attention to detail, uncompromising safety, and personalized service — whether you have a few hours on a layover or are organizing a major corporate summit.
              </p>
              
              {/* Trust Indicator */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1.25rem', background: 'var(--color-gray-50)', borderRadius: '16px', border: '1px solid var(--color-gray-200)', maxWidth: '100%', width: 'fit-content' }}>
                <div style={{ display: 'flex', gap: '-8px' }}>
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #fff' }} alt="Traveler" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #fff', marginLeft: '-12px' }} alt="Traveler" />
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #fff', marginLeft: '-12px' }} alt="Traveler" />
                </div>
                <div>
                  <div style={{ color: 'var(--color-gray-900)', fontWeight: 700, fontSize: '0.8125rem' }}>Trusted by 10,000+</div>
                  <div style={{ color: 'var(--color-gray-500)', fontSize: '0.6875rem' }}>Verified 5-Star Reviews</div>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* Right: Journey Timeline */}
          <div className="storytelling-right">
            {/* Vertical Line */}
            <div className="storytelling-line" />
            
            {journeySteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                style={{ position: 'relative', marginBottom: index === journeySteps.length - 1 ? 0 : 'clamp(2.5rem, 5vw, 4rem)' }}
              >
                {/* Node */}
                <div className="storytelling-node" style={{ border: `4px solid ${index === 0 ? 'var(--color-accent-500)' : 'var(--color-gray-300)'}` }}>
                  {index === 0 && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-accent-500)' }} />}
                </div>

                <div className="storytelling-card">
                  <div style={{ display: 'inline-flex', padding: '0.5rem', background: 'var(--color-primary-50)', color: 'var(--color-primary-600)', borderRadius: '10px', marginBottom: '1rem' }}>
                    <step.icon size={20} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.35rem, 3vw, 1.75rem)', color: 'var(--color-gray-900)', marginBottom: '0.5rem', lineHeight: 1.25 }}>
                    {step.title}
                  </h3>
                  <p style={{ color: 'var(--color-gray-600)', lineHeight: 1.55, fontSize: 'clamp(0.9rem, 1.2vw, 1rem)' }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
