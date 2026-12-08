'use client';

import { useRef, useEffect } from 'react';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { Target, Eye, Heart, Users, Award, Globe, MapPin } from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/Reveal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '@/styles/marquee.css';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: 5000, label: 'Happy Travelers', suffix: '+', prefix: '' },
  { number: 50, label: 'Tour Packages', suffix: '+', prefix: '' },
  { number: 10, label: 'Doha Attractions', suffix: '+', prefix: '' },
  { number: 20, label: 'Years Combined Experience', suffix: '+', prefix: '' },
];

const values = [
  { icon: Target, title: 'Our Mission', text: 'To bridge the gap between global travelers and Qatari hospitality, delivering world-class leisure and corporate tourism services rooted in local expertise, safety, and genuine care.' },
  { icon: Eye, title: 'Our Vision', text: 'To be the most trusted destination management company in Doha, Qatar — connecting every visitor with the authentic spirit of the Arabian Gulf.' },
  { icon: Heart, title: 'Our Values', text: 'Effortless planning, uncompromising safety, personalized service, and authentic experiences that create unforgettable connections with Qatar.' },
];

const team = [
  { name: 'Ahmed Al-Thani', role: 'Founder & CEO', initial: 'A' },
  { name: 'Fatima Hassan', role: 'Head of Operations', initial: 'F' },
  { name: 'James Mitchell', role: 'Lead Tour Designer', initial: 'J' },
  { name: 'Sara Al-Kuwari', role: 'Guest Relations Director', initial: 'S' },
];

/* ── Animated Counter Component ── */
function AnimatedStat({
  target,
  label,
  suffix = '',
  prefix = '',
  delay = 0,
}: {
  target: number;
  label: string;
  suffix?: string;
  prefix?: string;
  delay?: number;
}) {
  const numberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = numberRef.current;
    if (!el) return;

    const obj = { value: 0 };

    const tween = gsap.to(obj, {
      value: target,
      duration: 2,
      delay,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(obj.value).toLocaleString()}${suffix}`;
      },
      onComplete: () => {
        // Subtle scale pulse on completion
        gsap.fromTo(
          el,
          { scale: 1 },
          { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.inOut' }
        );
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [target, delay, suffix, prefix]);

  return (
    <div className="stat-card" style={{ color: '#fff' }}>
      <div
        ref={numberRef}
        className="stat-number"
        style={{ color: 'var(--color-accent-400)' }}
      >
        0
      </div>
      <div className="stat-label" style={{ color: 'rgba(255,255,255,0.7)' }}>
        {label}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Nexus Doha"
        subtitle="Your premier gateway to discovering the rich culture, stunning landscapes, and corporate potential of Doha, Qatar"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Story */}
      <section className="section-padding" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--spacing-12)', alignItems: 'center' }}>
            <FadeInUp>
              <div>
                <SectionHeading label="Welcome" title="Nexus Doha Tourism Services" />
                <p style={{ color: 'var(--color-gray-600)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: 'var(--font-size-lg)' }}>
                  Welcome to Nexus Doha Tourism Services — a premier destination management company based in the heart of Doha, Qatar. We are built on a foundation of deep local expertise and a passion for exceptional hospitality.
                </p>
                <p style={{ color: 'var(--color-gray-600)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: 'var(--font-size-lg)' }}>
                  Our company was established by a highly experienced management team with decades of collective experience in the regional travel, logistics, and tourism industry. We don&apos;t just show you the sights — we create seamless, unforgettable journeys that connect you with the authentic spirit of Doha, Qatar.
                </p>
                <p style={{ color: 'var(--color-gray-600)', lineHeight: 1.8, fontSize: 'var(--font-size-lg)' }}>
                  Whether you have a few hours to spare between flights, are planning a multi-day family vacation, or organizing a major corporate summit, we handle every logistical detail so you can focus on your goals.
                </p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Stats — Animated Counters */}
      <section style={{ background: 'linear-gradient(135deg, var(--color-primary-800), var(--color-primary-900))', padding: 'var(--spacing-12) 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-6)' }}>
            {stats.map((stat, i) => (
              <AnimatedStat
                key={i}
                target={stat.number}
                label={stat.label}
                suffix={stat.suffix}
                prefix={stat.prefix}
                delay={i * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section-padding">
        <div className="container">
          <FadeInUp>
            <SectionHeading label="What Drives Us" title="Mission, Vision & Values" centered />
          </FadeInUp>
          <StaggerContainer>
            <div className="grid-auto">
              {values.map((v, i) => (
                <StaggerItem key={i}>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <v.icon size={28} />
                    </div>
                    <h3 className="feature-title">{v.title}</h3>
                    <p className="feature-text">{v.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" style={{ background: '#fff' }}>
        <div className="container">
          <FadeInUp>
            <SectionHeading label="Our Team" title="Meet the Experts Behind Your Journey" centered />
          </FadeInUp>
          <StaggerContainer>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--spacing-6)' }}>
              {team.map((member, i) => (
                <StaggerItem key={i}>
                  <div className="feature-card" style={{ padding: 'var(--spacing-8)' }}>
                    <div style={{
                      width: '80px', height: '80px', borderRadius: 'var(--radius-full)',
                      background: 'linear-gradient(135deg, var(--color-primary-100), var(--color-accent-100))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto var(--spacing-5)',
                      fontFamily: 'var(--font-display)', fontSize: 'var(--font-size-2xl)',
                      fontWeight: 700, color: 'var(--color-primary-700)',
                    }}>
                      {member.initial}
                    </div>
                    <h3 className="feature-title" style={{ fontSize: 'var(--font-size-base)' }}>{member.name}</h3>
                    <p className="feature-text">{member.role}</p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding">
        <div className="container" style={{ textAlign: 'center' }}>
          <FadeInUp>
            <SectionHeading label="Credentials" title="Trusted & Certified" centered />
          </FadeInUp>
        </div>
        <div style={{ overflow: 'hidden', padding: '1rem 0' }}>
          <div className="marquee-container">
            <div className="marquee-content">
              {[
                { icon: Award, label: 'Qatar Tourism Licensed' },
                { icon: Globe, label: 'IATA Accredited' },
                { icon: Users, label: 'TripAdvisor Top Rated' },
                { icon: MapPin, label: 'Visit Qatar Partner' },
                { icon: Award, label: 'Qatar Tourism Licensed' },
                { icon: Globe, label: 'IATA Accredited' },
                { icon: Users, label: 'TripAdvisor Top Rated' },
                { icon: MapPin, label: 'Visit Qatar Partner' },
                { icon: Award, label: 'Qatar Tourism Licensed' },
                { icon: Globe, label: 'IATA Accredited' },
                { icon: Users, label: 'TripAdvisor Top Rated' },
                { icon: MapPin, label: 'Visit Qatar Partner' },
              ].map((cert, i) => (
                <div key={i} className="marquee-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', minWidth: '200px' }}>
                  <div style={{
                    width: '64px', height: '64px', borderRadius: 'var(--radius-xl)',
                    background: 'var(--color-primary-50)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-600)',
                  }}>
                    <cert.icon size={28} />
                  </div>
                  <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-600)', fontWeight: 500 }}>
                    {cert.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
