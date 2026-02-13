/**
 * ============================================================================
 * ProfileEdit Page — Create & Edit Your Founder Profile
 * ============================================================================
 * This page handles both creating a new profile and editing an existing one.
 *
 * ON MOUNT:
 *   1. Check if the user already has a profile (GET /profiles/me)
 *   2. If yes, populate the form with existing data (edit mode)
 *   3. If no, show empty form (create mode)
 *
 * ON SUBMIT:
 *   - Create mode  → POST /profiles
 *   - Edit mode    → PATCH /profiles/:id
 * ============================================================================
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

export default function ProfileEdit() {
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();

    // --- State ---
    const [profileId, setProfileId] = useState(null); // null = create mode
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState('');

    // --- Form fields ---
    const [name, setName] = useState('');
    const [headline, setHeadline] = useState('');
    const [bio, setBio] = useState('');
    const [skills, setSkills] = useState('');         // Comma-separated string
    const [industries, setIndustries] = useState(''); // Comma-separated string
    const [location, setLocation] = useState('');
    const [lookingFor, setLookingFor] = useState('');
    const [stage, setStage] = useState('idea');
    const [cofoundingPreferences, setCofoundingPreferences] = useState('');
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [linkedinUrl, setLinkedinUrl] = useState('');
    const [isPublic, setIsPublic] = useState(true);

    /**
     * Redirect to login if not authenticated.
     */
    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            navigate('/login');
        }
    }, [authLoading, isAuthenticated, navigate]);

    /**
     * Load existing profile data on mount.
     */
    useEffect(() => {
        const loadProfile = async () => {
            try {
                const response = await api.get('/profiles/me');
                const profile = response.data.data;

                if (profile) {
                    // Edit mode — populate form with existing data
                    setProfileId(profile.id);
                    setName(profile.name || '');
                    setHeadline(profile.headline || '');
                    setBio(profile.bio || '');
                    setSkills(profile.skills?.join(', ') || '');
                    setIndustries(profile.industries?.join(', ') || '');
                    setLocation(profile.location || '');
                    setLookingFor(profile.lookingFor || '');
                    setStage(profile.stage || 'idea');
                    setCofoundingPreferences(profile.cofoundingPreferences || '');
                    setWebsiteUrl(profile.websiteUrl || '');
                    setLinkedinUrl(profile.linkedinUrl || '');
                    setIsPublic(profile.isPublic ?? true);
                }
            } catch {
                // No profile found — create mode (empty form)
            } finally {
                setIsLoading(false);
            }
        };

        if (isAuthenticated) loadProfile();
    }, [isAuthenticated]);

    /**
     * Handle form submission — create or update the profile.
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage('');

        // Build the profile data object
        const profileData = {
            name,
            headline,
            bio,
            skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
            industries: industries.split(',').map((s) => s.trim()).filter(Boolean),
            location,
            lookingFor,
            stage,
            cofoundingPreferences,
            websiteUrl,
            linkedinUrl,
            isPublic,
        };

        try {
            if (profileId) {
                // Update existing profile
                await api.patch(`/profiles/${profileId}`, profileData);
                setMessage('✅ Profile updated successfully!');
            } else {
                // Create new profile
                const response = await api.post('/profiles', profileData);
                setProfileId(response.data.data.id);
                setMessage('✅ Profile created successfully!');
            }
        } catch (err) {
            setMessage(
                `❌ ${err.response?.data?.message || 'Failed to save profile'}`
            );
        } finally {
            setIsSaving(false);
        }
    };

    // Show loading state while checking auth and loading profile
    if (authLoading || isLoading) {
        return (
            <div className="profile-edit" style={{ textAlign: 'center', paddingTop: '200px' }}>
                <p style={{ color: '#9494a8' }}>Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="profile-edit">
            <h1 className="profile-edit__title">
                {profileId ? 'Edit Your Profile' : 'Create Your Profile'}
            </h1>

            {/* Save status message */}
            {message && (
                <div
                    style={{
                        padding: '0.75rem 1rem',
                        borderRadius: '0.75rem',
                        marginBottom: '1.5rem',
                        background: message.startsWith('✅')
                            ? 'rgba(0, 230, 118, 0.1)'
                            : 'rgba(255, 82, 82, 0.1)',
                        border: `1px solid ${message.startsWith('✅')
                                ? 'rgba(0, 230, 118, 0.3)'
                                : 'rgba(255, 82, 82, 0.3)'
                            }`,
                        color: message.startsWith('✅') ? '#00e676' : '#ff5252',
                        fontSize: '0.9rem',
                    }}
                >
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="profile-edit__form">
                {/* ========== BASIC INFO ========== */}
                <div className="card profile-edit__section">
                    <h2 className="profile-edit__section-title">Basic Information</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div className="input-group">
                            <label htmlFor="pe-name" className="input-group__label">Name *</label>
                            <input
                                id="pe-name"
                                type="text"
                                className="input"
                                placeholder="Jane Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="pe-headline" className="input-group__label">Professional Headline</label>
                            <input
                                id="pe-headline"
                                type="text"
                                className="input"
                                placeholder="Full-Stack Developer & Serial Entrepreneur"
                                value={headline}
                                onChange={(e) => setHeadline(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="pe-bio" className="input-group__label">About You</label>
                            <textarea
                                id="pe-bio"
                                className="input"
                                placeholder="Tell potential cofounders about yourself, your background, and what drives you..."
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                rows={4}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="pe-location" className="input-group__label">Location</label>
                            <input
                                id="pe-location"
                                type="text"
                                className="input"
                                placeholder="Mumbai, India"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* ========== SKILLS & INTERESTS ========== */}
                <div className="card profile-edit__section">
                    <h2 className="profile-edit__section-title">Skills & Interests</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div className="input-group">
                            <label htmlFor="pe-skills" className="input-group__label">
                                Skills (comma-separated)
                            </label>
                            <input
                                id="pe-skills"
                                type="text"
                                className="input"
                                placeholder="JavaScript, Product Management, Machine Learning"
                                value={skills}
                                onChange={(e) => setSkills(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="pe-industries" className="input-group__label">
                                Industries (comma-separated)
                            </label>
                            <input
                                id="pe-industries"
                                type="text"
                                className="input"
                                placeholder="FinTech, HealthTech, SaaS"
                                value={industries}
                                onChange={(e) => setIndustries(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* ========== COFOUNDING PREFERENCES ========== */}
                <div className="card profile-edit__section">
                    <h2 className="profile-edit__section-title">CoFounder Preferences</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div className="input-group">
                            <label htmlFor="pe-stage" className="input-group__label">Venture Stage</label>
                            <select
                                id="pe-stage"
                                className="input"
                                value={stage}
                                onChange={(e) => setStage(e.target.value)}
                            >
                                <option value="idea">💡 Idea Stage</option>
                                <option value="mvp">🛠️ MVP Stage</option>
                                <option value="early-traction">📈 Early Traction</option>
                                <option value="growth">🚀 Growth Stage</option>
                                <option value="scaling">🌍 Scaling</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label htmlFor="pe-looking" className="input-group__label">
                                Role You're Looking For
                            </label>
                            <input
                                id="pe-looking"
                                type="text"
                                className="input"
                                placeholder="CTO, Marketing Lead, Operations"
                                value={lookingFor}
                                onChange={(e) => setLookingFor(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="pe-prefs" className="input-group__label">
                                What You're Looking For in a CoFounder
                            </label>
                            <textarea
                                id="pe-prefs"
                                className="input"
                                placeholder="Describe your ideal cofounder — their skills, experience, work style..."
                                value={cofoundingPreferences}
                                onChange={(e) => setCofoundingPreferences(e.target.value)}
                                rows={3}
                            />
                        </div>
                    </div>
                </div>

                {/* ========== LINKS & VISIBILITY ========== */}
                <div className="card profile-edit__section">
                    <h2 className="profile-edit__section-title">Links & Privacy</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div className="input-group">
                            <label htmlFor="pe-website" className="input-group__label">Website</label>
                            <input
                                id="pe-website"
                                type="url"
                                className="input"
                                placeholder="https://yoursite.com"
                                value={websiteUrl}
                                onChange={(e) => setWebsiteUrl(e.target.value)}
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="pe-linkedin" className="input-group__label">LinkedIn</label>
                            <input
                                id="pe-linkedin"
                                type="url"
                                className="input"
                                placeholder="https://linkedin.com/in/yourname"
                                value={linkedinUrl}
                                onChange={(e) => setLinkedinUrl(e.target.value)}
                            />
                        </div>

                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                checked={isPublic}
                                onChange={(e) => setIsPublic(e.target.checked)}
                                style={{ width: '18px', height: '18px', accentColor: '#6c63ff' }}
                            />
                            <span style={{ color: '#9494a8', fontSize: '0.9rem' }}>
                                Make my profile visible in search results
                            </span>
                        </label>
                    </div>
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="btn btn--primary btn--large"
                    disabled={isSaving}
                    style={{ width: '100%' }}
                >
                    {isSaving
                        ? 'Saving...'
                        : profileId
                            ? 'Save Changes'
                            : 'Create Profile'}
                </button>
            </form>
        </div>
    );
}
