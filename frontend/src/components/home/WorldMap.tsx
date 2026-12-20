'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plane, Clock, ArrowRight, Globe2, ShieldCheck, Building2, Users } from 'lucide-react';
import { FadeInUp } from '@/components/ui/Reveal';

interface HubRoute {
  id: string;
  region: string;
  city: string;
  flightTime: string;
  recommended: string;
  href: string;
  x: number;
  y: number;
  cx: number;
  cy: number;
}

const DOHA_HUB = { x: 595, y: 238 };

const HUB_ROUTES: HubRoute[] = [
  {
    id: 'na',
    region: 'North America',
    city: 'New York / JFK',
    flightTime: '12h 45m',
    recommended: '12+ Hours Layover & Desert Safari',
    href: '/packages?type=transit-12',
    x: 245,
    y: 165,
    cx: 415,
    cy: 75,
  },
  {
    id: 'eu',
    region: 'Europe',
    city: 'London / LHR',
    flightTime: '6h 50m',
    recommended: '8+ Hours Doha City Transit Tour',
    href: '/packages?type=transit-8',
    x: 475,
    y: 132,
    cx: 545,
    cy: 118,
  },
  {
    id: 'sa',
    region: 'South Asia',
    city: 'Kathmandu / Delhi',
    flightTime: '4h 30m',
    recommended: 'Stopover in Doha (2–4 Days)',
    href: '/packages?type=stopover',
    x: 682,
    y: 222,
    cx: 642,
    cy: 185,
  },
  {
    id: 'ea',
    region: 'Asia Pacific',
    city: 'Singapore / Tokyo',
    flightTime: '7h 45m',
    recommended: 'Holidays in Doha & Cultural Gems',
    href: '/packages?type=holidays',
    x: 805,
    y: 282,
    cx: 710,
    cy: 190,
  },
  {
    id: 'au',
    region: 'Oceania',
    city: 'Sydney / SYD',
    flightTime: '14h 15m',
    recommended: 'Luxury Layover & Souq Waqif',
    href: '/packages?type=transit-12',
    x: 855,
    y: 415,
    cx: 760,
    cy: 345,
  },
  {
    id: 'af',
    region: 'Africa',
    city: 'Nairobi / Johannesburg',
    flightTime: '5h 20m',
    recommended: 'Corporate & MICE Doha',
    href: '/corporate-mice',
    x: 540,
    y: 365,
    cx: 560,
    cy: 295,
  },
];

const GLOBAL_STATS = [
  { value: '10k+', label: 'Happy Travelers', icon: Users },
  { value: '50+', label: 'Luxury Partners', icon: Building2 },
  { value: '160+', label: 'Global Flight Connections', icon: Plane },
  { value: '24/7', label: 'Airport Meet & Assist', icon: ShieldCheck },
];

