"use client";

import React, { useState, useEffect } from 'react';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactForm from '@/components/ui/ContactForm';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import { apiFetch } from '@/lib/api';

export default function ContactPage() {
  const [settings, setSettings] = useState({
    contact_email: 'info@nexusdoha.com',
    contact_phone: '+974 4400 1234',
    contact_address: 'Level 22, Tornado Tower, West Bay, Doha, Qatar',
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await apiFetch<any>('/settings');
        if (res) {
          setSettings({
            contact_email: res.contact_email || 'info@nexusdoha.com',
            contact_phone: res.contact_phone || '+974 4400 1234',
            contact_address: res.contact_address || 'Level 22, Tornado Tower, West Bay, Doha, Qatar',
          });
        }
      } catch (err) {
        console.warn('Could not load dynamic contact settings', err);
      }
    };
    fetchSettings();
  }, []);

  const CONTACT_INFO = [
    {
      icon: Phone,
      title: 'Call or WhatsApp',
      details: settings.contact_phone,
      subtext: 'Support hours: Sat - Thu, 8 AM - 8 PM',
      href: `tel:${settings.contact_phone.replace(/\s+/g, '')}`
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: settings.contact_email,
      subtext: 'We typically reply within 24 hours',
      href: `mailto:${settings.contact_email}`
    },
    {
      icon: MapPin,
      title: 'Office Location',
      details: settings.contact_address.replace(/\n/g, ', '),
      subtext: 'Bespoke visits by prior appointment only',
      href: `https://maps.google.com/?q=${encodeURIComponent(settings.contact_address)}`
    },
    {
      icon: Clock,
      title: 'Operating Hours',
      details: '08:00 AM - 08:00 PM',
      subtext: 'Emergency booking hotline: 24/7 active',
      href: null
    }
  ];

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Connect with Nexus Doha — transit tours, stopovers, holidays, and corporate travel in Qatar."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="section-padding" style={{ backgroundColor: 'var(--color-gray-50)' }}>
        <div className="container">
          
          <SectionHeading
            label="Get in Touch"
            title="We'd Love to Hear From You"
            subtitle="Send us a message or contact us directly. Our travel curators are standing by to design your dream journey."
            centered
          />

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--spacing-10)',
            marginTop: 'var(--spacing-8)'
          }} className="grid-lg-2">
            
            {/* Left Column: Contact Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem'
              }}>
                {CONTACT_INFO.map((info, idx) => {
                  const Icon = info.icon;
                  const CardContent = (
                    <div
                      className="animate-fade-in-up"
                      style={{
                        backgroundColor: '#fff',
                        padding: '2rem 1.5rem',
                        borderRadius: 'var(--radius-2xl)',
                        boxShadow: 'var(--shadow-sm)',
                        border: '1px solid rgba(0,0,0,0.04)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem',
                        height: '100%',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        animationDelay: `${idx * 100}ms`
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                      }}
                    >
                      <div style={{
                        width: '44px', height: '44px',
                        borderRadius: 'var(--radius-xl)',
                        backgroundColor: 'var(--color-primary-50)',
                        color: 'var(--color-primary-700)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <Icon size={22} />
                      </div>
                      <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.125rem',
                        fontWeight: 600,
                        color: 'var(--color-gray-800)',
                        margin: 0
                      }}>
                        {info.title}
                      </h3>
                      <p style={{
                        fontSize: 'var(--font-size-md)',
                        fontWeight: 700,
                        color: 'var(--color-primary-800)',
                        margin: 0,
                        wordBreak: 'break-word'
                      }}>
                        {info.details}
                      </p>
                      <p style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-gray-500)',
                        margin: 0
                      }}>
                        {info.subtext}
                      </p>
                    </div>
                  );

                  return info.href ? (
                    <a href={info.href} key={idx} target={info.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                      {CardContent}
                    </a>
                  ) : (
                    <div key={idx}>{CardContent}</div>
                  );
                })}
              </div>

              {/* Map/Location Placeholder Card */}
              <div
                className="animate-fade-in-up"
                style={{
                  backgroundColor: '#fff',
                  borderRadius: 'var(--radius-2xl)',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid rgba(0,0,0,0.04)',
                  overflow: 'hidden',
                  flexGrow: 1,
                  minHeight: '280px',
                  display: 'flex',
                  flexDirection: 'column',
                  animationDelay: '400ms'
                }}
              >
                <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={20} style={{ color: 'var(--color-accent-500)' }} /> Find Us in Doha
                  </h3>
                </div>
                <div style={{
                  flexGrow: 1,
                  background: 'linear-gradient(rgba(0,0,0,0.02), rgba(0,0,0,0.05)), url("https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=800&q=80")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '2rem', textAlign: 'center', position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundColor: 'rgba(17, 24, 39, 0.4)',
                    backdropFilter: 'blur(2px)', zIndex: 1
                  }} />
                  <div style={{ position: 'relative', zIndex: 2, color: '#fff' }}>
                    <p style={{ fontWeight: 700, fontSize: '1.25rem', margin: '0 0 0.5rem 0', color: '#fff' }}>
                      {settings.contact_address.split(',')[0]}
                    </p>
                    <p style={{ fontSize: 'var(--font-size-xs)', margin: '0 0 1.5rem 0', color: 'rgba(255,255,255,0.8)' }}>
                      {settings.contact_address.includes(',') ? settings.contact_address.substring(settings.contact_address.indexOf(',') + 1).trim() : 'Doha, Qatar'}
                    </p>
                    <a href={`https://maps.google.com/?q=${encodeURIComponent(settings.contact_address)}`} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-sm">
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div
              className="animate-fade-in-up"
              style={{
                backgroundColor: '#fff',
                padding: '3rem 2.5rem',
                borderRadius: 'var(--radius-3xl)',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid rgba(0,0,0,0.04)',
                animationDelay: '200ms'
              }}
            >
              <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--color-accent-50)', color: 'var(--color-accent-600)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: 0 }}>
                    Send an Inquiry
                  </h3>
                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-gray-500)', margin: 0 }}>
                    Fill out the form below and we will contact you.
                  </p>
                </div>
              </div>

              <ContactForm />
            </div>

          </div>
          
        </div>
      </section>
    </>
  );
}
