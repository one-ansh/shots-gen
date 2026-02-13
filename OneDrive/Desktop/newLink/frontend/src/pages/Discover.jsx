/**
 * ============================================================================
 * Discover Page — Founder Discovery & Search
 * ============================================================================
 * The primary discovery interface where users search for potential cofounders.
 * Features:
 *   - Free-text search bar
 *   - Filter chips (skills, industries, venture stage)
 *   - Profile cards showing matched founders
 *   - Pagination
 *
 * DATA FLOW:
 *   1. User types a search query or selects filters
 *   2. API call to GET /api/profiles/search with query params
 *   3. Backend searches the search engine (OpenSearch) index
 *   4. Results displayed as profile cards with relevance highlights
 * ============================================================================
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

/**
 * ProfileCard — Displays a single founder's profile in search results.
 *
 * @param {object} props
 * @param {object} props.profile - Profile data from the API
 */
function ProfileCard({ profile }) {
    // Get initials for the avatar placeholder
    const initials = (profile.name || 'U')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <div className="card profile-card">
            {/* Avatar — shows initials if no image */}
            <div className="profile-card__avatar">{initials}</div>

            <div className="profile-card__info">
                {/* Name and headline */}
                <h3 className="profile-card__name">{profile.name}</h3>
                {profile.headline && (
                    <p className="profile-card__headline">{profile.headline}</p>
                )}

                {/* Tags — skills, industries, and venture stage */}
                <div className="profile-card__tags">
                    {/* Skills */}
                    {profile.skills?.slice(0, 3).map((skill) => (
                        <span key={skill} className="tag">
                            {skill}
                        </span>
                    ))}

                    {/* Industries */}
                    {profile.industries?.slice(0, 2).map((industry) => (
                        <span key={industry} className="tag tag--industry">
                            {industry}
                        </span>
                    ))}

                    {/* Venture stage */}
                    {profile.stage && (
                        <span className="tag tag--stage">{profile.stage}</span>
                    )}
                </div>

                {/* Location */}
                {profile.location && (
                    <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#9494a8' }}>
                        📍 {profile.location}
                    </p>
                )}
            </div>
        </div>
    );
}

export default function Discover() {
    // --- State ---
    const [query, setQuery] = useState('');         // Search query text
    const [profiles, setProfiles] = useState([]);   // Search results
    const [isLoading, setIsLoading] = useState(false);
    const [total, setTotal] = useState(0);          // Total results count
    const [stage, setStage] = useState('');         // Stage filter
    const [page, setPage] = useState(1);            // Current page

    /**
     * Fetch profiles when the component mounts.
     * Shows a default list of recent profiles.
     */
    useEffect(() => {
        fetchProfiles();
    }, [page, stage]); // Re-fetch when page or stage filter changes

    /**
     * Fetch profiles from the API.
     * Constructs query params from the current search state.
     */
    const fetchProfiles = async () => {
        setIsLoading(true);
        try {
            const params = {
                page,
                limit: 10,
            };

            // Only add query if user typed something
            if (query.trim()) params.query = query;
            if (stage) params.stage = stage;

            const response = await api.get('/profiles/search', { params });
            const data = response.data.data;

            // Map search hits to profile objects
            if (data?.hits) {
                setProfiles(data.hits.map((hit) => ({ id: hit.id, ...hit.source })));
                setTotal(data.total);
            } else {
                setProfiles([]);
                setTotal(0);
            }
        } catch (err) {
            console.error('Search failed:', err);
            // Fallback: try direct profile listing if search engine is down
            try {
                const response = await api.get('/profiles', { params: { page, limit: 10 } });
                setProfiles(response.data.data || []);
            } catch {
                setProfiles([]);
            }
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Handle search form submission.
     */
    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1); // Reset to first page on new search
        fetchProfiles();
    };

    return (
        <div className="discovery">
            {/* Page header */}
            <div className="discovery__header">
                <h1 className="discovery__title">
                    Discover <span className="hero__title-accent">Founders</span>
                </h1>
                <p className="discovery__subtitle">
                    Search by skills, industries, location, or venture stage to find
                    your ideal cofounder.
                </p>
            </div>

            {/* Search bar */}
            <form className="search-bar" onSubmit={handleSearch}>
                <input
                    type="text"
                    className="input"
                    placeholder="Search by skills, industries, name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button type="submit" className="btn btn--primary">
                    🔍 Search
                </button>
            </form>

            {/* Filter chips */}
            <div className="discovery__filters">
                {['', 'idea', 'mvp', 'early-traction', 'growth', 'scaling'].map(
                    (s) => (
                        <button
                            key={s}
                            className={`btn ${stage === s ? 'btn--primary' : 'btn--secondary'}`}
                            onClick={() => { setStage(s); setPage(1); }}
                            style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}
                        >
                            {s || 'All Stages'}
                        </button>
                    )
                )}
            </div>

            {/* Results count */}
            <p style={{ color: '#9494a8', marginBottom: '1rem', fontSize: '0.9rem' }}>
                {isLoading ? 'Searching...' : `${total} founders found`}
            </p>

            {/* Results grid */}
            <div className="discovery__results">
                {isLoading ? (
                    <p style={{ textAlign: 'center', padding: '2rem', color: '#9494a8' }}>
                        Loading profiles...
                    </p>
                ) : profiles.length > 0 ? (
                    profiles.map((profile) => (
                        <ProfileCard key={profile.id} profile={profile} />
                    ))
                ) : (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</p>
                        <p style={{ color: '#9494a8' }}>
                            No founders matched your search. Try different keywords or
                            filters.
                        </p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {total > 10 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                    <button
                        className="btn btn--secondary"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => p - 1)}
                    >
                        ← Previous
                    </button>
                    <span style={{ alignSelf: 'center', color: '#9494a8' }}>
                        Page {page} of {Math.ceil(total / 10)}
                    </span>
                    <button
                        className="btn btn--secondary"
                        disabled={page >= Math.ceil(total / 10)}
                        onClick={() => setPage((p) => p + 1)}
                    >
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
}
