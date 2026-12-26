"use client";

import React, { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import api from '@/lib/axios';
import { Hotel, Users, Info, X, Trash2, Check, Ban, Search, RefreshCw } from 'lucide-react';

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
    duration_type?: string;
  };
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search & Filter State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Detail Modal State
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);

  useEffect(() => {
    fetchBookings();
  }, [statusFilter]);

  useEffect(() => {
    if (selectedBooking) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedBooking]);

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const params: any = {};
      if (statusFilter !== 'all') {
        params.status = statusFilter;
      }
      if (search.trim()) {
        params.search = search;
      }
      const res = await api.get('/admin/bookings', { params });
      if (res.data?.success) {
        setBookings(res.data.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to retrieve bookings.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchBookings();
  };

  const handleUpdateStatus = async (id: number, status: 'confirmed' | 'cancelled') => {
    const actionText = status === 'confirmed' ? 'approve' : 'cancel';
    if (!window.confirm(`Are you sure you want to ${actionText} this booking request? This will automatically send a notification email to the client.`)) {
      return;
    }

    setActionLoadingId(id);
    try {
      const res = await api.patch(`/admin/bookings/${id}/status`, { status });
      if (res.data?.success) {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking(prev => prev ? { ...prev, status } : null);
        }
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update status.');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteBooking = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this booking request? This will soft-delete the record.')) {
      return;
    }

    setActionLoadingId(id);
    try {
      const res = await api.delete(`/admin/bookings/${id}`);
      if (res.data?.success) {
        setBookings(prev => prev.filter(b => b.id !== id));
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking(null);
        }
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete booking request.');
    } finally {
      setActionLoadingId(null);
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
    <ProtectedRoute requireAdmin={true}>
      <div className="space-y-6 text-black">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manage Booking Requests</h1>
            <p className="text-sm text-slate-700 mt-1">
              Review, confirm, cancel, and manage client booking requests.
            </p>
          </div>
          <button
            onClick={fetchBookings}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white border border-slate-400 rounded-lg px-3.5 py-2 hover:bg-gray-50 transition shadow-sm"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md flex gap-2">
            <div className="relative flex-grow">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder="Search name, email, package..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-400 rounded-xl focus:ring-1 focus:ring-[#0B3D91] focus:border-[#0B3D91] outline-none transition text-slate-900 placeholder:text-slate-400"
              />
            </div>
            <button type="submit" className="px-4 py-2 bg-[#0B3D91] hover:bg-[#093275] text-white text-sm font-semibold rounded-xl hover:shadow-[0_2px_10px_rgba(11,61,145,0.2)] transition">
              Search
            </button>
          </form>

          <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0">
            {[
              { id: 'all', label: 'All Statuses' },
              { id: 'pending', label: 'Pending' },
              { id: 'confirmed', label: 'Confirmed' },
              { id: 'cancelled', label: 'Cancelled' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-full border transition whitespace-nowrap ${
                  statusFilter === tab.id
                    ? 'bg-[#0B3D91] text-white border-[#0B3D91]'
                    : 'bg-white text-slate-800 border-slate-400 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bookings List Board */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-20 text-center text-gray-500 font-medium animate-pulse">
              Retrieving booking requests...
            </div>
          ) : error ? (
            <div className="py-12 text-center bg-red-50 text-red-600 border-b border-red-200">
              {error}
            </div>
          ) : bookings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-left">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-3.5 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider">Ref</th>
                    <th className="px-3.5 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider">Customer</th>
                    <th className="px-3.5 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider">Package</th>
                    <th className="px-3.5 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider">Date</th>
                    <th className="px-3 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider">Pax</th>
                    <th className="px-3.5 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider">Total</th>
                    <th className="px-3.5 py-3 text-xs font-bold text-slate-800 uppercase tracking-wider">Status</th>
                    <th className="px-3.5 py-3 text-right text-xs font-bold text-slate-800 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-150">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50/50 transition">
                      <td className="px-3.5 py-3 whitespace-nowrap text-xs font-bold text-gray-900">
                        #{booking.id}
                      </td>
                      <td className="px-3.5 py-3 max-w-[165px] truncate">
                        <div className="text-xs font-bold text-gray-900 truncate">{booking.customer_name}</div>
                        <div className="text-[11px] text-slate-700 truncate">{booking.customer_email}</div>
                      </td>
                      <td className="px-3.5 py-3 text-xs font-semibold text-gray-900 max-w-[160px] truncate">
                        {booking.tour_package?.name || 'Custom Package'}
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap text-xs text-slate-900">
                        {booking.booking_date.substring(0, 10)}
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap text-xs font-semibold text-gray-900">
                        {booking.number_of_travellers}
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap text-xs font-bold text-gray-900">
                        ${parseFloat(booking.total_price).toLocaleString()}
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadgeClass(booking.status)}`}>
                          {booking.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap text-right text-xs space-x-1">
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          className="text-xs font-bold bg-white border border-slate-400 text-slate-900 px-2.5 py-1.5 rounded-lg hover:bg-gray-100 transition shadow-sm"
                        >
                          View
                        </button>
                        
                        {booking.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleUpdateStatus(booking.id, 'confirmed')}
                              disabled={actionLoadingId !== null}
                              className="text-xs font-bold bg-green-50 border border-green-300 text-green-700 px-2.5 py-1.5 rounded-lg hover:bg-green-100 transition disabled:opacity-50"
                              title="Confirm Booking"
                            >
                              <Check size={14} className="inline mr-1" /> Approve
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                              disabled={actionLoadingId !== null}
                              className="text-xs font-bold bg-red-50 border border-red-300 text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-100 transition disabled:opacity-50"
                              title="Cancel Booking"
                            >
                              <Ban size={14} className="inline mr-1" /> Cancel
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => handleDeleteBooking(booking.id)}
                          disabled={actionLoadingId !== null}
                          className="text-xs font-bold bg-white border border-slate-400 text-red-500 hover:text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition disabled:opacity-50 shadow-sm"
                          title="Delete Booking"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center text-gray-500 font-medium">
              No booking requests found matching criteria.
            </div>
          )}
        </div>
      </div>

      {/* Admin Booking Detail Modal */}
      {selectedBooking && (
        <div
          data-lenis-prevent
          onClick={() => setSelectedBooking(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overscroll-contain"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-2xl rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]"
          >
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 shrink-0">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Booking Request Details</h3>
                <p className="text-xs text-slate-700 mt-0.5">Reference ID: #{selectedBooking.id}</p>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-slate-800 hover:text-black rounded-lg p-1.5 hover:bg-gray-50 transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div
              data-lenis-prevent
              className="p-6 overflow-y-auto overscroll-contain flex-1 min-h-0 space-y-6"
            >
              
              {/* Status Banner */}
              <div className={`p-4 rounded-2xl border flex gap-3 items-center ${getStatusBadgeClass(selectedBooking.status)}`}>
                <Info size={18} className="shrink-0" />
                <div className="text-xs font-semibold">
                  This booking status is currently <span className="underline font-bold uppercase">{selectedBooking.status}</span>.
                </div>
              </div>

              {/* Package & Trip Details */}
               <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[11px] text-slate-700 uppercase font-bold">Package Name</div>
                  <div className="text-sm font-bold text-gray-900 mt-0.5">{selectedBooking.tour_package?.name || 'Custom Package'}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-700 uppercase font-bold">Duration</div>
                  <div className="text-sm font-bold text-gray-900 mt-0.5">
                    {selectedBooking.tour_package?.duration || 0}{' '}
                    {selectedBooking.tour_package?.duration_type === 'hours' ? 'Hours' : 'Days'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-700 uppercase font-bold">Tour Start Date</div>
                  <div className="text-sm font-bold text-gray-900 mt-0.5">{selectedBooking.booking_date.substring(0, 10)}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-700 uppercase font-bold">Total Booking Price</div>
                  <div className="text-sm font-extrabold text-amber-600 mt-0.5">${parseFloat(selectedBooking.total_price).toLocaleString()}</div>
                </div>
              </div>

              {/* Accommodation & Guests */}
               <div className="grid grid-cols-2 gap-4">
                <div className="flex gap-3 items-start">
                  <div className="p-2.5 bg-gray-100 rounded-xl text-slate-800"><Hotel size={18} /></div>
                  <div>
                    <div className="text-xs text-slate-700 font-bold">Accommodation Tier</div>
                    <div className="text-sm font-semibold mt-0.5">{selectedBooking.accommodation_type}</div>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <div className="p-2.5 bg-gray-100 rounded-xl text-slate-800"><Users size={18} /></div>
                  <div>
                    <div className="text-xs text-slate-700 font-bold">Travellers Count</div>
                    <div className="text-sm font-semibold mt-0.5">{selectedBooking.number_of_travellers} Person(s)</div>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
               <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase text-slate-900 tracking-wider">Customer Contact Info</h4>
                <div className="border border-gray-100 rounded-2xl p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Name:</span>
                    <span className="font-semibold">{selectedBooking.customer_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Email:</span>
                    <span className="font-semibold">{selectedBooking.customer_email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Phone:</span>
                    <span className="font-semibold">{selectedBooking.customer_phone || 'Not Provided'}</span>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
               {selectedBooking.special_requests && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase text-slate-900 tracking-wider">Special Requests</h4>
                  <div className="border border-gray-100 rounded-2xl p-4 bg-amber-50/20 text-sm text-slate-800 italic">
                    {selectedBooking.special_requests}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer actions */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
              <div>
                {selectedBooking.status === 'pending' && (
                  <div className="space-x-1">
                    <button
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'confirmed')}
                      className="px-3.5 py-2 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-xl transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(selectedBooking.id, 'cancelled')}
                      className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl transition"
                    >
                      Cancel Request
                    </button>
                  </div>
                )}
              </div>
              
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-2 bg-[#0B3D91] hover:bg-[#093275] text-white text-sm font-semibold rounded-xl hover:shadow-[0_2px_10px_rgba(11,61,145,0.2)] transition"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </ProtectedRoute>
  );
}
