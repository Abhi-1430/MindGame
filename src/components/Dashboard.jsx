import React from 'react';
import { Trophy, Grid3X3, Zap, LogOut } from 'lucide-react';

const Dashboard = ({ username, onSelectGame, onShowLeaderboard, onLogout }) => {
    return (
        <div className="container" style={{ animation: 'fadeIn 0.5s ease' }}>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '3rem'
            }}>
                <div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>
                        Welcome, <span className="text-gradient">{username}</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Select a module to begin training.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={onShowLeaderboard} className="btn btn-secondary">
                        <Trophy size={18} /> Leaderboard
                    </button>
                    <button onClick={onLogout} className="btn btn-secondary" style={{ padding: '0.75rem' }}>
                        <LogOut size={18} />
                    </button>
                </div>
            </header>

            <div className="grid-games">
                {/* Memory Game Card */}
                <div className="card" style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }} onClick={() => onSelectGame('memory')}>
                    <div style={{
                        position: 'absolute', top: 0, right: 0,
                        width: '150px', height: '150px',
                        background: 'var(--accent-primary)',
                        filter: 'blur(80px)', opacity: 0.2
                    }} />
                    <div style={{ marginBottom: '1.5rem', background: 'rgba(99, 102, 241, 0.1)', width: 'fit-content', padding: '1rem', borderRadius: '1rem' }}>
                        <Grid3X3 size={40} color="var(--accent-primary)" />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Memory Matrix</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Test your spatial recall by matching patterns in the grid.
                    </p>
                    <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: 'var(--accent-primary)', fontWeight: 600 }}>
                        Initialize <Zap size={16} style={{ marginLeft: '0.5rem' }} />
                    </div>
                </div>

                {/* Sequence Game Card */}
                <div className="card" style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }} onClick={() => onSelectGame('sequence')}>
                    <div style={{
                        position: 'absolute', top: 0, right: 0,
                        width: '150px', height: '150px',
                        background: 'var(--accent-secondary)',
                        filter: 'blur(80px)', opacity: 0.2
                    }} />
                    <div style={{ marginBottom: '1.5rem', background: 'rgba(168, 85, 247, 0.1)', width: 'fit-content', padding: '1rem', borderRadius: '1rem' }}>
                        <Zap size={40} color="var(--accent-secondary)" />
                    </div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Sequence Sync</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Follow the algorithmic pattern. How long can you sync?
                    </p>
                    <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', color: 'var(--accent-secondary)', fontWeight: 600 }}>
                        Initialize <Zap size={16} style={{ marginLeft: '0.5rem' }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
