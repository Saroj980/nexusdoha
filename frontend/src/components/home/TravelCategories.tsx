'use client';

import React from 'react';
import Link from 'next/link';
import { Plane, Landmark, Compass, Calendar, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';
import { CORE_SERVICES } from '@/content/site-content';

const iconMap: Record<string, React.ElementType> = {
  plane: Plane,
  landmark: Landmark,
  mountain: Compass,
  calendar: Calendar,
  sparkles: SlidersHorizontal,
};

const RIBBON_ITEMS = [
  'Hamad Airport Meet & Assist',
  '8+ & 12+ Hour Transit Tours',
  'Khor Al Adaid Desert Safaris',
  'VIP Corporate & MICE Events',
  'Doha Stopover Packages',
  'Senior & Family Friendly Care',
];

export default function TravelCategories() {
  const ribbonLoop = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <section className="section-padding" style={{ background: '#FAF8F5', overflow: 'hidden' }}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Asymmetric Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <FadeInUp>
              <span className="dt-eyebrow-pill mb-4">
                <span className="dt-eyebrow-dot" />
                Services by Schedule
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.15rem, 4vw, 3.1rem)',
                  color: '#061A3A',
                  lineHeight: 1.12,
                  marginBottom: '1rem',
                }}
              >
                Experiences for{' '}
                <img src="/herobanner2.jpeg" alt="" aria-hidden="true" className="dt-inline-pill-img" />{' '}
                Every Schedule
              </h2>
              <p className="text-base text-[#475569] leading-relaxed mb-6">
                Whether you have 6 hours between flights at Hamad International Airport or 4 days to explore Qatar, pick a format that matches your window.
              </p>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B3D91] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#082d6b] transition-colors"
              >
                Compare All Tours
                <ArrowUpRight className="h-4 w-4 text-[#F5A623]" />
              </Link>
            </FadeInUp>
          </div>

          {/* Right Interactive Structured Service Rows (Breaks copy-paste card grid) */}
          <div className="lg:col-span-7 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] bg-white rounded-2xl px-6 sm:px-8">
            {CORE_SERVICES.map((cat, i) => {
              const Icon = iconMap[cat.icon] || Plane;
              return (
                <Link
                  key={cat.title}
                  href={cat.href}
                  className="group flex items-start sm:items-center justify-between gap-4 py-6 no-underline transition-colors hover:bg-[#FAF8F5]/60 -mx-4 px-4 rounded-xl"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span className="text-xs font-extrabold text-[#64748b] pt-1 w-6 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ebf0f8] text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-[#F5A623] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3
                        style={{ fontFamily: 'var(--font-display)' }}
                        className="text-xl font-bold text-[#061A3A] group-hover:text-[#0B3D91] transition-colors"
                      >
                        {cat.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#475569] leading-relaxed max-w-lg">
                        {cat.desc}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E0D8] text-[#0B3D91] group-hover:bg-[#F5A623] group-hover:border-[#F5A623] group-hover:text-[#061A3A] transition-all">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dual-Track Angled Marquee Ribbon */}
      <div className="mt-14 space-y-2.5 select-none">
        <div className="swotah-marquee-wrap bg-[#0B3D91] py-2.5 text-white -rotate-1 scale-[1.02] shadow-sm">
          <div className="swotah-marquee-track gap-8 text-xs font-bold uppercase tracking-[0.16em]">
            {ribbonLoop.map((label, idx) => (
              <span key={`r1-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
                <span>{label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
              </span>
            ))}
          </div>
        </div>
        <div className="swotah-marquee-wrap bg-[#F5A623] py-2.5 text-[#061A3A] rotate-1 scale-[1.02] shadow-sm">
          <div className="swotah-marquee-track-reverse gap-8 text-xs font-extrabold uppercase tracking-[0.16em]">
            {ribbonLoop.map((label, idx) => (
              <span key={`r2-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
                <span>{label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0B3D91]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
