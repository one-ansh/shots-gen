/**
 * ============================================================================
 * api.js — Axios API Client
 * ============================================================================
 * Centralized API client for making HTTP requests to the backend.
 * Features:
 *   - Base URL configuration
 *   - Automatic JWT token injection via request interceptor
 *   - Automatic token refresh on 401 errors via response interceptor
 *   - Consistent error handling
 *
 * USAGE:
 *   import api from '../services/api';
 *   const response = await api.get('/profiles');
 *   const data = response.data;
 * ============================================================================
 */

import axios from 'axios';

/**
 * Create an Axios instance with default configuration.
 * baseURL '/api' works with Vite's proxy in development,
 * and can be overridden via environment variable for production.
 */
const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

/**
 * REQUEST INTERCEPTOR
 * Automatically adds the JWT access token to every request.
 *
 * HOW IT WORKS:
 *   1. Before each request, check localStorage for a saved access token
 *   2. If found, add it as a Bearer token in the Authorization header
 *   3. The backend's JwtAuthGuard will validate this token
 */
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * RESPONSE INTERCEPTOR
 * Handles automatic token refresh when the access token expires.
 *
 * HOW IT WORKS:
 *   1. If a request returns 401 (Unauthorized), it means the token expired
 *   2. Try to refresh using the stored refresh token
 *   3. If refresh succeeds, retry the original request with the new token
 *   4. If refresh fails, clear stored tokens (user must log in again)
 */
api.interceptors.response.use(
    // Success handler — pass through unchanged
    (response) => response,

    // Error handler — attempt token refresh on 401
    async (error) => {
        const originalRequest = error.config;

        // Only attempt refresh once (prevent infinite loops)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refreshToken');
                if (refreshToken) {
                    // Request a new access token using the refresh token
                    const response = await axios.post('/api/auth/refresh', {
                        refreshToken,
                    });

                    // Store the new tokens
                    const { accessToken, refreshToken: newRefreshToken } = response.data;
                    localStorage.setItem('accessToken', accessToken);
                    localStorage.setItem('refreshToken', newRefreshToken);

                    // Retry the original request with the new access token
                    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                    return api(originalRequest);
                }
            } catch (refreshError) {
                // Refresh failed — clear tokens and redirect to login
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                window.location.href = '/login';
            }
        }

        return Promise.reject(error);
    }
);

export default api;
