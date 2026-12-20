'use client';

import SafeImage from './SafeImage';
import Link from 'next/link';
import { getImageUrl } from '@/lib/image';
import { ArrowRight } from 'lucide-react';

interface CardProps {
  title: string;
  description?: string;
  image: string;
  href: string;
  badge?: string;
  className?: string;
}

export default function Card({ title, description, image, href, badge, className = '' }: CardProps) {
  return (
    <Link
      href={href}
      className={`swotah-tour-card group flex flex-col h-full no-underline ${className}`}
      style={{ textDecoration: 'none' }}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '16 / 10' }}>
        <SafeImage
          src={getImageUrl(image)}
          alt={title}
          width={600}
          height={400}
          className="swotah-tour-card-img object-cover w-full h-full"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(3, 15, 36, 0.55) 0%, transparent 55%)',
            pointerEvents: 'none',
          }}
        />
        {badge && (
          <span
            style={{
              position: 'absolute',
              top: '0.875rem',
              left: '0.875rem',
              background: 'var(--color-accent-500)',
              color: '#030f24',
              padding: '4px 12px',
              borderRadius: '99px',
              fontSize: '0.7rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              zIndex: 2,
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl font-bold text-[var(--color-gray-900)] group-hover:text-[var(--color-primary-600)] transition-colors mb-2"
        >
          {title}
        </h3>
        {description && (
          <p className="text-sm text-[var(--color-gray-600)] leading-relaxed line-clamp-3 mb-4 flex-1">
            {description}
          </p>
        )}
        <div className="mt-auto pt-3 border-t border-[var(--color-gray-200)] flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary-600)]">
            Discover
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-primary-600)] px-3.5 py-1 text-xs font-bold text-[var(--color-primary-600)] group-hover:bg-[var(--color-primary-600)] group-hover:text-white transition-all">
            Explore <ArrowRight size={13} />
          </span>
        </div>
      </div>

      <div className="swotah-tour-card-bar" />
    </Link>
  );
}
