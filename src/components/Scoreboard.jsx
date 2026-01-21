import React from 'react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { getScores } from '../lib/storage';

const Scoreboard = ({ onBack }) => {
    const scores = getScores();

    return (
        <div className="container" style={{ maxWidth: '800px', animation: 'fadeIn 0.5s ease' }}>
            <button onClick={onBack} className="btn" style={{ color: 'var(--text-secondary)', paddingLeft: 0, marginBottom: '2rem' }}>
                <ArrowLeft size={20} /> Back to Dashboard
            </button>

            <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <div style={{ background: '#eab30840', padding: '0.75rem', borderRadius: '50%' }}>
                        <Trophy size={32} color="#facc15" />
                    </div>
                    <h2 style={{ fontSize: '2rem', margin: 0 }}>Hall of Fame</h2>
                </div>

                {scores.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                        <p>No records found yet. Be the first to conquer the system.</p>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>
                                    <th style={{ padding: '1rem' }}>Rank</th>
                                    <th style={{ padding: '1rem' }}>Agent</th>
                                    <th style={{ padding: '1rem' }}>Module</th>
                                    <th style={{ padding: '1rem' }}>Level</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scores.map((score, index) => (
                                    <tr key={score.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                display: 'inline-flex', width: '2rem', height: '2rem',
                                                background: index < 3 ? 'white' : 'transparent',
                                                color: index < 3 ? 'black' : 'white',
                                                borderRadius: '50%', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
                                            }}>
                                                {index + 1}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', fontWeight: 600 }}>{score.username}</td>
                                        <td style={{ padding: '1rem', textTransform: 'capitalize' }}>{score.gameId}</td>
                                        <td style={{ padding: '1rem', textTransform: 'capitalize' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.8rem',
                                                background:
                                                    score.difficulty === 'easy' ? '#10b98120' :
                                                        score.difficulty === 'medium' ? '#f59e0b20' : '#ef444420',
                                                color:
                                                    score.difficulty === 'easy' ? '#10b981' :
                                                        score.difficulty === 'medium' ? '#f59e0b' : '#ef4444'
                                            }}>
                                                {score.difficulty}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'right', fontFamily: 'monospace', fontSize: '1.2rem' }}>
                                            {score.score.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Scoreboard;
