import React, { useState, useEffect } from 'react';
import {
    ArrowLeft, RefreshCw, Star, Heart, Cloud, Moon,
    Sun, Zap, Anchor, Coffee, Music, Camera,
    Smartphone, Watch
} from 'lucide-react';
import { saveScore } from '../../lib/storage';

const ICONS = [Star, Heart, Cloud, Moon, Sun, Zap, Anchor, Coffee, Music, Camera, Smartphone, Watch];

const MemoryGame = ({ difficulty, username, onFinish }) => {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [timer, setTimer] = useState(0);
    const [isGameActive, setIsGameActive] = useState(false);
    const [isWon, setIsWon] = useState(false);

    // Configuration based on difficulty
    const config = {
        easy: { pairs: 6, cols: 3, multiplier: 1 },
        medium: { pairs: 8, cols: 4, multiplier: 2 },
        hard: { pairs: 12, cols: 6, multiplier: 3 }, // 6 cols x 4 rows
    };

    const currentConfig = config[difficulty];

    useEffect(() => {
        initializeGame();
    }, []);

    useEffect(() => {
        let interval;
        if (isGameActive && !isWon) {
            interval = setInterval(() => setTimer(t => t + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [isGameActive, isWon]);

    const initializeGame = () => {
        const selectedIcons = ICONS.slice(0, currentConfig.pairs);
        const deck = [...selectedIcons, ...selectedIcons]
            .sort(() => Math.random() - 0.5)
            .map((icon, index) => ({ id: index, icon, isFlipped: false, isMatched: false }));

        setCards(deck);
        setFlipped([]);
        setMatched([]);
        setMoves(0);
        setTimer(0);
        setIsGameActive(true);
        setIsWon(false);
    };

    const handleCardClick = (id) => {
        if (!isGameActive || isWon) return;
        if (flipped.length === 2) return; // Prevent clicking more than 2
        if (flipped.includes(id) || matched.includes(id)) return;

        const newFlipped = [...flipped, id];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(m => m + 1);
            const [firstId, secondId] = newFlipped;
            const firstCard = cards.find(c => c.id === firstId);
            const secondCard = cards.find(c => c.id === secondId);

            if (firstCard.icon === secondCard.icon) {
                setMatched(prev => [...prev, firstId, secondId]);
                setFlipped([]);

                // Check win condition
                if (matched.length + 2 === cards.length) {
                    handleWin();
                }
            } else {
                setTimeout(() => setFlipped([]), 1000);
            }
        }
    };

    const handleWin = () => {
        setIsWon(true);
        setIsGameActive(false);
        const baseScore = 1000;
        const timePenalty = timer * 2;
        const movePenalty = moves * 10;
        const finalScore = Math.max(0, (baseScore - timePenalty - movePenalty) * currentConfig.multiplier);

        saveScore(username, 'memory', finalScore, difficulty);
    };

    return (
        <div className="container" style={{ maxWidth: '900px', animation: 'fadeIn 0.5s ease' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <button onClick={onFinish} className="btn btn-secondary">
                    <ArrowLeft size={18} /> Give Up
                </button>

                <div className="flex-center" style={{ gap: '2rem', fontSize: '1.2rem', fontFamily: 'monospace' }}>
                    <div>Time: {timer}s</div>
                    <div>Moves: {moves}</div>
                </div>

                <button onClick={initializeGame} className="btn btn-secondary">
                    <RefreshCw size={18} /> Restart
                </button>
            </header>

            {isWon && (
                <div className="card" style={{
                    textAlign: 'center', marginBottom: '2rem',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2))',
                    borderColor: 'var(--accent-primary)'
                }}>
                    <h2 className="title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Mission Complete!</h2>
                    <p>Score: {Math.max(0, (1000 - timer * 2 - moves * 10) * currentConfig.multiplier)}</p>
                    <button onClick={onFinish} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        Return to Base
                    </button>
                </div>
            )}

            <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${currentConfig.cols}, 1fr)`,
                gap: '1rem',
                perspective: '1000px'
            }}>
                {cards.map(card => {
                    const isFlippedState = flipped.includes(card.id) || matched.includes(card.id);
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.id}
                            onClick={() => handleCardClick(card.id)}
                            style={{
                                aspectRatio: '1',
                                cursor: 'pointer',
                                position: 'relative',
                                transformStyle: 'preserve-3d',
                                transform: isFlippedState ? 'rotateY(180deg)' : 'rotateY(0)',
                                transition: 'transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1)',
                            }}
                        >
                            {/* Back of Card */}
                            <div style={{
                                position: 'absolute', width: '100%', height: '100%',
                                backfaceVisibility: 'hidden',
                                background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-primary))',
                                border: '1px solid var(--glass-border)',
                                borderRadius: '0.75rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: isFlippedState ? 'none' : 'var(--shadow-lg)'
                            }}>
                                <div style={{ width: '40%', height: '40%', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
                            </div>

                            {/* Front of Card */}
                            <div style={{
                                position: 'absolute', width: '100%', height: '100%',
                                backfaceVisibility: 'hidden',
                                transform: 'rotateY(180deg)',
                                background: 'rgba(255, 255, 255, 0.95)',
                                borderRadius: '0.75rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 0 15px var(--accent-glow)'
                            }}>
                                <Icon size={32} color="var(--accent-primary)" />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default MemoryGame;
