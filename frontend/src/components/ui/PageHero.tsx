import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
}

export default function PageHero({ title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section
      className="page-hero relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #030f24 0%, #082d6b 55%, #0B3D91 100%)',
      }}
    >
      {/* Subtle luxury gold ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-30%',
          right: '-5%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 166, 35, 0.16) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {i > 0 && <ChevronRight size={14} className="text-[var(--color-accent-400)]" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}
                    className="hover:!text-[var(--color-accent-400)] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[var(--color-accent-300)]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="page-hero-title animate-fade-in-up" style={{ color: '#ffffff' }}>
          {title}
        </h1>
        <div className="swotah-accent-bar mt-3 mb-4">
          <span style={{ width: '32px', background: 'var(--color-accent-500)' }} />
          <span style={{ width: '20px', background: '#ffffff' }} />
          <span style={{ width: '14px', background: 'var(--color-primary-300)' }} />
          <span style={{ width: '10px', background: 'var(--color-accent-300)' }} />
        </div>
        {subtitle && (
          <p className="page-hero-subtitle animate-fade-in-up delay-100" style={{ color: 'rgba(255,255,255,0.85)' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
