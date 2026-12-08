"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/lib/store/useAuthStore';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
    const { isAuthenticated, user, token } = useAuthStore();
    const router = useRouter();
    const pathname = usePathname();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            if (!isAuthenticated || !token) {
                // Not authenticated, redirect to normal login if trying to access customer routes
                // specific redirects can be made based on route
                let loginPath = '/login';
                if (pathname.startsWith('/admin')) {
                    loginPath = '/admin/login';
                }
                router.push(`${loginPath}?redirect=${encodeURIComponent(pathname)}`);
                return;
            }

            if (user) {
                // Check admin requirement
                if (requireAdmin) {
                    const isAdmin = user.roles?.some(role => role.name === 'admin' || role.name === 'super-admin');
                    if (!isAdmin) {
                        router.push('/login'); // Return customer to standard login or home
                        return;
                    }
                }
            }

            setIsChecking(false);
        };

        checkAuth();
    }, [isAuthenticated, token, user, requireAdmin, router, pathname]);

    if (isChecking) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="animate-spin h-8 w-8 border-4 border-[var(--color-primary-600)] border-t-transparent rounded-full"></div>
            </div>
        );
    }

    return <>{children}</>;
}
