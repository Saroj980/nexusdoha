"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/axios';
import { StatusBadge } from '@/components/ui/StatusBadge';
import {
    Calendar,
    DollarSign,
    Map,
    FileText,
    TrendingUp,
    Users,
    ArrowUpRight,
    RefreshCw,
    Plus,
    Eye,
    Clock,
    CheckCircle2,
    Compass,
} from 'lucide-react';

interface BookingItem {
    id: number;
    booking_date: string;
    number_of_travellers: number;
    total_price: string | number;
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
    customer_name: string;
    customer_email: string;
    created_at: string;
    tour_package?: {
        id?: number;
        name: string;
        duration?: number;
        duration_type?: string;
    };
}

interface PackageItem {
    id: number;
    name: string;
    status?: boolean | string;
    visibility?: string;
    is_featured?: boolean;
    price?: string | number;
    duration?: number;
    duration_type?: string;
}

interface ProposalItem {
    id: number;
    customer_name?: string;
    customer_email?: string;
    status?: string;
    views_count?: number;
    created_at?: string;
    tour_package?: {
        name?: string;
    };
}

const BOOKING_STATUS_MAP: Record<string, { badge: 'success' | 'warning' | 'error' | 'info'; label: string }> = {
    confirmed: { badge: 'success', label: 'Confirmed' },
    completed: { badge: 'info', label: 'Completed' },
    pending: { badge: 'warning', label: 'Pending' },
    cancelled: { badge: 'error', label: 'Cancelled' },
};

const PROPOSAL_STATUS_MAP: Record<string, { badge: 'success' | 'warning' | 'error' | 'info'; label: string }> = {
    approved: { badge: 'success', label: 'Approved' },
    sent: { badge: 'info', label: 'Sent' },
    changes_requested: { badge: 'warning', label: 'Changes Requested' },
    draft: { badge: 'warning', label: 'Draft' },
    rejected: { badge: 'error', label: 'Rejected' },
};

