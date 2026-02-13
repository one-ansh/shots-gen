/**
 * ============================================================================
 * AuthContext — Authentication State Management
 * ============================================================================
 * Provides authentication state (user, tokens, login/logout functions) to
 * the entire React application using React Context.
 *
 * HOW REACT CONTEXT WORKS:
 *   1. AuthProvider wraps the app (in main.jsx)
 *   2. Any component can call useAuth() to access auth state
 *   3. When auth state changes, all consumers re-render
 *
 * STATE:
 *   - user: the current user's info (from JWT), or null if not logged in
 *   - isAuthenticated: boolean shortcut
 *   - isLoading: true while checking stored tokens on initial load
 *
 * ACTIONS:
 *   - login(email, password)  → logs in and stores tokens
 *   - register(name, email, password) → creates account and stores tokens
 *   - logout() → clears tokens and navigates to home
 * ============================================================================
 */

import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

/**
 * Create the context with undefined as default.
 * The actual value is provided by AuthProvider below.
 */
const AuthContext = createContext(undefined);

/**
 * AuthProvider — Wraps the app and provides auth state to all children.
 *
 * @param {object} props - React props
 * @param {React.ReactNode} props.children - Child components
 */
export function AuthProvider({ children }) {
    // --- State ---

    /** Current user info (decoded from JWT), null if not logged in */
    const [user, setUser] = useState(null);

    /** Loading state — true while checking stored tokens at startup */
    const [isLoading, setIsLoading] = useState(true);

    /**
     * CHECK STORED TOKENS ON MOUNT
     * When the page loads/refreshes, check if there's a stored access token
     * and validate it by calling the /auth/me endpoint.
     */
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('accessToken');
            if (token) {
                try {
                    // Validate the stored token by fetching user info
                    const response = await api.get('/auth/me');
                    setUser(response.data.user);
                } catch {
                    // Token is invalid or expired — clear it
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                    setUser(null);
                }
            }
            setIsLoading(false);
        };

        checkAuth();
    }, []);

    /**
     * LOGIN — Authenticate with email and password.
     *
     * @param {string} email - User's email
     * @param {string} password - User's password
     * @throws {Error} If login fails (invalid credentials)
     */
    const login = async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        const { accessToken, refreshToken } = response.data;

        // Store tokens in localStorage
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);

        // Fetch and set user info
        const meResponse = await api.get('/auth/me');
        setUser(meResponse.data.user);
    };

    /**
     * REGISTER — Create a new account.
     *
     * @param {string} name - Display name
     * @param {string} email - Email address
     * @param {string} password - Password (min 8 characters)
     * @throws {Error} If registration fails (e.g., email already taken)
     */
    const register = async (name, email, password) => {
        const response = await api.post('/auth/register', {
            name,
            email,
            password,
        });
        const { accessToken, refreshToken } = response.data;

        // Store tokens
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);

        // Fetch and set user info
        const meResponse = await api.get('/auth/me');
        setUser(meResponse.data.user);
    };

    /**
     * LOGOUT — Clear tokens and reset user state.
     */
    const logout = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
                // Tell the backend to revoke the refresh token
                await api.post('/auth/logout', { refreshToken });
            }
        } catch {
            // Ignore errors — we're logging out anyway
        }

        // Clear stored tokens
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        setUser(null);
    };

    // --- Context Value ---
    // This object is available to all components via useAuth()
    const value = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

/**
 * useAuth Hook — Access authentication state from any component.
 *
 * USAGE:
 *   const { user, isAuthenticated, login, logout } = useAuth();
 *
 * @returns {object} Auth context value
 * @throws {Error} If used outside of AuthProvider
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
