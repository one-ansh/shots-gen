/**
 * ============================================================================
 * main.jsx — React Application Entry Point
 * ============================================================================
 * This is where React mounts into the DOM. It wraps the entire application
 * in React.StrictMode (helps catch bugs) and BrowserRouter (enables routing).
 * ============================================================================
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './contexts/AuthContext';
import './index.css';

/**
 * Mount the React app.
 *
 * COMPONENT HIERARCHY:
 *   React.StrictMode → highlights potential issues in development
 *   BrowserRouter    → enables URL-based routing (React Router)
 *   AuthProvider     → provides authentication state to all components
 *   App              → the main application with routes and layout
 */
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </React.StrictMode>
);