export default function WorldMap() {
  const [activeHubId, setActiveHubId] = useState<string>('eu');
  const activeHub = HUB_ROUTES.find((h) => h.id === activeHubId) || HUB_ROUTES[1];

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #030f24 0%, #082d6b 55%, #051d45 100%)',
        color: '#ffffff',
      }}
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '35%',
          left: '58%',
          width: '520px',
          height: '520px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(245, 166, 35, 0.14) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container relative z-10">
        {/* Heading */}
        <FadeInUp>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent-400)] mb-3">
              <Globe2 className="h-4 w-4" />
              Global Reach, Local Expertise
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
                lineHeight: 1.12,
                color: '#ffffff',
              }}
            >
              Connecting the World to Qatar
            </h2>
            <div className="swotah-accent-bar mt-4 mb-4">
              <span style={{ width: '28px', background: 'var(--color-accent-500)' }} />
              <span style={{ width: '20px', background: '#ffffff' }} />
              <span style={{ width: '14px', background: 'var(--color-primary-400)' }} />
              <span style={{ width: '10px', background: 'var(--color-accent-300)' }} />
            </div>
            <p className="text-sm sm:text-base text-white/75">
              Select a departure region below to preview direct connections into Hamad International Airport (DOH) and curated stopover experiences.
            </p>
          </div>
        </FadeInUp>

        {/* Region Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {HUB_ROUTES.map((hub) => {
            const isActive = hub.id === activeHubId;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setActiveHubId(hub.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--color-accent-500)] text-[#030f24] shadow-lg scale-105'
                    : 'bg-white/10 text-white/85 border border-white/15 hover:bg-white/20'
                }`}
              >
                {hub.region}
              </button>
            );
          })}
        </div>

        {/* Interactive World Map Canvas */}
        <div className="relative mx-auto max-w-5xl rounded-3xl border border-white/15 bg-[#030f24]/70 backdrop-blur-md p-4 sm:p-6 shadow-2xl overflow-hidden">
          <div className="relative w-full" style={{ aspectRatio: '1000 / 500' }}>
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full"
              role="img"
              aria-label="Global flight connections to Doha, Qatar"
            >
              <defs>
                <radialGradient id="dohaGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F5A623" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="arcInactive" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#5c8dc9" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#F5A623" stopOpacity="0.65" />
                </linearGradient>
                <linearGradient id="arcActive" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#F5A623" />
                  <stop offset="100%" stopColor="#F5A623" />
                </linearGradient>
                <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                </pattern>
              </defs>

              {/* Subtle Latitude/Longitude Grid */}
              <rect width="1000" height="500" fill="url(#mapGrid)" />

              {/* Stylized Vector Continents (Self-contained, zero external dependencies) */}
              <g fill="#10346e" stroke="#2f63b8" strokeWidth="1.2" opacity="0.92">
                {/* North America */}
                <path d="M 95,88 L 175,65 L 265,78 L 312,118 L 285,165 L 245,198 L 210,228 L 188,248 L 165,222 L 138,185 L 105,152 Z" />
                {/* Greenland */}
                <path d="M 325,42 L 385,35 L 405,65 L 368,92 L 332,76 Z" />
                {/* South America */}
                <path d="M 248,268 L 308,275 L 348,322 L 330,388 L 292,452 L 262,438 L 254,368 L 235,310 Z" />
                {/* Europe */}
                <path d="M 435,96 L 495,78 L 562,88 L 578,132 L 542,162 L 492,168 L 452,155 L 432,126 Z" />
                {/* Africa */}
                <path d="M 442,195 L 525,186 L 578,225 L 598,282 L 565,368 L 522,422 L 485,388 L 468,312 L 428,265 Z" />
                {/* Middle East & Asia */}
                <path d="M 565,158 L 622,102 L 735,88 L 855,112 L 892,168 L 845,228 L 795,275 L 745,292 L 705,265 L 672,272 L 628,248 L 585,252 L 566,212 Z" />
                {/* SE Asia Islands */}
                <path d="M 755,305 L 805,298 L 828,322 L 785,332 Z" />
                {/* Australia */}
                <path d="M 785,368 L 868,358 L 908,395 L 892,442 L 825,448 L 782,418 Z" />
              </g>

              {/* Doha Glow */}
              <circle cx={DOHA_HUB.x} cy={DOHA_HUB.y} r="44" fill="url(#dohaGlow)" />

              {/* Flight Arcs */}
              {HUB_ROUTES.map((hub) => {
                const isActive = hub.id === activeHubId;
                const pathD = `M ${hub.x} ${hub.y} Q ${hub.cx} ${hub.cy} ${DOHA_HUB.x} ${DOHA_HUB.y}`;
                return (
                  <g key={hub.id}>
                    <motion.path
                      d={pathD}
                      fill="none"
                      stroke={isActive ? 'url(#arcActive)' : 'url(#arcInactive)'}
                      strokeWidth={isActive ? 3 : 1.5}
                      strokeDasharray={isActive ? '6 4' : '4 6'}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: isActive ? 1 : 0.55 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: 'easeInOut' }}
                    />
                  </g>
                );
              })}

              {/* Origin Hub Pins */}
              {HUB_ROUTES.map((hub) => {
                const isActive = hub.id === activeHubId;
                return (
                  <g
                    key={hub.id}
                    onClick={() => setActiveHubId(hub.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isActive && (
                      <circle cx={hub.x} cy={hub.y} r="14" fill="rgba(245, 166, 35, 0.28)" />
                    )}
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isActive ? 6.5 : 4.5}
                      fill={isActive ? '#F5A623' : '#85a9d6'}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <text
                      x={hub.x}
                      y={hub.y + 18}
                      textAnchor="middle"
                      fill={isActive ? '#F5A623' : '#cbd5e1'}
                      fontSize={isActive ? '12' : '10.5'}
                      fontWeight={isActive ? '700' : '600'}
                    >
                      {hub.region}
                    </text>
                  </g>
                );
              })}

              {/* Central Doha Hub Beacon */}
              <g>
                <motion.circle
                  cx={DOHA_HUB.x}
                  cy={DOHA_HUB.y}
                  r="10"
                  fill="none"
                  stroke="#F5A623"
                  strokeWidth="2"
                  animate={{ r: [8, 24], opacity: [0.9, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                />
                <circle
                  cx={DOHA_HUB.x}
                  cy={DOHA_HUB.y}
                  r="7.5"
                  fill="#F5A623"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <rect
                  x={DOHA_HUB.x - 46}
                  y={DOHA_HUB.y - 34}
                  width="92"
                  height="22"
                  rx="11"
                  fill="#ffffff"
                />
                <text
                  x={DOHA_HUB.x}
                  y={DOHA_HUB.y - 19}
                  textAnchor="middle"
                  fill="#030f24"
                  fontSize="11"
                  fontWeight="800"
                >
                  Nexus Doha
                </text>
              </g>
            </svg>
          </div>

          {/* Active Route Detail Bar */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-500)] text-[#030f24] shrink-0">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent-400)]">
                  <span>{activeHub.city}</span>
                  <span>&rarr;</span>
                  <span>Doha (DOH)</span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                  Recommended: {activeHub.recommended}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90">
                <Clock className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
                Avg. Flight: {activeHub.flightTime}
              </div>
              <Link
                href={activeHub.href}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-500)] px-5 py-2 text-xs font-extrabold text-[#030f24] hover:bg-[var(--color-accent-400)] transition-colors whitespace-nowrap"
              >
                Explore Route
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom 4 KPI Cards */}
        <div className="mx-auto max-w-5xl mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {GLOBAL_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-white/8 backdrop-blur-sm p-5 flex items-center gap-4 hover:bg-white/12 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-600)] text-[var(--color-accent-400)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div
                    className="text-2xl font-extrabold text-white leading-none"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-white/75">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
