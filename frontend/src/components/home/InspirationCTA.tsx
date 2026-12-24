'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Plane, Calendar, Clock, ShieldCheck } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';

export default function InspirationCTA() {
  return (
    <section className="section-padding" style={{ background: '#FAF8F5', borderTop: '1px solid #E5E0D8' }}>
      <div className="container">
        <FadeInUp>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-[#E5E0D8] bg-white p-7 sm:p-12 shadow-sm">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-7">
              <span className="dt-eyebrow-pill mb-4">
                <span className="dt-eyebrow-dot" />
                Private Planning Desk
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)',
                  color: '#061A3A',
                  lineHeight: 1.1,
                  marginBottom: '1rem',
                }}
              >
                Need a Schedule Built Around Your Flight?
              </h2>
              <p className="text-base text-[#475569] leading-relaxed max-w-xl mb-6">
                Share your arrival time, group size, and places you want to see in Doha. Our local operations team replies with a clear route, vehicle plan, and upfront quote.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#061A3A]">
                  <Clock className="h-4 w-4 text-[#0B3D91] shrink-0" />
                  <span>Flight-Timed Pickups</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#061A3A]">
                  <Calendar className="h-4 w-4 text-[#0B3D91] shrink-0" />
                  <span>Flexible Rescheduling</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[#061A3A]">
                  <ShieldCheck className="h-4 w-4 text-[#0B3D91] shrink-0" />
                  <span>24/7 Doha Desk</span>
                </div>
              </div>
            </div>

            {/* Right Direct Action Card (High-contrast #061A3A on #F5A623 = 9.44:1) */}
            <div className="lg:col-span-5 rounded-2xl bg-[#061A3A] p-7 sm:p-8 text-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5A623] text-[#061A3A] mb-5">
                <Plane className="h-5 w-5" />
              </div>
              <h3
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-2xl font-bold text-white mb-2"
              >
                Request a Custom Tour
              </h3>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                For solo layovers, family stopovers, or private group excursions across Doha and Khor Al Adaid.
              </p>
              <Link
                href="/custom-tour"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-6 py-3.5 text-sm font-extrabold text-[#061A3A] hover:bg-[#f7ad4d] transition-colors"
              >
                Start Custom Request <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
