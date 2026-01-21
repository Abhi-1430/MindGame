import React, { useState } from 'react';
import { Brain, ArrowRight } from 'lucide-react';

const WelcomeScreen = ({ onStart }) => {
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onStart(name.trim());
        }
    };

    return (
        <div className="flex-center" style={{ minHeight: '80vh', flexDirection: 'column' }}>
            <div className="card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
                <div className="flex-center" style={{ marginBottom: '1.5rem' }}>
                    <div style={{
                        background: 'var(--accent-glow)',
                        padding: '1rem',
                        borderRadius: '50%',
                        display: 'flex',
                        boxShadow: '0 0 20px var(--accent-glow)'
                    }}>
                        <Brain size={48} color="white" />
                    </div>
                </div>

                <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Mind Verse</h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Unlock your cognitive potential.
                </p>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Enter your codename"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Enter System <ArrowRight size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default WelcomeScreen;
