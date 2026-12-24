'use client';

import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Reveal';
import { DIFFERENTIATORS } from '@/content/site-content';
import { Baby, HeartHandshake, Car, Star } from 'lucide-react';

const DIFF_ICONS = [Baby, HeartHandshake, Car];

const COUNTERS = [
  { value: '10k+', label: 'Happy Travelers' },
  { value: '50+', label: 'Luxury Partners' },
  { value: '98%', label: '5-Star Satisfaction' },
  { value: '24/7', label: 'Doha Concierge' },
];

export default function NexusDifference() {
  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{
        background: 'linear-gradient(155deg, #030f24 0%, #082d6b 60%, #051d45 100%)',
        color: '#ffffff',
      }}
    >
      <div className="container relative z-10">
        {/* DreamsTour Editorial Split Header */}
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent-400)] mb-4">
                The Nexus Doha Difference
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4.2vw, 3.1rem)',
                  lineHeight: 1.12,
                  color: '#ffffff',
                }}
              >
                Thoughtfully planned journeys,{' '}
                <span className="text-[var(--color-accent-400)]">care for every generation</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-4">
                We are a truly inclusive tour operator — family travel, senior comfort, and seamless airport-to-hotel logistics are at the heart of everything we do.
              </p>
              <div className="inline-flex items-center gap-3 rounded-full bg-white/10 border border-white/15 px-4 py-2">
                <div className="flex -space-x-2">
                  {['SM', 'AR', 'MS'].map((initials) => (
                    <span
                      key={initials}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-accent-500)] text-[10px] font-extrabold text-[#030f24] ring-2 ring-[#030f24]"
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white">
                  <Star size={13} fill="var(--color-accent-400)" color="var(--color-accent-400)" />
                  4.9 Verified Guest Reviews
                </span>
              </div>
            </div>
          </div>
        </FadeInUp>

        {/* Glassmorphic Differentiator Cards */}
        <StaggerContainer>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = DIFF_ICONS[idx] || Car;
              return (
                <StaggerItem key={item.title}>
                  <div className="rounded-2xl border border-white/15 bg-white/8 backdrop-blur-md p-7 h-full hover:bg-white/12 hover:-translate-y-1 transition-all duration-300">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-accent-500)] text-[#030f24] mb-5 shadow-md">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3
                      style={{ fontFamily: 'var(--font-display)' }}
                      className="text-xl font-bold text-white mb-2.5"
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>

        {/* DreamsTour Stroked Counter Strip */}
        <div className="mt-12 pt-10 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {COUNTERS.map((counter) => (
            <div key={counter.label}>
              <div className="dt-stroked-num">{counter.value}</div>
              <div className="mt-2 text-xs font-bold uppercase tracking-wider text-white/80">
                {counter.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
