'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { apiFetch } from '@/lib/api';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);

  const [settings, setSettings] = useState({
    contact_email: 'concierge@nexusdoha.com',
    contact_phone: '+974 4400 1234',
    contact_address: 'Level 22, Tornado Tower\nWest Bay, Doha, Qatar',
    about_us_summary: 'Your premier gateway to discovering Doha, Qatar — transit tours, stopovers, holidays, and corporate MICE travel.',
    social_facebook: '#',
    social_twitter: '#',
    social_instagram: '#',
    social_linkedin: '#',
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await apiFetch<any>('/settings');
        if (res) {
          setSettings(prev => ({
            ...prev,
            contact_email: res.contact_email || prev.contact_email,
            contact_phone: res.contact_phone || prev.contact_phone,
            contact_address: res.contact_address || prev.contact_address,
            about_us_summary: res.about_us_summary || prev.about_us_summary,
            social_facebook: res.social_facebook || prev.social_facebook,
            social_twitter: res.social_twitter || prev.social_twitter,
            social_instagram: res.social_instagram || prev.social_instagram,
            social_linkedin: res.social_linkedin || prev.social_linkedin,
          }));
        }
      } catch (err) {
        console.warn('Could not load dynamic footer settings', err);
      }
    };
    fetchSettings();
  }, []);

  return (
    <footer 
      ref={containerRef} 
      style={{ 
        background: 'linear-gradient(to bottom, #0F172A, #020617)', 
        color: '#F8FAFC', 
        position: 'relative', 
        overflow: 'hidden', 
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        borderTop: '1px solid rgba(255,255,255,0.06)'
      }}
    >
      {/* Premium dark glow ambient light */}
      <div 
        style={{ 
          position: 'absolute', 
          top: '-200px', 
          left: '50%', 
          transform: 'translateX(-50%)', 
          width: '600px', 
          height: '400px', 
          background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)', 
          pointerEvents: 'none',
          zIndex: 1
        }} 
      />

      {/* Embedded CSS for modern styling, transitions, and hover effects */}
      <style dangerouslySetInnerHTML={{__html: `
        .footer-link {
          color: #94A3B8;
          text-decoration: none;
          font-size: 0.9375rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-block;
        }
        .footer-link:hover {
          color: #F59E0B;
          transform: translateX(4px);
        }
        .footer-input {
          width: 100%;
          padding: 0.875rem 1.25rem;
          padding-right: 3.5rem;
          border-radius: 99px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.03);
          color: #fff;
          font-size: 0.875rem;
          outline: none;
          transition: all 0.3s ease;
        }
        .footer-input:focus {
          border-color: #F59E0B;
          background: rgba(255,255,255,0.06);
          box-shadow: 0 0 20px rgba(245,158,11,0.1);
        }
        .footer-btn {
          position: absolute;
          right: 4px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #F59E0B;
          color: #fff;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .footer-btn:hover {
          background: #D97706;
          transform: scale(1.05);
        }
        .footer-social-link {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94A3B8;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .footer-social-link:hover {
          color: #fff;
          background: #F59E0B;
          border-color: #F59E0B;
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(245,158,11,0.25);
        }
      `}} />

      <motion.div style={{ y, opacity, paddingTop: '5rem', paddingBottom: '3rem', position: 'relative', zIndex: 2 }}>
        <div className="container">

          {/* 4-Column Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>

            {/* Col 1: Brand & Newsletter */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Link href="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '1.5rem', lineHeight: 0 }}>
                {/* Apply brightness/invert to output a stunning pure white logo */}
                <img
                  src="/nexus-doha-logo.png"
                  alt="Nexus Doha"
                  style={{ height: '55px', width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
                />
              </Link>
              <p style={{ color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.75rem', fontSize: '0.9375rem' }}>
                {settings.about_us_summary}
              </p>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', maxWidth: '300px' }}>
                <input
                  type="email"
                  placeholder="Join our private list"
                  className="footer-input"
                />
                <button className="footer-btn" aria-label="Subscribe">
                  <Send size={14} />
                </button>
              </div>
            </div>

            {/* Col 2: Tour Packages */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.5rem', letterSpacing: '0.02em' }}>Tour Packages</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {[
                  { label: '8+ Hours Transit', href: '/packages?type=transit-8' },
                  { label: '12+ Hours Transit', href: '/packages?type=transit-12' },
                  { label: 'Stopover in Doha', href: '/packages?type=stopover' },
                  { label: 'Holidays in Doha', href: '/packages?type=holidays' },
                  { label: 'Request Custom Tour', href: '/custom-tour' },
                  { label: 'All Packages', href: '/packages' },
                ].map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Company & Support */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.5rem', letterSpacing: '0.02em' }}>Company</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {[
                  { label: 'About Us', href: '/about' },
                  { label: 'Our Services', href: '/services' },
                  { label: 'Corporate & MICE', href: '/corporate-mice' },
                  { label: 'Doha Attractions', href: '/attractions' },
                  { label: 'Our Partners', href: '/partners' },
                  { label: 'Become a Partner', href: '/contact?subject=partnership' },
                ].map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.5rem', letterSpacing: '0.02em' }}>Contact</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#94A3B8', fontSize: '0.9375rem', lineHeight: 1.5 }}>
                  <MapPin size={18} color="#F59E0B" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>
                    {settings.contact_address.split('\n').map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        {index < settings.contact_address.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#94A3B8', fontSize: '0.9375rem' }}>
                  <Phone size={18} color="#F59E0B" style={{ flexShrink: 0 }} />
                  <span>{settings.contact_phone}</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#94A3B8', fontSize: '0.9375rem' }}>
                  <Mail size={18} color="#F59E0B" style={{ flexShrink: 0 }} />
                  <span>{settings.contact_email}</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>

            <div style={{ color: '#64748B', fontSize: '0.875rem', fontWeight: 500 }}>
              &copy; {currentYear} Nexus Doha. All rights reserved.
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', color: '#64748B', fontSize: '0.8125rem', fontWeight: 500 }}>
              {[
                { label: 'FAQ', href: '/faq' },
                { label: 'Testimonials', href: '/testimonials' },
                { label: 'Help Center', href: '/help-center' },
                { label: 'Terms', href: '/terms' },
                { label: 'Refund Policy', href: '/refund-policy' },
                { label: 'Privacy', href: '/privacy' },
              ].map((link, i) => (
                <React.Fragment key={link.href}>
                  {i > 0 && <span style={{ color: 'rgba(255,255,255,0.1)' }}>•</span>}
                  <Link href={link.href} style={{ color: '#64748B', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}>{link.label}</Link>
                </React.Fragment>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {/* Custom SVG Social Icons within premium circular buttons */}
              {[
                { name: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3.81l.34-4H14V7a1 1 0 0 1 1-1h3z', url: settings.social_facebook },
                { name: 'Twitter', path: 'M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z', url: settings.social_twitter },
                { name: 'Instagram', path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z', url: settings.social_instagram },
                { name: 'LinkedIn', path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z', url: settings.social_linkedin }
              ].map((icon, i) => (
                <a
                  key={i}
                  href={icon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={icon.name}
                  className="footer-social-link"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>

          </div>

        </div>
      </motion.div>
    </footer>
  );
}
