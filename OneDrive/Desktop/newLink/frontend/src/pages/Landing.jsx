/**
 * ============================================================================
 * Landing Page — Homepage with Hero Section and Features
 * ============================================================================
 * The first page visitors see. Designed to:
 *   1. Immediately communicate the platform's value proposition
 *   2. Showcase key features with animated cards
 *   3. Drive visitors to register
 *
 * DESIGN:
 *   - Full-screen hero with animated gradient orb background
 *   - Badge showing platform status ("Open Source")
 *   - Feature grid with glassmorphism cards and hover effects
 * ============================================================================
 */

import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <main>
            {/* ================================================================ */}
            {/* HERO SECTION                                                     */}
            {/* ================================================================ */}
            <section className="hero">
                {/* Status badge */}
                <div className="hero__badge animate-in">
                    ✨ Open Source & Privacy First
                </div>

                {/* Main headline with gradient accent */}
                <h1 className="hero__title animate-in animate-in-delay-1">
                    Find Your Perfect{' '}
                    <span className="hero__title-accent">CoFounder</span>
                </h1>

                {/* Subtitle explaining the platform */}
                <p className="hero__subtitle animate-in animate-in-delay-2">
                    Connect with entrepreneurs who complement your skills, share your
                    vision, and are ready to build something extraordinary together.
                </p>

                {/* Call-to-action buttons */}
                <div className="hero__actions animate-in animate-in-delay-3">
                    <Link to="/register" className="btn btn--primary btn--large">
                        Start Building →
                    </Link>
                    <Link to="/discover" className="btn btn--secondary btn--large">
                        Discover Founders
                    </Link>
                </div>
            </section>

            {/* ================================================================ */}
            {/* FEATURES SECTION                                                 */}
            {/* ================================================================ */}
            <section className="features">
                <h2 className="features__title">
                    Built for <span className="hero__title-accent">Founders</span>
                </h2>
                <p className="features__subtitle">
                    Every feature is designed to help entrepreneurs find the right
                    cofounder and start building faster.
                </p>

                <div className="features__grid">
                    {/* Feature 1: Smart Matching */}
                    <div className="card feature-card animate-in animate-in-delay-1">
                        <div className="feature-card__icon">🎯</div>
                        <h3 className="feature-card__title">Smart Matching</h3>
                        <p className="feature-card__description">
                            Our search engine matches you with cofounders based on
                            complementary skills, shared industries, and venture stage.
                            Find someone who fills your gaps.
                        </p>
                    </div>

                    {/* Feature 2: Verified Profiles */}
                    <div className="card feature-card animate-in animate-in-delay-2">
                        <div className="feature-card__icon">🛡️</div>
                        <h3 className="feature-card__title">Trust & Verification</h3>
                        <p className="feature-card__description">
                            Pluggable KYC verification ensures you're connecting with
                            real people. Build trust before you build a company.
                        </p>
                    </div>

                    {/* Feature 3: Real-time Messaging */}
                    <div className="card feature-card animate-in animate-in-delay-3">
                        <div className="feature-card__icon">💬</div>
                        <h3 className="feature-card__title">Real-time Chat</h3>
                        <p className="feature-card__description">
                            Instant messaging with online presence detection. Start
                            conversations, share ideas, and collaborate in real-time.
                        </p>
                    </div>

                    {/* Feature 4: Open Source */}
                    <div className="card feature-card animate-in animate-in-delay-4">
                        <div className="feature-card__icon">🔓</div>
                        <h3 className="feature-card__title">100% Open Source</h3>
                        <p className="feature-card__description">
                            Built with modular, provider-agnostic architecture. Swap
                            databases, search engines, and storage providers without
                            changing a single line of application code.
                        </p>
                    </div>

                    {/* Feature 5: Privacy First */}
                    <div className="card feature-card animate-in animate-in-delay-1">
                        <div className="feature-card__icon">🔐</div>
                        <h3 className="feature-card__title">Privacy by Design</h3>
                        <p className="feature-card__description">
                            Data minimisation, consent logs, and end-to-end encryption.
                            Your personal information stays under your control.
                        </p>
                    </div>

                    {/* Feature 6: Run Anywhere */}
                    <div className="card feature-card animate-in animate-in-delay-2">
                        <div className="feature-card__icon">🌍</div>
                        <h3 className="feature-card__title">Run Anywhere</h3>
                        <p className="feature-card__description">
                            Docker Compose for local dev, Kubernetes for production.
                            Full local-dev parity so your entire team can work offline.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
