'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronLeft, ChevronRight, Search, Compass, Plane, Calendar } from 'lucide-react';
import SafeImage from './SafeImage';
import { getImageUrl } from '@/lib/image';
import gsap from 'gsap';

export type Slide = {
  id: number;
  type: 'video' | 'image';
  src: string;
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
};

interface HeroSliderProps {
  slides: Slide[];
  autoPlayInterval?: number;
}

export default function HeroSlider({ slides, autoPlayInterval = 6000 }: HeroSliderProps) {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchType, setSearchType] = useState('all');
  const [searchText, setSearchText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressTween = useRef<gsap.core.Tween | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isAnimating = useRef(false);

  // Animate content in with GSAP text stagger
  const animateContentIn = useCallback(() => {
    const container = contentRef.current;
    if (!container) return;

    const kicker = container.querySelector('.hero-kicker');
    const title = container.querySelector('.hero-title');
    const subtitle = container.querySelector('.hero-subtitle');
    const cta = container.querySelector('.hero-cta');

    const tl = gsap.timeline();

    if (kicker) {
      gsap.set(kicker, { opacity: 0, y: 15, letterSpacing: '0.4em', filter: 'blur(3px)' });
      tl.to(kicker, { opacity: 1, y: 0, letterSpacing: '0.3em', filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' });
    }

    const wordSpans = container.querySelectorAll('.hero-title-word');
    if (wordSpans.length > 0) {
      gsap.set(title, { filter: 'blur(0px)', opacity: 1, y: 0 });
      gsap.set(wordSpans, { y: 60, rotateX: 45, opacity: 0, filter: 'blur(5px)', transformPerspective: 800, transformOrigin: 'center bottom' });
      tl.to(wordSpans, {
        y: 0,
        rotateX: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.85,
        stagger: 0.05,
        ease: 'power4.out',
      }, '-=0.5');
    }

    if (subtitle) {
      gsap.set(subtitle, { opacity: 0, y: 15, filter: 'blur(3px)' });
      tl.to(
        subtitle,
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power2.out' },
        '-=0.4'
      );
    }

    if (cta) {
      gsap.set(cta, { opacity: 0, y: 20, scale: 0.95, filter: 'blur(4px)' });
      tl.to(
        cta,
        { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.6, ease: 'back.out(1.4)' },
        '-=0.3'
      );
    }

    return tl;
  }, []);

  // Animate content out
  const animateContentOut = useCallback(() => {
    const container = contentRef.current;
    if (!container) return;

    return gsap.to(container.children, {
      opacity: 0,
      y: -15,
      filter: 'blur(3px)',
      duration: 0.35,
      stagger: 0.05,
      ease: 'power2.in',
    });
  }, []);

  // Ken Burns effect on active media
  const startKenBurns = useCallback((index: number) => {
    const media = mediaRefs.current[index];
    if (!media) return;

    const inner = media.querySelector('video, img');
    if (!inner) return;

    const scaleTarget = 1.08 + Math.random() * 0.04;
    const xTarget = (Math.random() - 0.5) * 3;
    const yTarget = (Math.random() - 0.5) * 3;

    gsap.set(inner, { scale: 1, x: 0, y: 0 });
    gsap.to(inner, {
      scale: scaleTarget,
      x: xTarget + '%',
      y: yTarget + '%',
      duration: autoPlayInterval / 1000 + 1,
      ease: 'none',
    });
  }, [autoPlayInterval]);

  // Start autoplay progress bar
  const startProgress = useCallback(() => {
    if (!progressRef.current) return;
    progressTween.current?.kill();
    gsap.set(progressRef.current, { scaleX: 0 });
    progressTween.current = gsap.to(progressRef.current, {
      scaleX: 1,
      duration: autoPlayInterval / 1000,
      ease: 'none',
    });
  }, [autoPlayInterval]);

  // Transition to a new slide
  const goToSlide = useCallback(
    (newIndex: number) => {
      if (isAnimating.current || newIndex === currentSlide) return;
      isAnimating.current = true;

      const outAnim = animateContentOut();

      gsap.delayedCall(outAnim ? 0.35 : 0, () => {
        setCurrentSlide(newIndex);

        mediaRefs.current.forEach((el, i) => {
          if (!el) return;
          const inner = el.querySelector('video, img');
          if (i === newIndex) {
            gsap.set(el, { zIndex: 2 });
            gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.4, ease: 'power2.inOut' });
            if (inner) {
              gsap.fromTo(inner, 
                { scale: 1.18, filter: 'blur(8px)' }, 
                { scale: 1.05, filter: 'blur(0px)', duration: 1.8, ease: 'power3.out' }
              );
            }
          } else if (i === currentSlide) {
            gsap.set(el, { zIndex: 1 });
            gsap.to(el, { opacity: 0, duration: 1.2, ease: 'power2.inOut' });
            if (inner) {
              gsap.to(inner, { scale: 0.96, filter: 'blur(5px)', duration: 1.4, ease: 'power2.inOut' });
            }
          } else {
            gsap.set(el, { opacity: 0, zIndex: 0 });
          }
        });

        startKenBurns(newIndex);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            animateContentIn();
            startProgress();
            isAnimating.current = false;
          });
        });
      });
    },
    [currentSlide, animateContentIn, animateContentOut, startKenBurns, startProgress]
  );

  const handleNext = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, slides.length, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, slides.length, goToSlide]);

  // Initial animation
  useEffect(() => {
    if (!slides.length) return;

    const timer = setTimeout(() => {
      mediaRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, { opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 1 });
        const inner = el.querySelector('video, img');
        if (i === 0 && inner) {
          gsap.set(inner, { scale: 1.05 });
        }
      });

      startKenBurns(0);
      animateContentIn();
      startProgress();
    }, 200);

    return () => clearTimeout(timer);
  }, [slides.length, animateContentIn, startKenBurns, startProgress]);

  // 3D Parallax Hook
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { width, height, left, top } = container.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) / (width / 2); // -1 to 1
      const y = (e.clientY - top - height / 2) / (height / 2); // -1 to 1

      const content = container.querySelector('.hero-slider-content');
      const bgWrapper = container.querySelector('.hero-slider-bg-wrapper');

      if (content) {
        gsap.to(content, {
          x: x * 18,
          y: y * 12,
          rotateY: x * 6,
          rotateX: -y * 6,
          transformPerspective: 800,
          duration: 1.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      if (bgWrapper) {
        gsap.to(bgWrapper, {
          x: -x * 25,
          y: -y * 20,
          scale: 1.03,
          duration: 1.5,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const handleMouseLeave = () => {
      const content = container.querySelector('.hero-slider-content');
      const bgWrapper = container.querySelector('.hero-slider-bg-wrapper');

      if (content) {
        gsap.to(content, {
          x: 0,
          y: 0,
          rotateY: 0,
          rotateX: 0,
          duration: 1.5,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }

      if (bgWrapper) {
        gsap.to(bgWrapper, {
          x: 0,
          y: 0,
          scale: 1,
          duration: 1.8,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Autoplay
  useEffect(() => {
    if (slides.length <= 1) return;

    intervalRef.current = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentSlide, slides.length, autoPlayInterval, handleNext]);

  if (!slides || slides.length === 0) return null;

  const current = slides[currentSlide];

  return (
    <section className="hero-slider-section" ref={containerRef}>
      {/* Background Media */}
      <div className="hero-slider-bg-wrapper">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            ref={(el) => { mediaRefs.current[index] = el; }}
            className="hero-slider-media"
            style={{ opacity: index === 0 ? 1 : 0 }}
          >
            {slide.type === 'video' ? (
              <video
                src={slide.src}
                autoPlay
                loop
                muted
                playsInline
                className="hero-slider-video"
              />
            ) : (
              <SafeImage
                src={getImageUrl(slide.src)}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
            )}
          </div>
        ))}
      </div>

      <div className="hero-overlay" />

      {/* Content */}
      <div className="container hero-slider-container">
        <div ref={contentRef} className="hero-slider-content">
          <span className="hero-kicker inline-flex items-center gap-2.5">
            <span className="inline-block h-4 w-[3px] rounded-full bg-[var(--color-accent-500)]" />
            Doha &bull; Qatar &bull; Transit &amp; Stopovers
          </span>
          <h1 className="hero-title">
            {current.title.split(/\s+/).map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}>
                  <span className="hero-title-word" style={{ display: 'inline-block' }}>{word}</span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </h1>
          <div className="h-[3px] w-14 rounded-full bg-[var(--color-accent-500)] mb-4" />
          <p className="hero-subtitle">{current.subtitle}</p>
          <div className="hero-cta flex flex-wrap items-center gap-3.5">
            {current.ctaText && current.ctaLink && (
              <Link
                href={current.ctaLink}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-500)] px-7 py-3.5 text-sm font-bold text-[#030f24] shadow-lg transition-all duration-300 hover:bg-[var(--color-accent-400)] hover:-translate-y-0.5"
              >
                {current.ctaText}
                <ArrowRight size={18} />
              </Link>
            )}
            <Link
              href="/custom-tour"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-600)]/90 border border-white/25 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[var(--color-primary-600)] hover:-translate-y-0.5"
            >
              Speak to a Specialist
            </Link>
          </div>

          {/* DreamsTour-Inspired Glassmorphic Quick Tour Finder */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const params = new URLSearchParams();
              if (searchType !== 'all') params.set('type', searchType);
              if (searchText.trim()) params.set('search', searchText.trim());
              const qs = params.toString();
              router.push(qs ? `/packages?${qs}` : '/packages');
            }}
            className="mt-7 max-w-2xl rounded-2xl border border-white/20 bg-[#030f24]/65 backdrop-blur-md p-2.5 shadow-2xl"
          >
            <div className="flex flex-wrap items-center gap-1.5 mb-2 px-1">
              {[
                { id: 'all', label: 'All Tours', icon: Compass },
                { id: 'transit-8', label: '8+ Hrs Transit', icon: Plane },
                { id: 'transit-12', label: '12+ Hrs Transit', icon: Plane },
                { id: 'stopover', label: 'Stopover', icon: Calendar },
              ].map((tab) => {
                const TabIcon = tab.icon;
                const active = searchType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSearchType(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--color-accent-500)] text-[#030f24]'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <TabIcon size={12} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-xl bg-white p-1.5">
              <div className="flex flex-1 items-center gap-2.5 px-3 py-1.5">
                <Search size={16} className="text-[var(--color-primary-600)] shrink-0" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search Doha city tour, desert safari, Souq Waqif..."
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-[var(--color-gray-900)] placeholder:text-[var(--color-gray-400)] outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[var(--color-primary-600)] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[var(--color-primary-700)] transition-colors cursor-pointer shrink-0"
              >
                Search Tours
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Swotah-Style Marquee Deals Ticker */}
      <div className="swotah-ticker-wrap absolute bottom-0 left-0 right-0 z-20 flex h-12 items-center bg-[#030f24]/92 backdrop-blur-md border-t border-white/10">
        <div
          className="shrink-0 h-full flex items-center bg-[var(--color-accent-500)] px-4 sm:px-6 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#030f24]"
          style={{ clipPath: 'polygon(0 0, 92% 0, 100% 100%, 0% 100%)' }}
        >
          Doha Highlights
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="swotah-ticker-track gap-8 px-6 text-xs text-white/90">
            {[
              { label: '8+ Hours Doha Transit Tour', tag: 'BESTSELLER', href: '/packages?type=transit-8' },
              { label: '12+ Hours Layover & Desert Safari', tag: 'POPULAR', href: '/packages?type=transit-12' },
              { label: 'Stopover in Doha (2–4 Days)', tag: 'CURATED', href: '/packages?type=stopover' },
              { label: 'Corporate & MICE Events', tag: 'VIP', href: '/corporate-mice' },
              { label: 'Request a Custom Itinerary', tag: 'TAILOR-MADE', href: '/custom-tour' },
              { label: '8+ Hours Doha Transit Tour', tag: 'BESTSELLER', href: '/packages?type=transit-8' },
              { label: '12+ Hours Layover & Desert Safari', tag: 'POPULAR', href: '/packages?type=transit-12' },
              { label: 'Stopover in Doha (2–4 Days)', tag: 'CURATED', href: '/packages?type=stopover' },
              { label: 'Corporate & MICE Events', tag: 'VIP', href: '/corporate-mice' },
              { label: 'Request a Custom Itinerary', tag: 'TAILOR-MADE', href: '/custom-tour' },
            ].map((deal, idx) => (
              <Link
                key={idx}
                href={deal.href}
                style={{ color: '#ffffff', textDecoration: 'none' }}
                className="inline-flex items-center gap-2.5 whitespace-nowrap hover:!text-[var(--color-accent-400)] transition-colors"
              >
                <span className="font-semibold text-white">{deal.label}</span>
                <span className="rounded-full bg-[var(--color-accent-500)] px-2.5 py-0.5 text-[10px] font-extrabold text-[#030f24]">
                  {deal.tag}
                </span>
                <span className="text-white/40">&bull;</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {slides.length > 1 && (
        <div className="slider-progress-track">
          <div ref={progressRef} className="slider-progress-fill" />
        </div>
      )}

      {/* Navigation Controls */}
      {slides.length > 1 && (
        <>
          <button className="slider-nav-btn prev" onClick={handlePrev} aria-label="Previous slide">
            <ChevronLeft size={32} />
          </button>
          <button className="slider-nav-btn next" onClick={handleNext} aria-label="Next slide">
            <ChevronRight size={32} />
          </button>

          <div className="slider-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Scroll Indicator */}
      <div className="hero-scroll-indicator" style={{ bottom: '4.5rem' }}>
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
        <span className="scroll-text">Scroll to explore</span>
      </div>
    </section>
  );
}
