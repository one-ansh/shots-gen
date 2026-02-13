/**
 * ============================================================================
 * App.jsx — Main Application Component with Routing
 * ============================================================================
 * This is the root component that sets up the page routing.
 * React Router maps URL paths to page components:
 *
 *   /              → Landing page (public)
 *   /login         → Login page (public)
 *   /register      → Register page (public)
 *   /discover      → Profile discovery / search (public)
 *   /profile/edit  → Edit your profile (requires auth)
 *   /profile/:id   → View a specific profile (public)
 *   /messages      → Messaging inbox (requires auth)
 *
 * The Navbar is always visible at the top of every page.
 * ============================================================================
 */

import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Discover from './pages/Discover';
import ProfileEdit from './pages/ProfileEdit';
import Messages from './pages/Messages';

export default function App() {
    return (
        <>
            {/* Navbar is visible on all pages */}
            <Navbar />

            {/* Page routing — React Router renders the matching page */}
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/discover" element={<Discover />} />
                <Route path="/profile/edit" element={<ProfileEdit />} />
                <Route path="/messages" element={<Messages />} />
            </Routes>
        </>
    );
}