export default function AdminDashboardPage() {
    const [bookings, setBookings] = useState<BookingItem[]>([]);
    const [packages, setPackages] = useState<PackageItem[]>([]);
    const [packagesTotal, setPackagesTotal] = useState(0);
    const [proposals, setProposals] = useState<ProposalItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchDashboardData = async (isRefresh = false) => {
        if (isRefresh) setRefreshing(true);
        else setLoading(true);

        try {
            const [bookingsRes, packagesRes, proposalsRes] = await Promise.allSettled([
                api.get('/admin/bookings'),
                api.get('/admin/tour-packages', { params: { per_page: 50 } }),
                api.get('/admin/proposals', { params: { all: true } }),
            ]);

            if (bookingsRes.status === 'fulfilled' && bookingsRes.value.data?.success) {
                setBookings(bookingsRes.value.data.data || []);
            }

            if (packagesRes.status === 'fulfilled') {
                const payload = packagesRes.value.data?.data;
                const list = Array.isArray(payload) ? payload : payload?.data || [];
                setPackages(list);
                setPackagesTotal(payload?.total ?? list.length);
            }

            if (proposalsRes.status === 'fulfilled') {
                const payload = proposalsRes.value.data?.data;
                const list = Array.isArray(payload) ? payload : payload?.data || [];
                setProposals(list);
            }
        } catch (error) {
            console.error('Failed to load dashboard overview:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const stats = useMemo(() => {
        const confirmed = bookings.filter((b) => b.status === 'confirmed').length;
        const pending = bookings.filter((b) => b.status === 'pending').length;
        const completed = bookings.filter((b) => b.status === 'completed').length;
        const cancelled = bookings.filter((b) => b.status === 'cancelled').length;

        const revenue = bookings
            .filter((b) => b.status === 'confirmed' || b.status === 'completed')
            .reduce((sum, b) => sum + (Number(b.total_price) || 0), 0);

        const publishedPackages = packages.filter((p) => p.visibility === 'public' && Boolean(p.status)).length;
        const approvedProposals = proposals.filter((p) => p.status === 'approved').length;

        return {
            totalBookings: bookings.length,
            confirmed,
            pending,
            completed,
            cancelled,
            revenue,
            publishedPackages,
            approvedProposals,
        };
    }, [bookings, packages, proposals]);

    const monthlySeries = useMemo(() => {
        const now = new Date();
        const months: { key: string; label: string; count: number; revenue: number }[] = [];

        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            const label = d.toLocaleDateString('en-US', { month: 'short' });
            months.push({ key, label, count: 0, revenue: 0 });
        }

        bookings.forEach((b) => {
            const rawDate = b.created_at || b.booking_date;
            if (!rawDate) return;
            const d = new Date(rawDate);
            if (Number.isNaN(d.getTime())) return;
            const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            const bucket = months.find((m) => m.key === key);
            if (bucket) {
                bucket.count += 1;
                if (b.status === 'confirmed' || b.status === 'completed') {
                    bucket.revenue += Number(b.total_price) || 0;
                }
            }
        });

        const maxCount = Math.max(...months.map((m) => m.count), 1);
        return { months, maxCount };
    }, [bookings]);

    const topPackages = useMemo(() => {
        const counts: Record<string, { name: string; count: number; travellers: number }> = {};
        bookings.forEach((b) => {
            const name = b.tour_package?.name || 'Custom / Unassigned';
            const existing = counts[name] || { name, count: 0, travellers: 0 };
            existing.count += 1;
            existing.travellers += Number(b.number_of_travellers) || 0;
            counts[name] = existing;
        });
        return Object.values(counts)
            .sort((a, b) => b.count - a.count)
            .slice(0, 4);
    }, [bookings]);

    const recentBookings = bookings.slice(0, 6);
    const recentProposals = proposals.slice(0, 5);

    const statusBreakdown = [
        { label: 'Confirmed', count: stats.confirmed, barClass: 'bg-[var(--color-success)]' },
        { label: 'Pending Review', count: stats.pending, barClass: 'bg-[var(--color-accent-500)]' },
        { label: 'Completed', count: stats.completed, barClass: 'bg-[var(--color-primary-600)]' },
        { label: 'Cancelled', count: stats.cancelled, barClass: 'bg-[var(--color-error)]' },
    ];

    return (
        <div className="admin-page space-y-6">
            {/* Header */}
            <div className="admin-page-header">
                <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-50)] border border-[var(--color-accent-200)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-accent-700)] mb-2">
                        <Compass className="h-3 w-3 text-[var(--color-accent-500)]" />
                        Travel Control Center
                    </div>
                    <h1 className="admin-page-title font-[var(--font-display)]">
                        Dashboard Overview
                    </h1>
                    <p className="admin-page-subtitle">
                        Monitor bookings, tour packages, and custom client proposals in real time.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => fetchDashboardData(true)}
                        disabled={refreshing}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-gray-300)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--color-gray-700)] hover:bg-[var(--color-primary-50)] hover:text-[var(--color-primary-800)] transition-colors cursor-pointer disabled:opacity-60"
                    >
                        <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                    <Link
                        href="/admin/tour-packages/create"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-primary-600)] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[var(--color-primary-700)] transition-colors"
                    >
                        <Plus className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
                        Create Package
                    </Link>
                </div>
            </div>

            {/* KPI Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-[var(--color-gray-300)] border-t-4 border-t-[var(--color-primary-600)] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-gray-600)]">
                            Total Bookings
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-600)] text-white shadow-xs">
                            <Calendar className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                        <p className="text-3xl font-bold text-[var(--color-primary-900)]">
                            {loading ? '—' : stats.totalBookings}
                        </p>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent-100)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-accent-800)]">
                            <Clock className="h-3 w-3" />
                            {stats.pending} pending
                        </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-[var(--color-gray-600)]">
                        {stats.confirmed} confirmed &bull; {stats.completed} completed
                    </p>
                </div>

                <div className="rounded-xl bg-[var(--color-primary-600)] p-5 text-white shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary-100)]">
                            Booking Revenue
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-500)] text-[var(--color-primary-900)] shadow-xs">
                            <DollarSign className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                        <p className="text-3xl font-bold text-white">
                            {loading ? '—' : `$${stats.revenue.toLocaleString()}`}
                        </p>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--color-accent-300)]">
                            <TrendingUp className="h-3 w-3" />
                            Confirmed
                        </span>
                    </div>
                    <p className="mt-2 text-xs text-[var(--color-primary-100)]">
                        From confirmed &amp; completed tours
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-gray-300)] border-t-4 border-t-[var(--color-accent-500)] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-gray-600)]">
                            Tour Packages
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-600)] text-white shadow-xs">
                            <Map className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                        <p className="text-3xl font-bold text-[var(--color-primary-900)]">
                            {loading ? '—' : packagesTotal}
                        </p>
                        <Link
                            href="/admin/tour-packages"
                            className="inline-flex items-center gap-0.5 text-xs font-bold text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)]"
                        >
                            Manage
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                    <p className="mt-2 text-xs font-medium text-[var(--color-gray-600)]">
                        {stats.publishedPackages} published in catalog
                    </p>
                </div>

                <div className="rounded-xl border border-[var(--color-gray-300)] border-t-4 border-t-[var(--color-primary-600)] bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-gray-600)]">
                            Custom Proposals
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-500)] text-[var(--color-primary-900)] shadow-xs">
                            <FileText className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                        <p className="text-3xl font-bold text-[var(--color-primary-900)]">
                            {loading ? '—' : proposals.length}
                        </p>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-100)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-primary-800)]">
                            <CheckCircle2 className="h-3 w-3" />
                            {stats.approvedProposals} approved
                        </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-[var(--color-gray-600)]">
                        Tailored client itineraries
                    </p>
                </div>
            </div>

            {/* Middle Analytics Row */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* 6-Month Bookings Chart */}
                <div className="lg:col-span-8 rounded-xl border border-[var(--color-gray-300)] bg-white p-6 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                        <div>
                            <h2 className="text-base font-bold text-[var(--color-gray-900)]">
                                Booking Volume (Last 6 Months)
                            </h2>
                            <p className="text-xs text-[var(--color-gray-500)] mt-0.5">
                                Monthly booking requests received across all tour packages
                            </p>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-gray-700)]">
                                <span className="h-2.5 w-2.5 rounded-xs bg-[var(--color-primary-600)]" />
                                Bookings
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-gray-700)]">
                                <span className="h-2.5 w-2.5 rounded-xs bg-[var(--color-accent-500)]" />
                                Peak Month
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-6 gap-3 sm:gap-5 items-end h-52 pt-4 border-b border-[var(--color-gray-200)] pb-3">
                        {monthlySeries.months.map((m) => {
                            const heightPct = Math.max(
                                Math.round((m.count / monthlySeries.maxCount) * 100),
                                m.count > 0 ? 14 : 6
                            );
                            const isPeak = m.count > 0 && m.count === monthlySeries.maxCount;
                            return (
                                <div key={m.key} className="flex flex-col items-center justify-end h-full group">
                                    <span className="text-xs font-bold text-[var(--color-gray-800)] mb-1.5">
                                        {m.count}
                                    </span>
                                    <div className="w-full max-w-[44px] flex-1 flex items-end">
                                        <div
                                            style={{ height: `${heightPct}%` }}
                                            className={`w-full rounded-t-lg transition-all duration-300 ${
                                                isPeak
                                                    ? 'bg-[var(--color-accent-500)] shadow-sm'
                                                    : m.count > 0
                                                    ? 'bg-[var(--color-primary-600)] group-hover:bg-[var(--color-primary-700)]'
                                                    : 'bg-[var(--color-gray-200)]'
                                            }`}
                                            title={`${m.label}: ${m.count} bookings ($${m.revenue.toLocaleString()})`}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div className="grid grid-cols-6 gap-3 sm:gap-5 pt-2.5 text-center">
                        {monthlySeries.months.map((m) => (
                            <span key={m.key} className="text-xs font-semibold text-[var(--color-gray-600)]">
                                {m.label}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Status Breakdown & Popular Packages */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="rounded-xl border border-[var(--color-gray-300)] bg-white p-5 shadow-xs">
                        <h2 className="text-base font-bold text-[var(--color-gray-900)]">
                            Booking Status
                        </h2>
                        <p className="text-xs text-[var(--color-gray-500)] mt-0.5 mb-4">
                            Distribution across all reservations
                        </p>
                        <div className="space-y-3.5">
                            {statusBreakdown.map((item) => {
                                const pct =
                                    stats.totalBookings > 0
                                        ? Math.round((item.count / stats.totalBookings) * 100)
                                        : 0;
                                return (
                                    <div key={item.label}>
                                        <div className="flex items-center justify-between text-xs mb-1">
                                            <span className="font-medium text-[var(--color-gray-700)]">
                                                {item.label}
                                            </span>
                                            <span className="font-semibold text-[var(--color-gray-900)]">
                                                {item.count} ({pct}%)
                                            </span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-[var(--color-gray-200)] overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${item.barClass}`}
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="rounded-xl border border-[var(--color-gray-300)] bg-white p-5 shadow-xs">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-base font-bold text-[var(--color-gray-900)]">
                                Popular Packages
                            </h2>
                            <Link
                                href="/admin/tour-packages"
                                className="text-xs font-semibold text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)]"
                            >
                                All tours
                            </Link>
                        </div>
                        {topPackages.length === 0 ? (
                            <p className="text-xs text-[var(--color-gray-500)] py-4 text-center">
                                No bookings recorded yet.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {topPackages.map((pkg, idx) => (
                                    <div
                                        key={pkg.name}
                                        className="flex items-center justify-between rounded-lg bg-[var(--color-gray-100)] px-3 py-2.5"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--color-primary-600)] text-[11px] font-bold text-white">
                                                {idx + 1}
                                            </span>
                                            <span className="text-xs font-semibold text-[var(--color-gray-800)] truncate">
                                                {pkg.name}
                                            </span>
                                        </div>
                                        <span className="ml-2 shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary-700)]">
                                            <Users className="h-3 w-3 text-[var(--color-accent-600)]" />
                                            {pkg.count}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Operations Tables */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Recent Bookings */}
                <div className="lg:col-span-7 rounded-xl border border-[var(--color-gray-300)] bg-white shadow-xs overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-gray-200)]">
                        <div>
                            <h2 className="text-base font-bold text-[var(--color-gray-900)]">
                                Recent Bookings
                            </h2>
                            <p className="text-xs text-[var(--color-gray-500)]">
                                Latest traveler reservations
                            </p>
                        </div>
                        <Link
                            href="/admin/bookings"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)]"
                        >
                            View All
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[var(--color-gray-100)] text-[11px] font-semibold uppercase tracking-wider text-[var(--color-gray-600)]">
                                <tr>
                                    <th className="px-3.5 py-3">Traveler</th>
                                    <th className="px-3.5 py-3">Tour Package</th>
                                    <th className="px-3.5 py-3">Date</th>
                                    <th className="px-3.5 py-3">Total</th>
                                    <th className="px-3.5 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-gray-200)]">
                                {loading ? (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-8 text-center text-xs text-[var(--color-gray-500)]">
                                            Loading recent bookings...
                                        </td>
                                    </tr>
                                ) : recentBookings.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-8 text-center text-xs text-[var(--color-gray-500)]">
                                            No bookings found yet.
                                        </td>
                                    </tr>
                                ) : (
                                    recentBookings.map((booking) => {
                                        const statusCfg = BOOKING_STATUS_MAP[booking.status] || {
                                            badge: 'info' as const,
                                            label: booking.status,
                                        };
                                        return (
                                            <tr key={booking.id} className="hover:bg-[var(--color-primary-50)]/40 transition-colors">
                                                <td className="px-3.5 py-3 max-w-[160px]">
                                                    <p className="text-xs font-semibold text-[var(--color-gray-900)] truncate">
                                                        {booking.customer_name}
                                                    </p>
                                                    <p className="text-[11px] text-[var(--color-gray-500)] truncate">
                                                        {booking.customer_email}
                                                    </p>
                                                </td>
                                                <td className="px-5 py-3.5 text-xs text-[var(--color-gray-700)] max-w-[180px] truncate">
                                                    {booking.tour_package?.name || 'Custom Tour'}
                                                </td>
                                                <td className="px-5 py-3.5 text-xs text-[var(--color-gray-600)] whitespace-nowrap">
                                                    {booking.booking_date
                                                        ? new Date(booking.booking_date).toLocaleDateString()
                                                        : '—'}
                                                </td>
                                                <td className="px-5 py-3.5 text-xs font-semibold text-[var(--color-gray-900)] whitespace-nowrap">
                                                    ${Number(booking.total_price || 0).toLocaleString()}
                                                </td>
                                                <td className="px-5 py-3.5">
                                                    <StatusBadge status={statusCfg.badge} label={statusCfg.label} />
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Custom Proposals */}
                <div className="lg:col-span-5 rounded-xl border border-[var(--color-gray-300)] bg-white shadow-xs overflow-hidden flex flex-col">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-gray-200)]">
                        <div>
                            <h2 className="text-base font-bold text-[var(--color-gray-900)]">
                                Custom Proposals
                            </h2>
                            <p className="text-xs text-[var(--color-gray-500)]">
                                Client engagement &amp; status
                            </p>
                        </div>
                        <Link
                            href="/admin/proposals"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary-600)] hover:text-[var(--color-primary-800)]"
                        >
                            View All
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>

                    <div className="divide-y divide-[var(--color-gray-200)] flex-1">
                        {loading ? (
                            <p className="px-6 py-8 text-center text-xs text-[var(--color-gray-500)]">
                                Loading proposals...
                            </p>
                        ) : recentProposals.length === 0 ? (
                            <div className="px-6 py-8 text-center">
                                <p className="text-xs text-[var(--color-gray-500)]">
                                    No custom proposals yet.
                                </p>
                                <Link
                                    href="/admin/proposals/create"
                                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-primary-600)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--color-primary-700)]"
                                >
                                    <Plus className="h-3.5 w-3.5" />
                                    New Proposal
                                </Link>
                            </div>
                        ) : (
                            recentProposals.map((proposal) => {
                                const pStatus = PROPOSAL_STATUS_MAP[proposal.status || 'draft'] || {
                                    badge: 'info' as const,
                                    label: proposal.status || 'Draft',
                                };
                                return (
                                    <Link
                                        key={proposal.id}
                                        href={`/admin/proposals/workspace/${proposal.id}`}
                                        className="flex items-center justify-between px-6 py-3.5 hover:bg-[var(--color-primary-50)]/50 transition-colors"
                                    >
                                        <div className="min-w-0 pr-3">
                                            <p className="text-xs font-semibold text-[var(--color-gray-900)] truncate">
                                                {proposal.customer_name || 'Unnamed Client'}
                                            </p>
                                            <p className="text-[11px] text-[var(--color-gray-500)] truncate mt-0.5">
                                                {proposal.tour_package?.name || proposal.customer_email || 'Tailored Itinerary'}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2.5 shrink-0">
                                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-gray-500)]">
                                                <Eye className="h-3 w-3" />
                                                {proposal.views_count ?? 0}
                                            </span>
                                            <StatusBadge status={pStatus.badge} label={pStatus.label} />
                                        </div>
                                    </Link>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
