import React from 'react';
import { ArrowLeft, Play } from 'lucide-react';

const DifficultySelector = ({ gameId, onBack, onSelectDifficulty }) => {
    const difficulties = [
        { id: 'easy', label: 'Cadet', color: '#10b981', desc: 'Relaxed timing, smaller grids.' },
        { id: 'medium', label: 'Officer', color: '#f59e0b', desc: 'Standard challenge.' },
        { id: 'hard', label: 'Commander', color: '#ef4444', desc: 'Fast paced, complex patterns.' }
    ];

    const gameTitle = gameId === 'memory' ? 'Memory Matrix' : 'Sequence Sync';

    return (
        <div className="container" style={{ maxWidth: '800px', animation: 'fadeIn 0.5s ease' }}>
            <button onClick={onBack} className="btn" style={{ color: 'var(--text-secondary)', paddingLeft: 0, marginBottom: '2rem' }}>
                <ArrowLeft size={20} /> Back to Dashboard
            </button>

            <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <h2 className="title" style={{ fontSize: '2.5rem' }}>{gameTitle}</h2>
                <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
                    Select your clearance level to begin simulation.
                </p>

                <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                    {difficulties.map((diff) => (
                        <button
                            key={diff.id}
                            onClick={() => onSelectDifficulty(diff.id)}
                            className="card"
                            style={{
                                padding: '1.5rem',
                                cursor: 'pointer',
                                border: `1px solid ${diff.color}40`,
                                textAlign: 'left',
                                transition: 'all 0.2s',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = diff.color;
                                e.currentTarget.style.boxShadow = `0 0 20px ${diff.color}40`;
                                e.currentTarget.style.transform = 'translateY(-5px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = `${diff.color}40`;
                                e.currentTarget.style.boxShadow = 'none';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <h3 style={{ color: diff.color, fontSize: '1.25rem', marginBottom: '0.5rem' }}>{diff.label}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{diff.desc}</p>
                            <div style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', alignItems: 'center', color: diff.color }}>
                                Start <Play size={14} style={{ marginLeft: 'auto' }} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DifficultySelector;
