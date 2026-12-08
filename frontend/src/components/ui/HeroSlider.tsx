'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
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
  const [currentSlide, setCurrentSlide] = useState(0);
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
          <span className="hero-kicker">Nexus Doha Collection</span>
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
          <p className="hero-subtitle">{current.subtitle}</p>
          {current.ctaText && current.ctaLink && (
            <Link href={current.ctaLink} className="hero-cta">
              {current.ctaText}
              <ArrowRight size={20} />
            </Link>
          )}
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
      <div className="hero-scroll-indicator">
        <span className="scroll-mouse">
          <span className="scroll-wheel" />
        </span>
        <span className="scroll-text">Scroll to explore</span>
      </div>
    </section>
  );
}
