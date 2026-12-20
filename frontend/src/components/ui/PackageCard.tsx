'use client';

import SafeImage from './SafeImage';
import Link from 'next/link';
import { getImageUrl } from '@/lib/image';
import { Clock, MapPin, ArrowRight } from 'lucide-react';

interface PackageCardProps {
  name: string;
  slug: string;
  thumbnail: string;
  price: string | number;
  duration?: number;
  duration_type?: string;
  category?: string;
  destination?: string;
  overview?: string;
}

export default function PackageCard({
  name,
  slug,
  thumbnail,
  price,
  duration,
  duration_type,
  category,
  destination,
  overview,
}: PackageCardProps) {
  return (
    <Link
      href={`/packages/${slug}`}
      className="swotah-tour-card group flex flex-col h-full no-underline"
      style={{ textDecoration: 'none' }}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '16 / 10' }}>
        <SafeImage
          src={getImageUrl(thumbnail)}
          alt={name}
          width={800}
          height={500}
          className="swotah-tour-card-img object-cover w-full h-full"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(3, 15, 36, 0.72) 0%, rgba(3, 15, 36, 0.1) 50%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Top-left Gold Price Pill */}
        <span
          style={{
            position: 'absolute',
            top: '0.875rem',
            left: '0.875rem',
            background: 'var(--color-accent-500)',
            color: '#030f24',
            padding: '5px 12px',
            borderRadius: '99px',
            fontSize: '0.75rem',
            fontWeight: 800,
            zIndex: 2,
          }}
        >
          From ${Number(price).toLocaleString()}
        </span>

        {/* Top-right Category Pill */}
        {category && (
          <span
            style={{
              position: 'absolute',
              top: '0.875rem',
              right: '0.875rem',
              background: 'rgba(11, 61, 145, 0.9)',
              backdropFilter: 'blur(6px)',
              color: '#ffffff',
              padding: '5px 12px',
              borderRadius: '99px',
              fontSize: '0.7rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              zIndex: 2,
            }}
          >
            {category}
          </span>
        )}

        {/* Bottom Image Overlay Meta */}
        {(duration || destination) && (
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-semibold text-white z-[2]">
            {duration ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-[var(--color-accent-400)]" />
                {duration} {duration_type === 'hours' ? 'Hours' : 'Days'}
              </span>
            ) : (
              <span />
            )}
            {destination && (
              <span className="inline-flex items-center gap-1 text-white/90">
                <MapPin size={13} className="text-[var(--color-accent-400)]" />
                {destination}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl font-bold text-[var(--color-gray-900)] group-hover:text-[var(--color-primary-600)] transition-colors mb-2 leading-snug"
        >
          {name}
        </h3>
        {overview && (
          <p className="text-sm text-[var(--color-gray-600)] leading-relaxed line-clamp-2 mb-4 flex-1">
            {overview}
          </p>
        )}
        <div className="mt-auto pt-4 border-t border-[var(--color-gray-200)] flex items-center justify-between">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-gray-500)]">
              Starting from
            </span>
            <span className="text-lg font-extrabold text-[var(--color-primary-700)]">
              ${Number(price).toLocaleString()}
              <span className="text-xs font-medium text-[var(--color-gray-500)]"> / person</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-primary-600)] px-4 py-1.5 text-xs font-bold text-[var(--color-primary-600)] group-hover:bg-[var(--color-primary-600)] group-hover:text-white transition-all">
            View Tour <ArrowRight size={13} />
          </span>
        </div>
      </div>

      <div className="swotah-tour-card-bar" />
    </Link>
  );
}
