"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Settings,
    X,
    Map,
    Calendar,
    FileText,
    Globe,
    MapPin,
    Layers,
    Compass,
    ImageIcon,
    ExternalLink,
} from 'lucide-react';

const MENU_GROUPS = [
    {
        label: 'Overview',
        items: [
            { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        ],
    },
    {
        label: 'Travel Operations',
        items: [
            { name: 'Bookings', href: '/admin/bookings', icon: Calendar },
            { name: 'Custom Proposals', href: '/admin/proposals', icon: FileText },
            { name: 'Tour Packages', href: '/admin/tour-packages', icon: Map },
        ],
    },
    {
        label: 'Master Data',
        items: [
            { name: 'Categories', href: '/admin/master-data/categories', icon: Layers },
            { name: 'Countries', href: '/admin/master-data/countries', icon: Globe },
            { name: 'Regions', href: '/admin/master-data/regions', icon: Compass },
            { name: 'Cities', href: '/admin/master-data/cities', icon: MapPin },
            { name: 'Media Library', href: '/admin/master-data/media', icon: ImageIcon },
        ],
    },
    {
        label: 'System',
        items: [
            { name: 'Settings', href: '/admin/settings', icon: Settings },
        ],
    },
];

export function Sidebar({ open, setOpen }: { open: boolean; setOpen: (val: boolean) => void }) {
    const pathname = usePathname();

    return (
        <>
            {open && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 backdrop-blur-xs lg:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside
                data-lenis-prevent
                className={`admin-sidebar fixed inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 lg:static lg:translate-x-0 h-screen overscroll-contain ${
                    open ? 'translate-x-0' : '-translate-x-full'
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

                <div
                    data-lenis-prevent
                    className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-4 space-y-5"
                >
                    {MENU_GROUPS.map((group) => (
                        <div key={group.label}>
                            <p className="px-5 mb-2 text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-primary-700)]">
                                {group.label}
                            </p>
                            <nav className="space-y-1 px-3">
                                {group.items.map((item) => {
                                    const isActive =
                                        pathname === item.href ||
                                        pathname.startsWith(`${item.href}/`);
                                    const Icon = item.icon;

                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={() => setOpen(false)}
                                            className={`admin-nav-item ${
                                                isActive
                                                    ? 'admin-nav-item--active'
                                                    : 'admin-nav-item--inactive'
                                            }`}
                                        >
                                            <Icon
                                                className={`admin-nav-icon ${
                                                    isActive
                                                        ? 'admin-nav-icon--active'
                                                        : 'admin-nav-icon--inactive'
                                                }`}
                                            />
                                            {item.name}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>
                    ))}
                </div>

                <div className="shrink-0 border-t border-[var(--color-gray-300)] p-4">
                    <div className="rounded-xl bg-gradient-to-br from-[var(--color-primary-600)] to-[var(--color-primary-800)] p-3.5 text-white shadow-sm">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-accent-300)]">
                                Live Portal
                            </span>
                            <span className="h-2 w-2 rounded-full bg-[var(--color-accent-400)] ring-2 ring-white/25" />
                        </div>
                        <p className="mt-1 text-xs text-white/85">
                            Nexus Doha Travel Suite
                        </p>
                        <Link
                            href="/"
                            target="_blank"
                            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-300)] hover:text-white transition-colors"
                        >
                            View Public Site
                            <ExternalLink className="h-3 w-3" />
                        </Link>
                    </div>
                </div>
            </aside>
        </>
    );
}
