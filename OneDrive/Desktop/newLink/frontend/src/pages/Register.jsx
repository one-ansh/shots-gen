/**
 * ============================================================================
 * Register Page — New Account Creation
 * ============================================================================
 * Registration form with:
 *   - Name, email, and password fields
 *   - Client-side validation (required fields, min password length)
 *   - Calls AuthContext register function
 *   - Navigates to profile edit on success
 * ============================================================================
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    // --- Form state ---
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * Handle form submission.
     * Validates passwords match, then calls register.
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Client-side validation: passwords must match
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Client-side validation: minimum password length
        if (password.length < 8) {
            setError('Password must be at least 8 characters');
            return;
        }

        setIsSubmitting(true);

        try {
            await register(name, email, password);
            navigate('/profile/edit'); // Redirect to profile setup
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="auth-page">
            <form onSubmit={handleSubmit} className="card auth-form">
                <h1 className="auth-form__title">Join the Community</h1>
                <p className="auth-form__subtitle">
                    Create your account and find your perfect cofounder
                </p>

                {error && <div className="auth-form__error">{error}</div>}

                <div className="auth-form__fields">
                    {/* Name field */}
                    <div className="input-group">
                        <label htmlFor="register-name" className="input-group__label">
                            Full Name
                        </label>
                        <input
                            id="register-name"
                            type="text"
                            className="input"
                            placeholder="Jane Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            autoComplete="name"
                        />
                    </div>

                    {/* Email field */}
                    <div className="input-group">
                        <label htmlFor="register-email" className="input-group__label">
                            Email Address
                        </label>
                        <input
                            id="register-email"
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
                        <label htmlFor="register-password" className="input-group__label">
                            Password (min 8 characters)
                        </label>
                        <input
                            id="register-password"
                            type="password"
                            className="input"
                            placeholder="Create a strong password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                            autoComplete="new-password"
                        />
                    </div>

                    {/* Confirm password */}
                    <div className="input-group">
                        <label htmlFor="register-confirm" className="input-group__label">
                            Confirm Password
                        </label>
                        <input
                            id="register-confirm"
                            type="password"
                            className="input"
                            placeholder="Re-enter your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            autoComplete="new-password"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn--primary btn--large"
                    style={{ width: '100%' }}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Creating Account...' : 'Create Account'}
                </button>

                <p className="auth-form__footer">
                    Already have an account?{' '}
                    <Link to="/login">Log in</Link>
                </p>
            </form>
        </div>
    );
}
