/**
 * ============================================================================
 * Navbar — Top Navigation Bar Component
 * ============================================================================
 * Fixed navigation bar with:
 *   - Logo (gradient text)
 *   - Navigation links (Discover, Messages)
 *   - Auth buttons (Login/Register or Profile/Logout)
 *
 * The navbar uses glassmorphism (frosted glass effect) with backdrop blur.
 * It automatically shows different links based on auth state.
 * ============================================================================
 */

import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    /**
     * Handle logout — clear tokens and navigate to home page.
     */
    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            {/* Logo — links to home */}
            <Link to="/" className="navbar__logo">
                CoFounder Connect
            </Link>

            {/* Navigation links */}
            <ul className="navbar__links">
                <li>
                    <Link to="/discover" className="navbar__link">
                        Discover
                    </Link>
                </li>

                {isAuthenticated ? (
                    <>
                        {/* Authenticated user links */}
                        <li>
                            <Link to="/messages" className="navbar__link">
                                Messages
                            </Link>
                        </li>
                        <li>
                            <Link to="/profile/edit" className="navbar__link">
                                My Profile
                            </Link>
                        </li>
                        <li>
                            <button
                                onClick={handleLogout}
                                className="btn btn--ghost"
                                style={{ padding: '0.5rem 1rem' }}
                            >
                                Logout
                            </button>
                        </li>
                    </>
                ) : (
                    <>
                        {/* Guest links */}
                        <li>
                            <Link to="/login" className="btn btn--ghost">
                                Log In
                            </Link>
                        </li>
                        <li>
                            <Link to="/register" className="btn btn--primary">
                                Get Started
                            </Link>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
}
