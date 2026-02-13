/**
 * ============================================================================
 * Messages Page — Real-time Chat Interface
 * ============================================================================
 * A simple but functional chat UI with:
 *   - Sidebar showing conversations
 *   - Chat area with message bubbles (sent/received)
 *   - Message input with send button
 *   - Online presence indicators
 *
 * NOTE: This is a UI shell. In production, it would connect to the
 * Socket.IO WebSocket server for real-time message delivery.
 * The demo data below shows the UI structure and styling.
 * ============================================================================
 */

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

/**
 * DEMO CONVERSATIONS — placeholder data showing the UI structure.
 * In production, these would come from the database via API calls.
 */
const DEMO_CONVERSATIONS = [
    {
        id: '1',
        name: 'Alex Kumar',
        lastMessage: 'Let me check the latest prototype...',
        isOnline: true,
        messages: [
            { id: 'm1', content: "Hey! I saw your profile and I'm really interested in your ML skills.", sent: false },
            { id: 'm2', content: "Thanks Alex! I've been looking for someone with product experience.", sent: true },
            { id: 'm3', content: "That's exactly my background. I've shipped 3 SaaS products. Want to chat about a collab?", sent: false },
            { id: 'm4', content: "Absolutely! I have an idea for an AI-powered analytics tool.", sent: true },
            { id: 'm5', content: 'Let me check the latest prototype...', sent: false },
        ],
    },
    {
        id: '2',
        name: 'Priya Singh',
        lastMessage: 'The pitch deck looks great! 🎉',
        isOnline: true,
        messages: [
            { id: 'm6', content: 'Hi! Your fintech experience caught my eye.', sent: false },
            { id: 'm7', content: "Hi Priya! I'd love to explore building something in the payments space.", sent: true },
            { id: 'm8', content: 'The pitch deck looks great! 🎉', sent: false },
        ],
    },
    {
        id: '3',
        name: 'Marcus Chen',
        lastMessage: 'I can build the MVP in 2 weeks',
        isOnline: false,
        messages: [
            { id: 'm9', content: "Hey Marcus, are you still looking for a technical cofounder?", sent: true },
            { id: 'm10', content: 'I can build the MVP in 2 weeks', sent: false },
        ],
    },
];

export default function Messages() {
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    // --- State ---
    const [conversations] = useState(DEMO_CONVERSATIONS);
    const [activeConvo, setActiveConvo] = useState(DEMO_CONVERSATIONS[0]);
    const [inputValue, setInputValue] = useState('');

    /**
     * Redirect to login if not authenticated.
     */
    useEffect(() => {
        if (!authLoading && !isAuthenticated) {
            navigate('/login');
        }
    }, [authLoading, isAuthenticated, navigate]);

    /**
     * Auto-scroll to the bottom when messages change.
     */
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeConvo?.messages.length]);

    /**
     * Handle sending a new message.
     * In production, this would emit a Socket.IO event.
     */
    const handleSend = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // Add the new message to the active conversation
        const newMessage = {
            id: `msg_${Date.now()}`,
            content: inputValue,
            sent: true,
        };

        // Create updated conversation with new message
        const updatedConvo = {
            ...activeConvo,
            messages: [...activeConvo.messages, newMessage],
            lastMessage: inputValue,
        };

        setActiveConvo(updatedConvo);
        setInputValue('');
    };

    if (authLoading) {
        return (
            <div style={{ paddingTop: '200px', textAlign: 'center', color: '#9494a8' }}>
                Loading...
            </div>
        );
    }

    return (
        <div className="messages-page">
            {/* ========== SIDEBAR — Conversation List ========== */}
            <aside className="messages-sidebar">
                <div className="messages-sidebar__header">
                    💬 Messages
                </div>

                {conversations.map((convo) => (
                    <div
                        key={convo.id}
                        className="chat-preview"
                        onClick={() => setActiveConvo(convo)}
                        style={{
                            background:
                                activeConvo?.id === convo.id
                                    ? 'rgba(108, 99, 255, 0.1)'
                                    : 'transparent',
                        }}
                    >
                        {/* Avatar + Online indicator */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                            <div
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #6c63ff, #00d2ff)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.85rem',
                                    fontWeight: 700,
                                    color: 'white',
                                    flexShrink: 0,
                                    position: 'relative',
                                }}
                            >
                                {convo.name.split(' ').map((n) => n[0]).join('')}
                                {/* Online dot */}
                                {convo.isOnline && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            bottom: 0,
                                            right: 0,
                                            width: 10,
                                            height: 10,
                                            borderRadius: '50%',
                                            background: '#00e676',
                                            border: '2px solid #12121a',
                                        }}
                                    />
                                )}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div className="chat-preview__name">{convo.name}</div>
                                <div className="chat-preview__last-message">
                                    {convo.lastMessage}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </aside>

            {/* ========== CHAT AREA ========== */}
            <div className="chat-area">
                {activeConvo ? (
                    <>
                        {/* Chat header — shows the contact name */}
                        <div className="chat-area__header">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span>{activeConvo.name}</span>
                                {activeConvo.isOnline && (
                                    <span
                                        style={{
                                            fontSize: '0.75rem',
                                            color: '#00e676',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.25rem',
                                        }}
                                    >
                                        <span style={{
                                            width: 8,
                                            height: 8,
                                            borderRadius: '50%',
                                            background: '#00e676',
                                            display: 'inline-block',
                                        }} />
                                        Online
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Message bubbles */}
                        <div className="chat-area__messages">
                            {activeConvo.messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`chat-bubble ${msg.sent ? 'chat-bubble--sent' : 'chat-bubble--received'
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Message input */}
                        <form className="chat-input-area" onSubmit={handleSend}>
                            <input
                                type="text"
                                className="input"
                                placeholder="Type a message..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                autoFocus
                            />
                            <button type="submit" className="btn btn--primary">
                                Send
                            </button>
                        </form>
                    </>
                ) : (
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%',
                            color: '#9494a8',
                        }}
                    >
                        Select a conversation to start chatting
                    </div>
                )}
            </div>
        </div>
    );
}
