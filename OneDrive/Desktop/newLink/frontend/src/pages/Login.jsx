/**
 * ============================================================================
 * Login Page — Email & Password Authentication
 * ============================================================================
 * Simple login form that:
 *   1. Collects email and password
 *   2. Calls the AuthContext login function
 *   3. Navigates to /discover on success
 *   4. Shows error message on failure
 *
 * FORM HANDLING:
 *   Uses React state for controlled inputs. The form submission is
 *   handled by calling auth.login() from the AuthContext.
 * ============================================================================
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    // --- Form state ---
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * Handle form submission.
     * Prevents default form behavior, calls login, and navigates on success.
     */
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent page reload
        setError(''); // Clear previous errors
        setIsSubmitting(true);

        try {
            await login(email, password);
            navigate('/discover'); // Redirect to discovery page
        } catch (err) {
            // Show error message from API or a generic message
            setError(
                err.response?.data?.message || 'Login failed. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-page">
            <form onSubmit={handleSubmit} className="card auth-form">
                <h1 className="auth-form__title">Welcome Back</h1>
                <p className="auth-form__subtitle">
                    Log in to continue your founder journey
                </p>

                {/* Error message */}
                {error && <div className="auth-form__error">{error}</div>}

                <div className="auth-form__fields">
                    {/* Email field */}
                    <div className="input-group">
                        <label htmlFor="login-email" className="input-group__label">
                            Email Address
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            className="input"
                            placeholder="founder@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                        />
                    </div>

                    {/* Password field */}
                    <div className="input-group">
                        <label htmlFor="login-password" className="input-group__label">
                            Password
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            className="input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                        />
                    </div>
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="btn btn--primary btn--large"
                    style={{ width: '100%' }}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Logging in...' : 'Log In'}
                </button>

                {/* Link to register */}
                <p className="auth-form__footer">
                    Don't have an account?{' '}
                    <Link to="/register">Create one</Link>
                </p>
            </form>
        </div>
    );
}
