import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Cookies from 'js-cookie';

interface User {
    id: number;
    name: string;
    email: string;
    roles?: Array<{ name: string }>;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    setAuth: (user: User, token: string) => void;
    logout: () => void;
    updateUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: Cookies.get('token') || null,
            isAuthenticated: !!Cookies.get('token'),
            setAuth: (user, token) => {
                Cookies.set('token', token, { expires: 1, path: '/' });
                set({ user, token, isAuthenticated: true });
            },
            logout: () => {
                Cookies.remove('token', { path: '/' });
                set({ user: null, token: null, isAuthenticated: false });
            },
            updateUser: (user) => set({ user }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({ user: state.user }), // Only persist user info, token is in cookies
        }
    )
);
