import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { FadeInUp } from '@/components/ui/Reveal';
import { CORE_SERVICES, DIFFERENTIATORS } from '@/content/site-content';
import {
  Plane,
  Landmark,
  Compass,
  Calendar,
  SlidersHorizontal,
  ArrowRight,
  Baby,
  HeartHandshake,
  Car,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Services | Nexus Doha Tourism Services',
  description: 'Transit tours, Doha city tours, desert safaris, stopover packages, and tailor-made holidays in Qatar.',
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  plane: Plane,
  landmark: Landmark,
  mountain: Compass,
  calendar: Calendar,
  sparkles: SlidersHorizontal,
};

const DIFF_ICONS = [Baby, HeartHandshake, Car];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Core Services"
        subtitle="Carefully curated experiences for every traveler's schedule and style"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Our Services' }]}
      />

      {/* Core Services Grid */}
      <section className="section-padding" style={{ background: '#f8fafc' }}>
        <div className="container">
          <SectionHeading
            label="What We Offer"
            title="Tailored Experiences in Doha"
            subtitle="Nexus Doha Tourism Services offers a diverse portfolio of experiences designed to fit every traveler's schedule — from a few hours between flights to multi-day holidays and corporate events."
            centered
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.icon] || Compass;
              const isGold = index % 2 === 1;

              return (
                <FadeInUp key={service.title} delay={index * 0.06}>
                  <Link
                    href={service.href}
                    className="swotah-tour-card group flex flex-col h-full p-7 no-underline"
                    style={{ textDecoration: 'none' }}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                          isGold
                            ? 'bg-[var(--color-accent-50)] text-[var(--color-accent-600)]'
                            : 'bg-[var(--color-primary-50)] text-[var(--color-primary-600)]'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-extrabold text-[var(--color-gray-400)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3
                      style={{ fontFamily: 'var(--font-display)' }}
                      className="text-xl font-bold text-[var(--color-gray-900)] group-hover:text-[var(--color-primary-600)] transition-colors mb-2.5"
                    >
                      {service.title}
                    </h3>

                    <p className="text-sm text-[var(--color-gray-600)] leading-relaxed flex-1 mb-6">
                      {service.desc}
                    </p>

                    <div className="pt-4 border-t border-[var(--color-gray-200)] flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary-600)]">
                        Explore Service
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-primary-600)] px-3.5 py-1 text-xs font-bold text-[var(--color-primary-600)] group-hover:bg-[var(--color-primary-600)] group-hover:text-white transition-all">
                        View Tours <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="swotah-tour-card-bar" />
                  </Link>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inclusive Hospitality & Complimentary Transfers */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionHeading
            label="The Nexus Standard"
            title="Inclusive Care & Complimentary Transfers"
            subtitle="All our tours and corporate packages include complimentary pick-up and drop-off from Hamad International Airport, the port, convention centers, or your hotel in Doha."
            centered
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIFFERENTIATORS.map((item, idx) => {
              const Icon = DIFF_ICONS[idx] || CheckCircle2;
              return (
                <FadeInUp key={item.title} delay={idx * 0.08}>
                  <div className="rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[var(--color-accent-500)] bg-[#f8fafc] p-7 h-full shadow-xs hover:bg-white hover:shadow-md transition-all">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary-600)] text-[var(--color-accent-400)] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3
                      style={{ fontFamily: 'var(--font-display)' }}
                      className="text-lg font-bold text-[var(--color-gray-900)] mb-2"
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--color-gray-600)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </FadeInUp>
              );
            })}
          </div>

          <FadeInUp>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--color-primary-600)] px-8 py-7 text-white shadow-md">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-400)]">
                  Ready to Explore Qatar?
                </p>
                <p className="text-xl font-bold text-white mt-1">
                  Browse our curated transit, stopover, and holiday packages.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-500)] px-6 py-3 text-sm font-extrabold text-[#030f24] shadow-sm hover:bg-[var(--color-accent-400)] transition-colors"
                >
                  Browse Tour Packages <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/custom-tour"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  Request Custom Tour
                </Link>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
