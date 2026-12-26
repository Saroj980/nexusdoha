"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Bell, User, Plus, FilePlus2, ChevronDown } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/useAuthStore';
import api from '@/lib/axios';

export function Navbar({ setSidebarOpen }: { setSidebarOpen: (val: boolean) => void }) {
    const [profileOpen, setProfileOpen] = useState(false);
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const { logout, user } = useAuthStore();

    const handleLogout = async () => {
        try {
            await api.post('/logout');
        } catch {
            // Ignore errors — token may have expired
        }
        logout();
        router.push('/');
    };

    const paths = pathname.split('/').filter(Boolean);

    return (
        <header className="admin-navbar sticky top-0 z-30 flex h-16 shrink-0 items-center gap-x-4 px-4 sm:gap-x-6 sm:px-6 lg:px-8">
            <button
                type="button"
                className="admin-icon-btn lg:hidden -m-1"
                onClick={() => setSidebarOpen(true)}
            >
                <span className="sr-only">Open sidebar</span>
                <Menu aria-hidden="true" />
            </button>

            <div className="h-6 w-px bg-[var(--color-gray-300)] lg:hidden" aria-hidden="true" />

            <div className="flex flex-1 items-center justify-between gap-x-4">
                <nav className="hidden sm:flex" aria-label="Breadcrumb">
                    <ol role="list" className="admin-breadcrumb flex items-center">
                        {paths.map((p, index) => {
                            const isLast = index === paths.length - 1;
                            return (
                                <li key={`${p}-${index}`} className="flex items-center">
                                    {index > 0 && (
                                        <span className="admin-breadcrumb-sep select-none">/</span>
                                    )}
                                    <span className={`capitalize ${isLast ? 'admin-breadcrumb-current' : ''}`}>
                                        {p.replace(/-/g, ' ')}
                                    </span>
                                </li>
                            );
                        })}
                    </ol>
                </nav>

                <div className="flex items-center gap-x-2.5 sm:gap-x-3 ml-auto">
                    <Link
                        href="/admin/proposals/create"
                        className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary-700)] hover:bg-[var(--color-primary-100)] transition-colors"
                    >
                        <FilePlus2 className="h-3.5 w-3.5" />
                        New Proposal
                    </Link>

                    <Link
                        href="/admin/tour-packages/create"
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-primary-600)] px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[var(--color-primary-700)] transition-colors"
                    >
                        <Plus className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
                        Add Package
                    </Link>

                    <div className="relative">
                        <button
                            type="button"
                            className="admin-icon-btn relative"
                            onClick={() => {
                                setNotificationsOpen(!notificationsOpen);
                                setProfileOpen(false);
                            }}
                        >
                            <span className="sr-only">View notifications</span>
                            <Bell aria-hidden="true" />
                            <div className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--color-accent-500)] ring-2 ring-white" />
                        </button>

                        {notificationsOpen && (
                            <div className="absolute right-0 z-40 mt-2.5 w-80 origin-top-right rounded-xl bg-white py-2 shadow-lg ring-1 ring-[var(--color-gray-300)]">
                                <div className="px-4 py-2.5 text-sm border-b border-[var(--color-gray-200)] bg-[var(--color-primary-50)] flex items-center justify-between">
                                    <h3 className="font-semibold text-[var(--color-primary-800)]">Quick Shortcuts</h3>
                                    <span className="text-[11px] font-medium text-[var(--color-primary-600)]">Live</span>
                                </div>
                                <div className="divide-y divide-[var(--color-gray-100)]">
                                    <Link
                                        href="/admin/bookings"
                                        onClick={() => setNotificationsOpen(false)}
                                        className="block px-4 py-3 hover:bg-[var(--color-primary-50)] transition-colors"
                                    >
                                        <p className="text-sm font-medium text-[var(--color-gray-900)]">Review Bookings</p>
                                        <p className="text-xs text-[var(--color-gray-600)] mt-0.5">Manage pending &amp; confirmed trips</p>
                                    </Link>
                                    <Link
                                        href="/admin/proposals"
                                        onClick={() => setNotificationsOpen(false)}
                                        className="block px-4 py-3 hover:bg-[var(--color-primary-50)] transition-colors"
                                    >
                                        <p className="text-sm font-medium text-[var(--color-gray-900)]">Custom Tour Proposals</p>
                                        <p className="text-xs text-[var(--color-gray-600)] mt-0.5">Track client views &amp; approvals</p>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="hidden lg:block h-6 w-px bg-[var(--color-gray-300)]" aria-hidden="true" />

                    <div className="relative">
                        <button
                            type="button"
                            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-[var(--color-primary-50)] transition-colors"
                            onClick={() => {
                                setProfileOpen(!profileOpen);
                                setNotificationsOpen(false);
                            }}
                        >
                            <span className="sr-only">Open user menu</span>
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-primary-800)] flex items-center justify-center text-white shadow-xs ring-2 ring-[var(--color-accent-400)]/40">
                                <User className="h-4 w-4" />
                            </div>
                            {user?.name && (
                                <div className="hidden md:flex flex-col items-start text-left">
                                    <span className="text-xs font-semibold text-[var(--color-gray-900)] max-w-[120px] truncate">
                                        {user.name}
                                    </span>
                                    <span className="text-[10px] font-medium text-[var(--color-accent-600)]">
                                        Administrator
                                    </span>
                                </div>
                            )}
                            <ChevronDown className="hidden md:block h-3.5 w-3.5 text-[var(--color-gray-500)]" />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 z-40 mt-2.5 w-48 origin-top-right rounded-xl bg-white py-1 shadow-lg ring-1 ring-[var(--color-gray-300)]">
                                <button
                                    onClick={() => {
                                        setProfileOpen(false);
                                        router.push('/profile');
                                    }}
                                    className="block w-full px-4 py-2.5 text-sm text-left text-[var(--color-gray-700)] hover:bg-[var(--color-primary-50)] hover:text-[var(--color-primary-800)]"
                                >
                                    Your profile
                                </button>
                                <div className="admin-divider mx-3" />
                                <button
                                    onClick={handleLogout}
                                    className="block w-full px-4 py-2.5 text-sm text-left text-[var(--color-gray-700)] hover:bg-[var(--color-primary-50)] hover:text-[var(--color-primary-800)]"
                                >
                                    Sign out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
