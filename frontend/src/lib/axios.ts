import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        const token = Cookies.get('token');
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Handle 401 Unauthorized (Token expiration logic)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                // Assuming backend has a refresh token endpoint logic
                const token = Cookies.get('token');

                if (!token) {
                    throw new Error('No token found');
                }

                // Make refresh call directly using axios to avoid loops
                const res = await axios.post(`${api.defaults.baseURL}/refresh`, {}, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (res.data?.data?.access_token) {
                    const newToken = res.data.data.access_token;
                    Cookies.set('token', newToken, { expires: 1 });

                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    return api(originalRequest);
                }
            } catch (refreshError) {
                // If refresh fails, clear token and logout
                Cookies.remove('token', { path: '/' });
                if (typeof window !== 'undefined') {
                    const isAdmin = window.location.pathname.startsWith('/admin');
                    const loginPath = isAdmin ? '/admin/login' : '/login';
                    if (window.location.pathname !== loginPath) {
                        // Slight delay to prevent immediate redirect loop if already on login
                        setTimeout(() => {
                            window.location.href = loginPath;
                        }, 500);
                    }
                }
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
