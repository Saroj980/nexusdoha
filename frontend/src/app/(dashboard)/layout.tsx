"use client";

import React, { useState } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { Navbar } from '@/components/dashboard/Navbar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="admin-shell flex min-h-screen transition-colors">
            <div className="lg:sticky lg:top-0 lg:h-screen flex-shrink-0 z-20">
                <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
            </div>

            <div className="flex flex-1 flex-col min-w-0">
                <Navbar setSidebarOpen={setSidebarOpen} />

                <main className="flex-1 pt-8 pb-10">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
