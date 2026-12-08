"use client";

import React, { useState, useEffect, use } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PageHero from '@/components/ui/PageHero';
import { useAuthStore } from '@/lib/store/useAuthStore';
import api from '@/lib/axios';
import { Calendar as CalendarIcon, User as UserIcon, Users as UsersIcon, Hotel as HotelIcon, AlertCircle, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

interface PackageDetail {
  id: number;
  name: string;
  slug: string;
  price: string;
  duration: number;
  duration_type?: string;
}

export default function BookingCheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const proposalToken = searchParams.get('proposal') || '';
  const { user, setAuth } = useAuthStore();

  const [pkg, setPkg] = useState<PackageDetail | null>(null);
  const [loadingPkg, setLoadingPkg] = useState(true);
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [bookingDate, setBookingDate] = useState(searchParams.get('date') || '');
  const [accommodationType, setAccommodationType] = useState(searchParams.get('accommodation') || 'Standard');
  const [travellers, setTravellers] = useState(parseInt(searchParams.get('travellers') || '1', 10));
  const [personalInfo, setPersonalInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    specialRequests: '',
    password: '',
    confirmPassword: '',
  });

  // Calculate pricing
  const basePrice = pkg ? parseFloat(pkg.price) : 0;
  const upgradeCost = accommodationType === 'Premium' ? 100 : (accommodationType === 'Luxury' ? 250 : 0);
  const pricePerPerson = basePrice + upgradeCost;
  const totalPrice = pricePerPerson * travellers;

  useEffect(() => {
    if (user) {
      setPersonalInfo(prev => ({
        ...prev,
        name: user.name,
        email: user.email
      }));
    }
  }, [user]);

  useEffect(() => {
    async function fetchProposalData() {
      if (!proposalToken) return;
      try {
        const res = await api.get(`/proposals/${proposalToken}`);
        if (res.data?.data) {
          const proposal = res.data.data;
          setPersonalInfo(prev => ({
            ...prev,
            name: proposal.customer_name || prev.name,
            email: proposal.customer_email || prev.email,
            phone: proposal.customer_phone || prev.phone,
          }));
          if (proposal.booking_date && !searchParams.get('date')) {
            setBookingDate(proposal.booking_date.substring(0, 10));
          }
          if (proposal.accommodation_type && !searchParams.get('accommodation')) {
            setAccommodationType(proposal.accommodation_type);
          }
          if (proposal.number_of_travellers && !searchParams.get('travellers')) {
            setTravellers(proposal.number_of_travellers);
          }
        }
      } catch (err) {
        console.error("Failed to load proposal details for checkout", err);
      }
    }
    fetchProposalData();
  }, [proposalToken]);

  useEffect(() => {
    async function fetchPackage() {
      try {
        const res = await api.get(`/packages/${slug}`, {
          params: proposalToken ? { proposal: proposalToken } : undefined
        });
        if (res.data?.data) {
          setPkg(res.data.data);
        }
      } catch (err) {
        setError('Failed to load tour package details. Please return to packages list.');
      } finally {
        setLoadingPkg(false);
      }
    }
    fetchPackage();
  }, [slug, proposalToken]);

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setPersonalInfo(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateStep = () => {
    setError('');
    if (step === 1) {
      if (!bookingDate) {
        setError('Please select a preferred tour date.');
        return false;
      }
      const selectedDate = new Date(bookingDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selectedDate < today) {
        setError('Booking date cannot be in the past.');
        return false;
      }
    }
    if (step === 4) {
      if (!personalInfo.name.trim()) {
        setError('Please enter your full name.');
        return false;
      }
      if (!personalInfo.email.trim() || !personalInfo.email.includes('@')) {
        setError('Please enter a valid email address.');
        return false;
      }
      if (!user) {
        if (!personalInfo.password || personalInfo.password.length < 8) {
          setError('Password must be at least 8 characters.');
          return false;
        }
        if (personalInfo.password !== personalInfo.confirmPassword) {
          setError('Passwords do not match.');
          return false;
        }
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setError('');
    setStep(prev => prev - 1);
  };

  const handleSubmitBooking = async () => {
    setSubmitting(false);
    setError('');

    try {
      setSubmitting(true);
      const payload: Record<string, any> = {
        tour_package_id: pkg?.id,
        booking_date: bookingDate,
        accommodation_type: accommodationType,
        number_of_travellers: travellers,
        name: personalInfo.name,
        email: personalInfo.email,
        phone: personalInfo.phone,
        special_requests: personalInfo.specialRequests,
      };
      if (!user && personalInfo.password) {
        payload.password = personalInfo.password;
        payload.password_confirmation = personalInfo.confirmPassword;
      }
      if (proposalToken) {
        payload.proposal_token = proposalToken;
      }

      const res = await api.post('/bookings', payload);
      if (res.data?.success) {
        // Track booking completed event
        if (proposalToken) {
          try {
            await api.post(`/proposals/${proposalToken}/track`, { event_type: 'booking_completed' });
          } catch (e) {
            console.error("Failed to track booking completion", e);
          }
        }

        // If JWT token returned, log them in
        if (res.data.access_token && res.data.user) {
          setAuth(res.data.user, res.data.access_token);
        }
        router.push('/profile?booking_success=true');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit booking request. Please check details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingPkg) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner">Loading Package Details...</div>
      </div>
    );
  }

  if (!pkg) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <AlertCircle size={48} style={{ color: 'var(--color-error)' }} />
        <p>{error || 'Package not found.'}</p>
        <button className="btn btn-primary" onClick={() => router.push('/packages')}>Browse All Packages</button>
      </div>
    );
  }

  return (
    <>
      <PageHero
        title={`Book: ${pkg.name}`}
        subtitle={`Select dates, accommodation class, and travellers to reserve your tour.`}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Packages', href: '/packages' }, { label: pkg.name, href: `/packages/${pkg.slug}` }, { label: 'Book' }]}
      />

      <section className="section-padding" style={{ backgroundColor: 'var(--color-gray-50)', minHeight: '80vh' }}>
        <div className="container" style={{ maxWidth: '1280px' }}>
          
          {/* Step Progress Bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '50%', left: '5%', right: '5%', height: '2px', background: 'var(--color-gray-200)', zIndex: 1, transform: 'translateY(-50%)' }} />
            <div style={{ position: 'absolute', top: '50%', left: '5%', width: `${((step - 1) / 4) * 90}%`, height: '2px', background: 'var(--color-accent-500)', zIndex: 2, transform: 'translateY(-50%)', transition: 'width 0.3s ease' }} />
            
            {[
              { num: 1, label: 'Date', icon: CalendarIcon },
              { num: 2, label: 'Stay', icon: HotelIcon },
              { num: 3, label: 'Guests', icon: UsersIcon },
              { num: 4, label: 'Details', icon: UserIcon },
              { num: 5, label: 'Confirm', icon: ShieldCheck }
            ].map(s => {
              const Icon = s.icon;
              const isCompleted = step > s.num;
              const isActive = step === s.num;
              return (
                <div key={s.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3, position: 'relative' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    backgroundColor: isCompleted || isActive ? 'var(--color-primary-800)' : '#fff',
                    color: isCompleted || isActive ? '#fff' : 'var(--color-gray-600)',
                    border: isActive ? '2px solid var(--color-accent-500)' : '2px solid var(--color-gray-300)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, transition: 'all 0.3s ease'
                  }}>
                    <Icon size={18} />
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: isActive ? 700 : 500, color: isActive ? 'var(--color-gray-800)' : 'var(--color-gray-600)', marginTop: '0.5rem' }}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="booking-checkout-grid">
            {/* Booking flow — left column */}
            <div className="booking-checkout-form" style={{ backgroundColor: '#fff', padding: '2.5rem', borderRadius: 'var(--radius-3xl)', boxShadow: 'var(--shadow-sm)', border: '1px solid rgba(0,0,0,0.04)' }}>
              
              {error && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem', background: 'hsl(0, 70%, 97%)', color: 'var(--color-error)', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem', fontSize: 'var(--font-size-sm)' }}>
                  <AlertCircle size={18} />
                  {error}
                </div>
              )}

              {/* Step 1: Date */}
              {step === 1 && (
                <div className="animate-fade-in">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                    Select Preferred Start Date
                  </h3>
                  <p style={{ color: 'var(--color-gray-500)', marginBottom: '2rem' }}>
                    Choose the date you wish to begin your tour. Bookings require real-time curator verification.
                  </p>
                  <div className="form-group" style={{ maxWidth: '400px' }}>
                    <label className="form-label">Preferred Date *</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={e => setBookingDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="form-input"
                      style={{ fontSize: 'var(--font-size-md)' }}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Accommodation */}
              {step === 2 && (
                <div className="animate-fade-in">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1rem' }}>
                    Select Accommodation Class
                  </h3>
                  <p style={{ color: 'var(--color-gray-500)', marginBottom: '2rem' }}>
                    Choose the level of comfort that best fits your travel style.
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { id: 'Standard', title: 'Standard Luxury', desc: 'Boutique local hotels and authentic luxury desert tents. Included in package price.', price: '+$0' },
                      { id: 'Premium', title: 'Premium Stay (4★ Upgrade)', desc: 'Upgraded 4-star city hotels and spacious private glamping chalets with premium views.', price: '+$100 per person/day' },
                      { id: 'Luxury', title: 'Exclusive 5★ Palace Upgrade', desc: 'Premium 5-star beachfront resorts, private beach villas, and luxury VIP suite access.', price: '+$250 per person/day' }
                    ].map(acc => (
                      <div
                        key={acc.id}
                        onClick={() => setAccommodationType(acc.id)}
                        style={{
                          padding: '1.5rem', borderRadius: 'var(--radius-xl)',
                          border: accommodationType === acc.id ? '2px solid var(--color-accent-50)' : '1px solid var(--color-gray-200)',
                          boxShadow: accommodationType === acc.id ? '0 0 0 2px var(--color-accent-500)' : 'none',
                          backgroundColor: accommodationType === acc.id ? 'var(--color-accent-50)' : '#fff',
                          cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <div style={{ paddingRight: '1rem' }}>
                          <h4 style={{ fontWeight: 700, color: 'var(--color-gray-900)', margin: '0 0 0.25rem 0' }}>{acc.title}</h4>
                          <p style={{ fontSize: '13px', color: 'var(--color-gray-500)', margin: 0 }}>{acc.desc}</p>
                        </div>
                        <div style={{ fontWeight: 700, color: 'var(--color-primary-800)', whiteSpace: 'nowrap' }}>
                          {acc.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Travellers */}
              {step === 3 && (
                <div className="animate-fade-in">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                    How Many Travellers?
                  </h3>
                  <p style={{ color: 'var(--color-gray-500)', marginBottom: '2rem' }}>
                    Input the total amount of guests. We accommodate private groups from 1 to 10 guests online.
                  </p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <button
                      type="button"
                      disabled={travellers <= 1}
                      onClick={() => setTravellers(prev => Math.max(1, prev - 1))}
                      style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid var(--color-gray-300)', backgroundColor: '#fff', fontSize: '24px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      -
                    </button>
                    <span style={{ fontSize: '32px', fontWeight: 800, width: '40px', textAlign: 'center', color: '#000' }}>
                      {travellers}
                    </span>
                    <button
                      type="button"
                      disabled={travellers >= 10}
                      onClick={() => setTravellers(prev => Math.min(10, prev + 1))}
                      style={{ width: '56px', height: '56px', borderRadius: '50%', border: '1px solid var(--color-gray-300)', backgroundColor: '#fff', fontSize: '24px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Personal Info */}
              {step === 4 && (
                <div className="animate-fade-in">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1rem' }}>
                    Lead Traveller Information
                  </h3>
                  <p style={{ color: 'var(--color-gray-500)', marginBottom: '1.5rem' }}>
                    {user ? 'We will link this booking to your profile.' : 'Don\'t have an account? Input your email and we\'ll automatically generate a profile for you.'}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text" name="name" required
                        value={personalInfo.name} onChange={handlePersonalChange}
                        disabled={!!user}
                        className="form-input" placeholder="John Doe"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email" name="email" required
                        value={personalInfo.email} onChange={handlePersonalChange}
                        disabled={!!user}
                        className="form-input" placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel" name="phone"
                      value={personalInfo.phone} onChange={handlePersonalChange}
                      className="form-input" placeholder="+974 XXXX XXXX"
                    />
                  </div>

                  {/* Password fields — only for guest (non-logged-in) users */}
                  {!user && (
                    <>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                          <label className="form-label">Create Password *</label>
                          <input
                            type="password" name="password" required
                            value={personalInfo.password} onChange={handlePersonalChange}
                            className="form-input" placeholder="Min 8 characters"
                            minLength={8}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Confirm Password *</label>
                          <input
                            type="password" name="confirmPassword" required
                            value={personalInfo.confirmPassword} onChange={handlePersonalChange}
                            className="form-input" placeholder="Re-enter password"
                          />
                        </div>
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--color-gray-500)', margin: '0.25rem 0 0' }}>
                        This password will let you log in to track your bookings.
                      </p>
                    </>
                  )}

                  <div className="form-group">
                    <label className="form-label">Special Requests or Needs</label>
                    <textarea
                      name="specialRequests" rows={4}
                      value={personalInfo.specialRequests} onChange={handlePersonalChange}
                      className="form-textarea" placeholder="Dietary restrictions, children requirements, flight details..."
                    />
                  </div>
                </div>
              )}

              {/* Step 5: Summary & Confirm */}
              {step === 5 && (
                <div className="animate-fade-in">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                    Confirm Booking Request
                  </h3>
                  
                  <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '1.5rem', borderRadius: 'var(--radius-xl)', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--color-gray-200)' }}>
                      <span style={{ color: 'var(--color-gray-500)' }}>Lead Guest:</span>
                      <span style={{ fontWeight: 700, color: '#000' }}>{personalInfo.name}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--color-gray-200)' }}>
                      <span style={{ color: 'var(--color-gray-500)' }}>Email:</span>
                      <span style={{ color: '#000' }}>{personalInfo.email}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--color-gray-200)' }}>
                      <span style={{ color: 'var(--color-gray-500)' }}>Start Date:</span>
                      <span style={{ fontWeight: 700, color: '#000' }}>{bookingDate}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--color-gray-200)' }}>
                      <span style={{ color: 'var(--color-gray-500)' }}>Accommodation Tier:</span>
                      <span style={{ fontWeight: 700, color: '#000' }}>{accommodationType}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.75rem' }}>
                      <span style={{ color: 'var(--color-gray-500)' }}>Travellers Count:</span>
                      <span style={{ fontWeight: 700, color: '#000' }}>{travellers} Person(s)</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', color: 'var(--color-gray-500)', fontSize: '13px' }}>
                    <ShieldCheck size={18} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                    <p style={{ margin: 0 }}>
                      By submitting this request, your booking is put on hold. Real-time availability checks are carried out by our curators within 24 hours. No online payment is requested today.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-gray-100)' }}>
                {step > 1 ? (
                  <button type="button" className="btn btn-outline" onClick={prevStep}>
                    <ArrowLeft size={18} /> Back
                  </button>
                ) : <div />}

                {step < 5 ? (
                  <button type="button" className="btn btn-accent" onClick={nextStep}>
                    Next <ArrowRight size={18} />
                  </button>
                ) : (
                  <button type="button" className="btn btn-accent btn-lg" disabled={submitting} onClick={handleSubmitBooking}>
                    {submitting ? 'Submitting...' : 'Confirm Request'}
                  </button>
                )}
              </div>

            </div>

            {/* Invoice / summary — right column, sticky on desktop */}
            <div
              className="booking-checkout-summary"
              style={{
                backgroundColor: 'var(--color-primary-900)',
                color: '#fff',
                padding: '2rem',
                borderRadius: 'var(--radius-3xl)',
                boxShadow: 'var(--shadow-md)',
                alignSelf: 'start',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: 0, color: '#fff' }}>
                  Booking Summary
                </h3>
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-accent-400)' }}>
                  Live estimate
                </span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>Tour Package</div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>{pkg.name}</div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>Duration</div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>{pkg.duration} {pkg.duration_type === 'hours' ? 'Hours' : 'Days'}</div>
                </div>
                {bookingDate && (
                  <div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>Start Date</div>
                    <div style={{ fontWeight: 700, color: '#fff' }}>
                      {new Date(bookingDate + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                )}
                <div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>Accommodation</div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>
                    {accommodationType === 'Standard' ? 'Standard Luxury' : accommodationType === 'Premium' ? 'Premium Stay (4★)' : 'Exclusive 5★ Palace'}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>Travellers</div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>{travellers} {travellers === 1 ? 'Person' : 'People'}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>Base package</span>
                  <span>${basePrice.toLocaleString()} / traveller</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>Accommodation upgrade</span>
                  <span>{upgradeCost > 0 ? `+$${upgradeCost.toLocaleString()}` : '$0'} / traveller</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>Price per traveller</span>
                  <span style={{ fontWeight: 600 }}>${pricePerPerson.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)' }}>Travellers</span>
                  <span>× {travellers}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '14px', fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>Estimated Total</span>
                <span style={{ fontSize: '28px', fontWeight: 800, color: 'var(--color-accent-400)' }}>
                  ${totalPrice.toLocaleString()}
                </span>
              </div>

              <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.6, color: 'rgba(255,255,255,0.55)' }}>
                No payment required today. Your request is reviewed by our curators within 24 hours.
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
