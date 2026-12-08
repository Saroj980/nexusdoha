"use client";

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/useAuthStore';
import api from '@/lib/axios';

export default function AdminLogin() {
    const router = useRouter();
    const { setAuth } = useAuthStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/admin/login', { email, password });
            if (response.data?.success) {
                const { user, access_token } = response.data.data;
                setAuth(user, access_token);
                router.push('/admin/dashboard');
            }
        } catch (err: unknown) {
            const e = err as { response?: { data?: { message?: string } } };
            setError(e.response?.data?.message || 'Admin login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 admin-shell">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <Image
                        src="/nexus-doha-logo.png"
                        alt="Nexus Doha"
                        width={200}
                        height={60}
                        className="h-14 w-auto object-contain"
                        priority
                    />
                </div>
                <h2 className="text-center text-2xl font-bold text-[var(--color-primary-800)]">
                    Administrator Login
                </h2>
                <p className="mt-2 text-center text-sm text-[var(--color-gray-600)]">
                    Secure restricted access
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="admin-section">
                    <div className="admin-section-body sm:px-8 py-8">
                        <form className="space-y-6" onSubmit={handleLogin}>
                            {error && (
                                <div className="rounded-lg border-l-4 border-[var(--color-error)] bg-red-50 p-4">
                                    <p className="text-sm text-[var(--color-error)]">{error}</p>
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium text-[var(--color-gray-700)]">Email address</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="admin-input mt-1 block w-full px-3 py-2.5 border border-[var(--color-gray-300)] rounded-xl text-[var(--color-gray-900)] shadow-sm sm:text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--color-gray-700)]">Password</label>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="admin-input mt-1 block w-full px-3 py-2.5 border border-[var(--color-gray-300)] rounded-xl text-[var(--color-gray-900)] shadow-sm sm:text-sm"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="admin-btn-primary w-full disabled:opacity-50 disabled:transform-none"
                            >
                                {loading ? 'Authenticating...' : 'Sign in as Admin'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
