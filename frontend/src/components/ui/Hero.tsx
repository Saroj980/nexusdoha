'use client';

import { useEffect, useRef } from 'react';
import SafeImage from './SafeImage';
import Link from 'next/link';
import { getImageUrl } from '@/lib/image';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  ctaText?: string;
  ctaLink?: string;
}

export default function Hero({ title, subtitle, backgroundImage, ctaText, ctaLink }: HeroProps) {
  const imgSrc = getImageUrl(backgroundImage);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const imgWrap = imgRef.current;
    if (!section || !content) return;

    // Parallax on background image
    if (imgWrap) {
      const img = imgWrap.querySelector('img');
      if (img) {
        gsap.to(img, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    }

    // Animate title with word stagger
    const title = content.querySelector('.hero-title');
    const subtitle = content.querySelector('.hero-subtitle');
    const cta = content.querySelector('.hero-cta');

    const tl = gsap.timeline({ delay: 0.3 });

    if (title) {
      const text = title.textContent || '';
      const words = text.split(/\s+/);
      title.innerHTML = '';
      const wordSpans: HTMLSpanElement[] = [];
      words.forEach((word) => {
        const wrapper = document.createElement('span');
        wrapper.style.display = 'inline-block';
        wrapper.style.overflow = 'hidden';
        wrapper.style.marginRight = '0.3em';
        const inner = document.createElement('span');
        inner.style.display = 'inline-block';
        inner.textContent = word;
        wrapper.appendChild(inner);
        title.appendChild(wrapper);
        wordSpans.push(inner);
      });

      gsap.set(wordSpans, { y: '110%', opacity: 0 });
      tl.to(wordSpans, {
        y: '0%',
        opacity: 1,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
      });
    }

    if (subtitle) {
      gsap.set(subtitle, { opacity: 0, y: 20 });
      tl.to(subtitle, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3');
    }

    if (cta) {
      gsap.set(cta, { opacity: 0, y: 15, scale: 0.95 });
      tl.to(cta, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.4)' }, '-=0.2');
    }

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero-section">
      <div ref={imgRef} style={{ position: 'absolute', inset: 0 }}>
        <SafeImage
          src={imgSrc}
          alt={title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      <div className="hero-overlay" />
      <div ref={contentRef} className="hero-content">
        <h1 className="hero-title">{title}</h1>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        {ctaText && ctaLink && (
          <Link href={ctaLink} className="hero-cta">
            {ctaText}
            <ArrowRight size={20} />
          </Link>
        )}
      </div>
    </section>
  );
}
