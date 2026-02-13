/**
 * ============================================================================
 * Vite Configuration
 * ============================================================================
 * Vite is the build tool for the frontend. It provides:
 *   - Instant hot module replacement (HMR) during development
 *   - Optimized production builds with tree-shaking
 *   - Built-in support for JSX and modern JavaScript
 *
 * The proxy configuration routes /api requests to the NestJS backend,
 * avoiding CORS issues during development.
 * ============================================================================
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],

    server: {
        port: 5173, // Frontend dev server port

        /**
         * Proxy API requests to the NestJS backend.
         * When the frontend makes a request to /api/*, Vite forwards it
         * to http://localhost:3000/api/* — no CORS issues!
         */
        proxy: {
            '/api': {
                target: 'http://localhost:3000',
                changeOrigin: true,
            },
            /**
             * Proxy WebSocket connections for Socket.IO messaging.
             */
            '/socket.io': {
                target: 'http://localhost:3000',
                ws: true, // Enable WebSocket proxying
            },
        },
    },
});
