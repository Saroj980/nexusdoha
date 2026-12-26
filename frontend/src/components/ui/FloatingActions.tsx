'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { apiFetch } from '@/lib/api';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [whatsappDigits, setWhatsappDigits] = useState('97444001234');

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    apiFetch<{ contact_phone?: string }>('/settings')
      .then((res) => {
        if (!active || !res?.contact_phone) return;
        const digits = res.contact_phone.replace(/\D/g, '');
        if (digits.length >= 7) {
          setWhatsappDigits(digits);
        }
      })
      .catch(() => {
        // Keep default fallback number when settings endpoint is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B3D91] text-white border border-[#F5A623]/60 shadow-lg transition-all duration-300 hover:bg-[#082d6b] hover:-translate-y-0.5 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5 text-[#F5A623]" />
        </button>
      )}

      <a
        href={`https://wa.me/${whatsappDigits}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg transition-all duration-300 hover:bg-[#15803D] hover:-translate-y-0.5"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
