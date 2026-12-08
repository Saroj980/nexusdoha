'use client';

import { useRef, useEffect } from 'react';
import SafeImage from './SafeImage';
import Link from 'next/link';
import { getImageUrl } from '@/lib/image';
import { Clock, MapPin } from 'lucide-react';
import gsap from 'gsap';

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
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    // Skip 3D tilt on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = (x / rect.width - 0.5) * 2;
      const yPct = (y / rect.height - 0.5) * 2;

      gsap.to(el, {
        rotateY: xPct * 6,
        rotateX: -yPct * 6,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 800,
      });
    };

    const handleLeave = () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      });
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);

    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <Link ref={cardRef} href={`/packages/${slug}`} className="card package-card" style={{ transformStyle: 'preserve-3d' }}>
      <div className="card-image">
        <SafeImage
          src={getImageUrl(thumbnail)}
          alt={name}
          width={800}
          height={500}
          className="object-cover"
        />
        <div className="card-image-overlay" />
        {category && <span className="card-badge">{category}</span>}
      </div>
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        {overview && <p className="card-text">{overview}</p>}
        <div className="card-meta">
          <span className="card-price card-price-shimmer">
            ${Number(price).toLocaleString()}
            <span className="card-price-label"> / person</span>
          </span>
          <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {duration && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Clock size={14} />
                {duration}{duration_type === 'hours' ? 'H' : 'D'}
              </span>
            )}
            {destination && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin size={14} />
                {destination}
              </span>
            )}
          </span>
        </div>
      </div>
    </Link>
  );
}
