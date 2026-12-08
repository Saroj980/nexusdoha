"use client";

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuthStore } from '@/lib/store/useAuthStore';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { User, Calendar, Hotel, Users, MapPin, X, Info, FileText, CheckCircle, AlertCircle } from 'lucide-react';

interface Booking {
  id: number;
  tour_package_id: number;
  booking_date: string;
  accommodation_type: string;
  number_of_travellers: number;
  total_price: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  special_requests: string | null;
  created_at: string;
  tour_package?: {
    name: string;
    duration: number;
  };
}

export default function ProfilePage() {
  const { user, updateUser, logout } = useAuthStore();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Profile Form State
  const [name, setName] = useState(user?.name || '');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Sync state after Zustand store hydration
  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user?.name]);

  // Dashboard Tabs State
  const [activeTab, setActiveTab] = useState<'profile' | 'bookings'>('profile');
  
  // Bookings List State
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [bookingsError, setBookingsError] = useState('');

  // Booking Detail Modal State
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('booking_success') === 'true') {
        setActiveTab('bookings');
        setSuccess('Your booking request was submitted successfully! Our curators have been notified.');
      }
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'bookings') {
      fetchBookings();
    }
  }, [activeTab]);

  const fetchBookings = async () => {
    setLoadingBookings(true);
    setBookingsError('');
    try {
      const res = await api.get('/bookings');
      if (res.data?.success) {
        setBookings(res.data.data);
      }
    } catch (err: any) {
      setBookingsError(err.response?.data?.message || 'Failed to retrieve bookings.');
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await api.put('/profile', { name });
      if (response.data?.success) {
        updateUser(response.data.data);
        setSuccess('Profile updated successfully.');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id: number) => {
    if (!window.confirm('Are you sure you want to cancel this booking request? This action cannot be undone.')) {
      return;
    }

    setCancellingId(id);
    try {
      const res = await api.post(`/bookings/${id}/cancel`);
      if (res.data?.success) {
        // Update local bookings array
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
        // Update selected modal booking if open
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking(prev => prev ? { ...prev, status: 'cancelled' } : null);
        }
        alert('Booking request cancelled successfully.');
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to cancel booking.');
    } finally {
      setCancellingId(null);
    }
  };



  const getStatusBadgeClass = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'completed':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 flex flex-col">


        {/* Dashboard Content Workspace */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 flex-grow w-full">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            
            {/* Left Column Tabs Side Menu */}
            <div className="mb-6 lg:mb-0 lg:col-span-1">
              <nav className="flex flex-row lg:flex-col gap-2 bg-white p-3 rounded-2xl border border-gray-200 shadow-sm overflow-x-auto">
                <button
                  onClick={() => { setActiveTab('profile'); setSuccess(''); }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition flex items-center gap-3 whitespace-nowrap ${
                    activeTab === 'profile'
                      ? 'bg-black text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                  }`}
                >
                  <User size={18} />
                  My Profile
                </button>
                <button
                  onClick={() => { setActiveTab('bookings'); setSuccess(''); }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition flex items-center gap-3 whitespace-nowrap ${
                    activeTab === 'bookings'
                      ? 'bg-black text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                  }`}
                >
                  <Calendar size={18} />
                  My Bookings
                </button>
              </nav>
            </div>

            {/* Right Column Tab Content Areas */}
            <div className="lg:col-span-3">
              {success && (
                <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-xl flex gap-3 items-start shadow-sm">
                  <CheckCircle className="text-green-500 shrink-0 mt-0.5" size={18} />
                  <p className="text-sm text-green-800 font-medium">{success}</p>
                </div>
              )}

              {/* Tab 1: Profile Information */}
              {activeTab === 'profile' && (
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8">
                  <div className="md:grid md:grid-cols-3 md:gap-8">
                    <div className="md:col-span-1 mb-5 md:mb-0">
                      <h3 className="text-lg font-bold text-gray-900">Profile Info</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Update your registered personal information.
                      </p>
                    </div>
                    
                    <div className="md:col-span-2">
                      <form onSubmit={handleUpdateProfile} className="space-y-6">
                        {error && (
                          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl flex gap-3 shadow-sm">
                            <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                            <p className="text-sm text-red-700">{error}</p>
                          </div>
                        )}

                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Email address (Read Only)
                          </label>
                          <input
                            type="email"
                            disabled
                            value={user?.email || ''}
                            className="w-full rounded-xl sm:text-sm border-gray-300 bg-gray-50 text-gray-500 px-4 py-3 cursor-not-allowed border outline-none"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">
                            Full Name
                          </label>
                          <input
                            type="text"
                            value={name}
                            required
                            onChange={(e) => setName(e.target.value)}
                            className="w-full rounded-xl sm:text-sm border-gray-300 px-4 py-3 border text-black focus:ring-1 focus:ring-black focus:border-black outline-none transition"
                          />
                        </div>

                        <div className="text-right pt-3 border-t border-gray-100">
                          <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-sm font-semibold rounded-xl text-white bg-black hover:bg-gray-800 focus:outline-none disabled:opacity-50 transition"
                          >
                            {loading ? 'Saving...' : 'Save Profile'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: My Bookings */}
              {activeTab === 'bookings' && (
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8">
                  <div className="mb-6 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Booking History</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        View and manage your tour requests.
                      </p>
                    </div>
                    <button
                      onClick={fetchBookings}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
                    >
                      Refresh list
                    </button>
                  </div>

                  {loadingBookings ? (
                    <div className="py-12 text-center text-gray-500 font-medium animate-pulse">
                      Retrieving booking data...
                    </div>
                  ) : bookingsError ? (
                    <div className="py-10 text-center bg-red-50 text-red-600 rounded-2xl border border-red-200">
                      {bookingsError}
                    </div>
                  ) : bookings.length > 0 ? (
                    <div className="overflow-x-auto -mx-6 sm:mx-0">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Ref ID</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tour Package</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Travel Date</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Total Price</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-150">
                          {bookings.map((booking) => (
                            <tr key={booking.id} className="hover:bg-gray-50/50 transition">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                #{booking.id}
                              </td>
                              <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                {booking.tour_package?.name || 'Custom Package'}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                {booking.booking_date.substring(0, 10)}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                ${parseFloat(booking.total_price).toLocaleString()}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadgeClass(booking.status)}`}>
                                  {booking.status.toUpperCase()}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                <button
                                  onClick={() => setSelectedBooking(booking)}
                                  className="text-xs font-semibold text-black hover:bg-gray-100 border border-gray-300 px-3 py-1.5 rounded-lg transition"
                                >
                                  Details
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="py-16 text-center border-2 border-dashed border-gray-200 rounded-3xl p-8">
                      <FileText size={48} className="mx-auto text-gray-300 mb-4" />
                      <h4 className="text-gray-900 font-bold mb-1">No Bookings Found</h4>
                      <p className="text-gray-500 text-sm mb-6">You haven&apos;t requested any tour packages yet.</p>
                      <button
                        onClick={() => router.push('/packages')}
                        className="btn btn-accent btn-sm inline-flex items-center"
                      >
                        Explore Tour Packages
                      </button>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </main>
      </div>

      {/* Booking Details Dialog Modal overlay */}
      {selectedBooking && mounted && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Booking Request Details</h3>
                <p className="text-xs text-gray-500 mt-0.5">Reference ID: #{selectedBooking.id}</p>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-gray-400 hover:text-black rounded-lg p-1.5 hover:bg-gray-50 transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-black">
              
              {/* Status Header Alert */}
              <div className={`p-4 rounded-2xl border flex gap-3 items-center ${getStatusBadgeClass(selectedBooking.status)}`}>
                <Info size={18} className="shrink-0" />
                <div className="text-xs font-semibold">
                  This booking status is currently <span className="underline font-bold uppercase">{selectedBooking.status}</span>.
                </div>
              </div>

              {/* Package & Trip Details */}
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[11px] text-gray-500 uppercase font-bold">Package Name</div>
                  <div className="text-sm font-bold text-gray-900 mt-0.5">{selectedBooking.tour_package?.name || 'Custom Package'}</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 uppercase font-bold">Duration</div>
                  <div className="text-sm font-bold text-gray-900 mt-0.5">{selectedBooking.tour_package?.duration || 0} Days</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 uppercase font-bold">Tour Start Date</div>
                  <div className="text-sm font-bold text-gray-900 mt-0.5">{selectedBooking.booking_date.substring(0, 10)}</div>
                </div>
                <div>
                  <div className="text-[11px] text-gray-500 uppercase font-bold">Total Booking Price</div>
                  <div className="text-sm font-extrabold text-amber-600 mt-0.5">${parseFloat(selectedBooking.total_price).toLocaleString()}</div>
                </div>
              </div>

              {/* Accommodation & Guests */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex gap-3 items-start">
                  <div className="p-2.5 bg-gray-100 rounded-xl text-gray-600"><Hotel size={18} /></div>
                  <div>
                    <div className="text-xs text-gray-500 font-bold">Accommodation Tier</div>
                    <div className="text-sm font-semibold mt-0.5">{selectedBooking.accommodation_type}</div>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="p-2.5 bg-gray-100 rounded-xl text-gray-600"><Users size={18} /></div>
                  <div>
                    <div className="text-xs text-gray-500 font-bold">Travellers Count</div>
                    <div className="text-sm font-semibold mt-0.5">{selectedBooking.number_of_travellers} Person(s)</div>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Contact Info</h4>
                <div className="border border-gray-100 rounded-2xl p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Name:</span>
                    <span className="font-semibold">{selectedBooking.customer_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Email:</span>
                    <span className="font-semibold">{selectedBooking.customer_email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Phone:</span>
                    <span className="font-semibold">{selectedBooking.customer_phone || 'Not Provided'}</span>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              {selectedBooking.special_requests && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Special Requests</h4>
                  <div className="border border-gray-100 rounded-2xl p-4 bg-amber-50/20 text-sm text-gray-700 italic">
                    {selectedBooking.special_requests}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer actions */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between">
              {selectedBooking.status === 'pending' ? (
                <button
                  onClick={() => handleCancelBooking(selectedBooking.id)}
                  disabled={cancellingId !== null}
                  className="px-4 py-2 border border-red-300 text-red-600 hover:bg-red-50 text-sm font-semibold rounded-xl transition disabled:opacity-50"
                >
                  {cancellingId === selectedBooking.id ? 'Cancelling...' : 'Cancel Request'}
                </button>
              ) : (
                <div />
              )}
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-2 bg-black hover:bg-gray-800 text-white text-sm font-semibold rounded-xl transition"
              >
                Close
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}
    </ProtectedRoute>
  );
}
