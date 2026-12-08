"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    Settings,
    Menu,
    X,
    Map,
    Calendar,
    FileText
} from 'lucide-react';

const MENU_ITEMS = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Tour Packages', href: '/admin/tour-packages', icon: Map },
    { name: 'Customize Bookings', href: '/admin/proposals', icon: FileText },
    { name: 'Bookings', href: '/admin/bookings', icon: Calendar },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export function Sidebar({ open, setOpen }: { open: boolean, setOpen: (val: boolean) => void }) {
    const pathname = usePathname();

    return (
        <>
            {open && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside
                className={`admin-sidebar fixed inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 lg:static lg:translate-x-0 h-screen ${open ? 'translate-x-0' : '-translate-x-full'
                    } flex flex-col`}
            >
                <div className="admin-sidebar-logo flex h-[4.5rem] shrink-0 items-center justify-between px-5">
                    <Link href="/admin/dashboard" className="flex items-center">
                        <Image
                            src="/nexus-doha-logo.png"
                            alt="Nexus Doha"
                            width={160}
                            height={48}
                            className="h-11 w-auto object-contain"
                            priority
                        />
                    </Link>
                    <button
                        className="admin-icon-btn lg:hidden"
                        onClick={() => setOpen(false)}
                        aria-label="Close sidebar"
                    >
                        <X />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-5">
                    <p className="px-5 mb-2 text-[0.65rem] font-semibold uppercase tracking-widest text-[var(--color-primary-600)] opacity-70">
                        Main Menu
                    </p>
                    <nav className="space-y-1 px-3">
                        {MENU_ITEMS.map((item) => {
                            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`admin-nav-item ${isActive ? 'admin-nav-item--active' : 'admin-nav-item--inactive'}`}
                                >
                                    <Icon
                                        className={`admin-nav-icon ${isActive ? 'admin-nav-icon--active' : 'admin-nav-icon--inactive'}`}
                                    />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="shrink-0 border-t border-[var(--color-gray-300)] px-5 py-4">
                    <p className="text-xs text-[var(--color-gray-600)]">
                        Nexus Doha Admin Portal
                    </p>
                </div>
            </aside>
        </>
    );
}
