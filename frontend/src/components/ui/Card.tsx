'use client';

import { useRef, useEffect } from 'react';
import SafeImage from './SafeImage';
import Link from 'next/link';
import { getImageUrl } from '@/lib/image';
import gsap from 'gsap';

interface CardProps {
  title: string;
  description?: string;
  image: string;
  href: string;
  badge?: string;
  className?: string;
}

export default function Card({ title, description, image, href, badge, className = '' }: CardProps) {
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
    <Link ref={cardRef} href={href} className={`card ${className}`} style={{ transformStyle: 'preserve-3d' }}>
      <div className="card-image">
        <SafeImage
          src={getImageUrl(image)}
          alt={title}
          width={600}
          height={450}
          className="object-cover"
        />
        <div className="card-image-overlay" />
        {badge && <span className="card-badge">{badge}</span>}
      </div>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        {description && <p className="card-text">{description}</p>}
      </div>
    </Link>
  );
}
