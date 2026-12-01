/**
 * Cliente HTTP Orientado a Objetos para Orion Link Frontend
 * Soporta autenticación dual: Cookie HttpOnly (`credentials: 'include'`) + Authorization Bearer
 * e incluye invalidación estricta de sesión local para evitar sesiones fantasma al pulsar "Atrás".
 */
export class ApiClient {
    static STORAGE_URL_KEY = 'orion_link_api_base_url';
    static STORAGE_TOKEN_KEY = 'orion_link_access_token';
    static STORAGE_USER_KEY = 'orion_link_current_user';
    static STORAGE_ACTIVE_SESSION_KEY = 'orion_link_session_active';
    static PRODUCTION_BASE_URL = 'https://orion-link-backend-production.up.railway.app/api/v1';
    static LOCAL_BASE_URL = 'http://localhost:5000/api/v1';

    static get DEFAULT_BASE_URL() {
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        if (host === 'localhost' || host === '127.0.0.1' || host === '') {
            return ApiClient.LOCAL_BASE_URL;
        }
        return ApiClient.PRODUCTION_BASE_URL;
    }

    static getBaseUrl() {
        return localStorage.getItem(ApiClient.STORAGE_URL_KEY) || ApiClient.DEFAULT_BASE_URL;
    }

    static setBaseUrl(newUrl) {
        const cleaned = String(newUrl || '').trim().replace(/\/+$/, '');
        if (cleaned) {
            localStorage.setItem(ApiClient.STORAGE_URL_KEY, cleaned);
        }
        return ApiClient.getBaseUrl();
    }

    static getToken() {
        return localStorage.getItem(ApiClient.STORAGE_TOKEN_KEY) || '';
    }

    static hasActiveSessionFlag() {
        return sessionStorage.getItem(ApiClient.STORAGE_ACTIVE_SESSION_KEY) === 'true' && Boolean(ApiClient.getToken());
    }

    static setSession(accessToken, user) {
        if (accessToken) {
            localStorage.setItem(ApiClient.STORAGE_TOKEN_KEY, accessToken);
        }
        if (user) {
            localStorage.setItem(ApiClient.STORAGE_USER_KEY, JSON.stringify(user));
            sessionStorage.setItem(ApiClient.STORAGE_ACTIVE_SESSION_KEY, 'true');
        }
    }

    static clearSession() {
        localStorage.removeItem(ApiClient.STORAGE_TOKEN_KEY);
        localStorage.removeItem(ApiClient.STORAGE_USER_KEY);
        sessionStorage.removeItem(ApiClient.STORAGE_ACTIVE_SESSION_KEY);
    }

    static getStoredUser() {
        if (!ApiClient.hasActiveSessionFlag()) {
            return null;
        }
        try {
            const raw = localStorage.getItem(ApiClient.STORAGE_USER_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }

    static async request(endpoint, { method = 'GET', body = null, headers = {} } = {}) {
        const url = `${ApiClient.getBaseUrl()}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
        const token = ApiClient.getToken();

        const requestHeaders = {
            Accept: 'application/json',
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            Pragma: 'no-cache',
            ...headers
        };

        if (body !== null) {
            requestHeaders['Content-Type'] = 'application/json';
        }

        if (token) {
            requestHeaders.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(url, {
            method,
            headers: requestHeaders,
            credentials: 'include',
            cache: 'no-store',
            body: body !== null ? JSON.stringify(body) : undefined
        });

        const payload = await response.json().catch(() => ({}));

        if (!response.ok) {
            if (response.status === 401) {
                ApiClient.clearSession();
            }
            const errorMessage = payload.message || `Error HTTP ${response.status}`;
            const error = new Error(errorMessage);
            error.status = response.status;
            error.payload = payload;
            error.retryAfter = Number(response.headers.get('Retry-After')) || null;
            error.rateLimitRemaining = response.headers.get('RateLimit-Remaining');
            error.rateLimitLimit = response.headers.get('RateLimit-Limit');
            error.rateLimitReset = Number(response.headers.get('RateLimit-Reset')) || null;
            throw error;
        }

        return payload;
    }

    static get(endpoint) {
        return ApiClient.request(endpoint, { method: 'GET' });
    }

    static post(endpoint, body) {
        return ApiClient.request(endpoint, { method: 'POST', body });
    }

    static put(endpoint, body) {
        return ApiClient.request(endpoint, { method: 'PUT', body });
    }

    static delete(endpoint) {
        return ApiClient.request(endpoint, { method: 'DELETE' });
    }
}
