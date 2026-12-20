import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { FadeInUp } from '@/components/ui/Reveal';
import { MICE_SERVICES } from '@/content/site-content';
import {
  Building2,
  Award,
  Presentation,
  ArrowRight,
  CheckCircle2,
  Car,
  Users,
  ShieldCheck,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Corporate & MICE Travel | Nexus Doha',
  description: 'End-to-end MICE management in Doha, Qatar — meetings, incentive travel, conferences, and exhibitions.',
};

const MICE_ICONS = [Building2, Award, Presentation];

const EXECUTION_PILLARS = [
  {
    step: '01',
    title: 'Venue Sourcing & Setup',
    desc: 'Handpicked convention halls, boardrooms, and desert gala venues with full AV coordination.',
    icon: Building2,
  },
  {
    step: '02',
    title: 'Delegate Coordination',
    desc: 'Seamless registration, multilingual hospitality desks, and executive itinerary management.',
    icon: Users,
  },
  {
    step: '03',
    title: 'VIP Ground Transport',
    desc: 'Complimentary airport, hotel, and convention center transfers with dedicated fleet support.',
    icon: Car,
  },
  {
    step: '04',
    title: 'On-Ground Execution',
    desc: 'Decades of regional logistics expertise ensuring every schedule runs smoothly from arrival to departure.',
    icon: ShieldCheck,
  },
];

export default function CorporateMicePage() {
  return (
    <>
      <PageHero
        title="Corporate & MICE Travel in Qatar"
        subtitle="Flawless execution for meetings, incentives, conferences, and exhibitions"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Corporate & MICE' }]}
      />

      {/* MICE Pillars */}
      <section className="section-padding" style={{ background: '#f8fafc' }}>
        <div className="container">
          <SectionHeading
            label="Business Events in Doha"
            title="End-to-End MICE Management"
            subtitle="As a modern hub for global trade and innovation, Doha is one of the world's leading destinations for business events. Nexus Doha Tourism Services delivers complete MICE management for corporate clients."
            centered
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MICE_SERVICES.map((service, index) => {
              const Icon = MICE_ICONS[index] || Building2;
              const isGold = index === 1;

              return (
                <FadeInUp key={service.title} delay={index * 0.08}>
                  <div className="swotah-tour-card group flex flex-col h-full p-7">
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
                      <span className="rounded-full bg-[var(--color-primary-50)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary-700)]">
                        MICE Pillar {index + 1}
                      </span>
                    </div>

                    <h3
                      style={{ fontFamily: 'var(--font-display)' }}
                      className="text-xl font-bold text-[var(--color-gray-900)] group-hover:text-[var(--color-primary-600)] transition-colors mb-3"
                    >
                      {service.title}
                    </h3>

                    <p className="text-sm text-[var(--color-gray-600)] leading-relaxed flex-1 mb-5">
                      {service.desc}
                    </p>

                    <div className="pt-4 border-t border-[var(--color-gray-200)] flex items-center gap-2 text-xs font-semibold text-[var(--color-primary-700)]">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-accent-500)]" />
                      Dedicated On-Site Event Team
                    </div>

                    <div className="swotah-tour-card-bar" />
                  </div>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Nexus for Corporate Events */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionHeading
            label="Why Nexus Doha"
            title="Built for Seamless Corporate Logistics"
            subtitle="Our experienced management team brings decades of regional logistics expertise — so your event runs seamlessly from arrival to departure."
            centered
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXECUTION_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <FadeInUp key={pillar.step} delay={idx * 0.07}>
                  <div className="rounded-2xl border border-[#e2e8f0] border-t-4 border-t-[var(--color-primary-600)] bg-[#f8fafc] p-6 h-full hover:bg-white hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-600)] text-[var(--color-accent-400)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-extrabold text-[var(--color-accent-600)]">
                        {pillar.step}
                      </span>
                    </div>
                    <h3
                      style={{ fontFamily: 'var(--font-display)' }}
                      className="text-lg font-bold text-[var(--color-gray-900)] mb-2"
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[var(--color-gray-600)] leading-relaxed">
                      {pillar.desc}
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
                  Corporate &amp; Delegation Desk
                </p>
                <p className="text-xl font-bold text-white mt-1">
                  Planning a conference, incentive retreat, or exhibition in Doha?
                </p>
              </div>
              <Link
                href="/contact?subject=corporate"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-500)] px-6 py-3 text-sm font-extrabold text-[#030f24] shadow-sm hover:bg-[var(--color-accent-400)] transition-colors"
              >
                Request a Corporate Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
