'use client';

import { useState, useEffect, useRef } from 'react';
import SafeImage from '@/components/ui/SafeImage';
import { getImageUrl } from '@/lib/image';
import PageHero from '@/components/ui/PageHero';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

interface GalleryImage {
  id: number;
  url: string;
  name: string;
  package_name: string;
  package_slug: string;
}

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(`${API_URL}/gallery`)
      .then(res => res.json())
      .then(data => {
        setImages(data.data || []);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  // GSAP image reveal on scroll
  useEffect(() => {
    if (loading || !gridRef.current || images.length === 0) return;

    const items = gridRef.current.querySelectorAll('.gallery-item');
    if (!items.length) return;

    // ClipPath reveal + fade for each gallery item
    items.forEach((item, i) => {
      const directions = ['left', 'bottom', 'left', 'right'];
      const dir = directions[i % directions.length];

      const clipMap: Record<string, { from: string; to: string }> = {
        left: { from: 'inset(0 100% 0 0)', to: 'inset(0 0% 0 0)' },
        right: { from: 'inset(0 0 0 100%)', to: 'inset(0 0 0 0%)' },
        bottom: { from: 'inset(100% 0 0 0)', to: 'inset(0% 0 0 0)' },
      };

      const { from, to } = clipMap[dir];

      gsap.set(item, { clipPath: from, opacity: 0 });
      gsap.to(item, {
        clipPath: to,
        opacity: 1,
        duration: 0.8,
        delay: (i % 3) * 0.1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (gridRef.current?.contains(st.trigger as Node)) {
          st.kill();
        }
      });
    };
  }, [loading, images]);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevImage = () => setLightboxIdx(prev => (prev !== null && prev > 0 ? prev - 1 : images.length - 1));
  const nextImage = () => setLightboxIdx(prev => (prev !== null && prev < images.length - 1 ? prev + 1 : 0));

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, images.length]);

  return (
    <>
      <PageHero
        title="Photo Gallery"
        subtitle="Unforgettable moments captured during our tours"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
      />

      <section className="section-padding">
        <div className="container">
          {loading ? (
            <div className="gallery-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ aspectRatio: '4/3', borderRadius: 'var(--radius-lg)' }} />
              ))}
            </div>
          ) : images.length > 0 ? (
            <div ref={gridRef} className="gallery-grid">
              {images.map((img, i) => (
                <div key={img.id} className="gallery-item" onClick={() => openLightbox(i)}>
                  <SafeImage
                    src={getImageUrl(img.url)}
                    alt={img.name || img.package_name}
                    width={600}
                    height={400}
                    className="object-cover"
                  />
                  <div className="gallery-item-overlay">
                    <span>{img.package_name}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon"><Camera size={32} /></div>
              <h3 className="empty-state-title">No Gallery Images Yet</h3>
              <p className="empty-state-text">Photos from our tours will appear here soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* Animated Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && images[lightboxIdx] && (
          <motion.div
            className="lightbox-overlay"
            onClick={closeLightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.button
              className="lightbox-close"
              onClick={closeLightbox}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ delay: 0.1, duration: 0.2 }}
            >
              <X size={24} />
            </motion.button>
            <button className="lightbox-nav lightbox-prev" onClick={e => { e.stopPropagation(); prevImage(); }}>
              <ChevronLeft size={28} />
            </button>
            <motion.img
              key={lightboxIdx}
              src={getImageUrl(images[lightboxIdx].url)}
              alt={images[lightboxIdx].name}
              className="lightbox-image"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
            <button className="lightbox-nav lightbox-next" onClick={e => { e.stopPropagation(); nextImage(); }}>
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
