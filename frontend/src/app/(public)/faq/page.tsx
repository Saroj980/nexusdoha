"use client";

import React, { useState } from 'react';
import PageHero from '@/components/ui/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import { HelpCircle, ChevronDown, Search, BookOpen, ShieldCheck, CreditCard } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'tours' | 'safari' | 'payments';
}

const FAQS: FAQItem[] = [
  {
    category: 'general',
    question: 'What is the best time of year to visit Qatar?',
    answer: 'The ideal time to visit Qatar is between November and April, when the weather is pleasant and mild (ranging from 18°C to 28°C). This is perfect for outdoor excursions, desert safaris, and beach activities. Summers (June to September) can be extremely hot and humid.'
  },
  {
    category: 'general',
    question: 'Do I need a visa to visit Qatar?',
    answer: 'Qatar offers visa-free entry to citizens of over 100 countries, including the US, Canada, UK, EU nations, Australia, and many GCC countries. Depending on your nationality, you can obtain a visa waiver on arrival valid for either 30 or 180 days.'
  },
  {
    category: 'safari',
    question: 'Is dune bashing safe for everyone?',
    answer: 'Dune bashing is a thrilling adventure but involves high-speed driving over steep dunes. For safety reasons, it is not recommended for pregnant women, infants under 3 years old, individuals with back/neck conditions, or major heart problems. We can arrange alternative gentle desert drives upon request.'
  },
  {
    category: 'safari',
    question: 'What should I wear for a Desert Safari?',
    answer: 'We recommend wearing loose, comfortable clothing made of breathable fabrics (like linen or cotton). Sandals or slip-on shoes are ideal as sand will inevitably get into them. If you are doing an evening safari, bring a light jacket or sweater, as the desert temperature drops noticeably after sunset.'
  },
  {
    category: 'tours',
    question: 'Can we customize our tour packages?',
    answer: 'Absolutely! We specialize in bespoke private tours. You can collaborate with our travel specialists to create custom itineraries, pick specific hotels, choose activities, and tailor the duration to match your preferences. Simply contact us through our Contact Page or select "Custom Package" on the form.'
  },
  {
    category: 'tours',
    question: 'Are tour guides fluent in multiple languages?',
    answer: 'Yes, our certified professional guides are multilingual. By default, tours are conducted in English and Arabic. If you require a guide fluent in French, German, Italian, Spanish, Mandarin, or Hindi, please let us know in advance during your booking.'
  },
  {
    category: 'payments',
    question: 'What payment methods do you accept?',
    answer: 'We accept major credit cards (Visa, MasterCard, American Express), bank transfers, and secure online payment links. For corporate bookings, commercial invoices and wire transfers can also be arranged.'
  },
  {
    category: 'payments',
    question: 'What is your cancellation and refund policy?',
    answer: 'Cancellations made up to 72 hours prior to the tour start time are eligible for a full refund. Cancellations made between 24 and 72 hours receive a 50% refund, while cancellations within 24 hours of the tour are non-refundable. Custom group tours may have specific terms defined in their booking agreement.'
  }
];

export default function FAQPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'general' | 'tours' | 'safari' | 'payments'>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  const filteredFAQs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(search.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our tours, bookings, and policies."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
      />

      <section className="section-padding" style={{ backgroundColor: 'var(--color-gray-50)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          
          {/* Search & Category Filter */}
          <div style={{ marginBottom: 'var(--spacing-10)' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              background: '#fff', padding: '0.75rem 1.25rem',
              borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)',
              border: '1px solid rgba(0, 0, 0, 0.05)', marginBottom: '1.5rem'
            }}>
              <Search size={20} style={{ color: 'var(--color-gray-400)' }} />
              <input
                type="text"
                placeholder="Search questions or answers..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  border: 'none', outline: 'none', width: '100%',
                  fontSize: 'var(--font-size-md)', color: 'var(--color-gray-700)'
                }}
              />
            </div>

            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: '0.5rem',
              justifyContent: 'center', marginBottom: '1rem'
            }}>
              {[
                { id: 'all', label: 'All FAQs', icon: BookOpen },
                { id: 'general', label: 'General', icon: HelpCircle },
                { id: 'tours', label: 'Tours', icon: ShieldCheck },
                { id: 'safari', label: 'Safaris', icon: HelpCircle },
                { id: 'payments', label: 'Payments', icon: CreditCard }
              ].map(cat => {
                const Icon = cat.icon;
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id as any); setOpenIndex(null); }}
                    className="btn btn-sm"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      borderRadius: 'var(--radius-full)',
                      padding: '0.5rem 1.25rem',
                      backgroundColor: isSelected ? 'var(--color-primary-700)' : '#fff',
                      color: isSelected ? '#fff' : 'var(--color-gray-700)',
                      border: isSelected ? 'none' : '1px solid rgba(0,0,0,0.08)',
                      cursor: 'pointer', boxShadow: isSelected ? 'var(--shadow-md)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <Icon size={16} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* FAQ Accordion List */}
          {filteredFAQs.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredFAQs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="animate-fade-in-up"
                    style={{
                      backgroundColor: '#fff',
                      borderRadius: 'var(--radius-xl)',
                      boxShadow: isOpen ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                      border: '1px solid rgba(0, 0, 0, 0.04)',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      animationDelay: `${idx * 50}ms`
                    }}
                  >
                    <button
                      onClick={() => toggleFAQ(idx)}
                      style={{
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', width: '100%',
                        padding: '1.25rem 1.5rem', border: 'none',
                        background: 'transparent', textAlign: 'left',
                        cursor: 'pointer', outline: 'none'
                      }}
                    >
                      <span style={{
                        fontSize: 'var(--font-size-md)',
                        fontWeight: 600,
                        color: isOpen ? 'var(--color-primary-700)' : 'var(--color-gray-800)',
                        transition: 'color 0.2s ease'
                      }}>
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={20}
                        style={{
                          color: isOpen ? 'var(--color-primary-700)' : 'var(--color-gray-400)',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                        }}
                      />
                    </button>
                    
                    <div style={{
                      maxHeight: isOpen ? '500px' : '0px',
                      overflow: 'hidden',
                      transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      borderTop: isOpen ? '1px solid rgba(0, 0, 0, 0.04)' : 'none'
                    }}>
                      <p style={{
                        padding: '1.25rem 1.5rem',
                        color: 'var(--color-gray-600)',
                        lineHeight: 1.6,
                        margin: 0,
                        fontSize: 'var(--font-size-sm)'
                      }}>
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <HelpCircle size={48} style={{ color: 'var(--color-gray-300)', marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-gray-600)' }}>
                No FAQs Found
              </h3>
              <p style={{ color: 'var(--color-gray-400)' }}>
                Try adjusting your search terms or selecting another category.
              </p>
            </div>
          )}

          {/* Need help footer card */}
          <div style={{
            marginTop: 'var(--spacing-12)',
            background: 'linear-gradient(135deg, var(--color-primary-800) 0%, var(--color-primary-900) 100%)',
            padding: '2.5rem', borderRadius: 'var(--radius-2xl)',
            textAlign: 'center', color: '#fff', boxShadow: 'var(--shadow-lg)'
          }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>
              Still Have Questions?
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: 'var(--font-size-sm)', marginBottom: '1.5rem' }}>
              Can&apos;t find the answer you&apos;re looking for? Reach out to our 24/7 dedicated travel support team.
            </p>
            <a href="/contact" className="btn btn-accent btn-lg">
              Contact Us
            </a>
          </div>

        </div>
      </section>
    </>
  );
}
