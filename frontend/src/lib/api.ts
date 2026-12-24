import Cookies from "js-cookie";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

interface FetchOptions extends RequestInit {
    params?: Record<string, string>;
}

export async function apiFetch<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const { params, ...init } = options;

    let url = `${BASE_URL}${endpoint}`;
    if (params) {
        const searchParams = new URLSearchParams(params);
        url += `?${searchParams.toString()}`;
    }

    const token = Cookies.get("token");
    const headers: Record<string, string> = {
        "Accept": "application/json",
    };

    // If body is FormData, let the browser set the Content-Type with the correct boundary
    if (!(init.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        ...init,
        signal: init.signal ?? (typeof AbortSignal !== "undefined" && "timeout" in AbortSignal ? AbortSignal.timeout(10000) : undefined),
        headers: {
            ...headers,
            ...init.headers,
        },
    });

    if (response.status === 401) {
        Cookies.remove("token", { path: "/" });
        if (typeof window !== "undefined") {
            const isAdmin = window.location.pathname.startsWith("/admin");
            const loginPath = isAdmin ? "/admin/login" : "/login";
            if (window.location.pathname !== loginPath) {
                window.location.href = loginPath;
            }
        }
        throw new Error("Unauthenticated.");
    }

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: "An unexpected error occurred" }));
        const validationErrors = error.errors
            ? Object.values(error.errors as Record<string, string[]>).flat().join("\n")
            : null;
        const detail = validationErrors || error.message || "API Request failed";
        throw new Error(detail);
    }

    return response.json();
}
