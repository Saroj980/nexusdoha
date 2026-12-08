'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import SafeImage from '../ui/SafeImage';
import { getImageUrl } from '@/lib/image';
import { Slide } from '../ui/HeroSlider';

interface FeaturedCardsProps {
  slides: Slide[];
}

export default function FeaturedCards({ slides }: FeaturedCardsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -344, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 344, behavior: 'smooth' });
    }
  };

  if (!slides || slides.length === 0) return null;

  return (
    <section className="hero-forge-section">
      <div className="container hero-forge-container">
        
        {/* Header Block */}
        <div className="hero-forge-header">
          <div className="hero-forge-badge">
            <span className="hero-forge-badge-dot" />
            Nexus Doha Collection
          </div>
          
          <h2 className="hero-forge-title">
            Featured Tour Experiences.{' '}
            <span className="hero-forge-emoji">🌴</span>{' '}
            Amazing, right?
          </h2>
          
          <p className="hero-forge-subtitle">
            Immersive transit & layover tours, premium desert safaris, and seamless MICE corporate travel in Doha.
          </p>
        </div>

        {/* Carousel Slider Row */}
        <div className="hero-forge-slider-wrapper" ref={scrollContainerRef}>
          <div className="hero-forge-track">
            {slides.map((slide, index) => (
              <Link
                key={slide.id}
                href={slide.ctaLink || '/packages'}
                className="hero-forge-card group"
              >
                {/* Media Wrapper */}
                <div className="hero-forge-card-media-wrapper">
                  {slide.type === 'video' ? (
                    <video
                      src={slide.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="hero-forge-card-media object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <SafeImage
                      src={getImageUrl(slide.src)}
                      alt={slide.title}
                      fill
                      className="hero-forge-card-media object-cover group-hover:scale-105 transition-transform duration-700"
                      priority={index < 3}
                    />
                  )}
                </div>
                
                {/* Gradient Shading */}
                <div className="hero-forge-card-overlay" />

                {/* Content Overlay */}
                <div className="hero-forge-card-content">
                  <div className="hero-forge-card-kicker">
                    <ArrowRight size={14} className="hero-forge-card-arrow" />
                    <span>
                      {index === 0
                        ? '+98% Rating'
                        : index === 1
                        ? 'Hamad Airport Connection'
                        : 'End-to-End MICE Solutions'}
                    </span>
                  </div>
                  <h3 className="hero-forge-card-title">{slide.title}</h3>
                  <p className="hero-forge-card-subtitle">{slide.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        {slides.length > 1 && (
          <div className="hero-forge-nav-controls">
            <button
              onClick={handleScrollLeft}
              className="hero-forge-nav-btn"
              aria-label="Scroll left"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={handleScrollRight}
              className="hero-forge-nav-btn"
              aria-label="Scroll right"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
