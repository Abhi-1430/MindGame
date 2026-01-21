import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, RefreshCw } from 'lucide-react';
import { saveScore } from '../../lib/storage';

const COLORS = [
    { id: 'red', color: '#ef4444', active: '#f87171' },
    { id: 'blue', color: '#3b82f6', active: '#60a5fa' },
    { id: 'green', color: '#10b981', active: '#34d399' },
    { id: 'yellow', color: '#eab308', active: '#facc15' }
];

const SequenceGame = ({ difficulty, username, onFinish }) => {
    const [sequence, setSequence] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false); // If true, game is active
    const [isShowingSequence, setIsShowingSequence] = useState(false); // If true, computer is playing
    const [userIndex, setUserIndex] = useState(0);
    const [activeButton, setActiveButton] = useState(null);
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);

    const audioContext = useRef(null);

    // Speed based on difficulty
    const speed = difficulty === 'hard' ? 300 : difficulty === 'medium' ? 600 : 800;
    const multiplier = difficulty === 'hard' ? 3 : difficulty === 'medium' ? 2 : 1;

    useEffect(() => {
        // Cleanup if unmounted
        return () => { setSequence([]); };
    }, []);

    const playTone = (freq) => {
        // Simple synth for feedback
        if (!audioContext.current) {
            audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
        }
        const osc = audioContext.current.createOscillator();
        const gain = audioContext.current.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioContext.current.currentTime);
        gain.gain.setValueAtTime(0.1, audioContext.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.00001, audioContext.current.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(audioContext.current.destination);
        osc.start();
        osc.stop(audioContext.current.currentTime + 0.3);
    };

    const getFreq = (color) => {
        switch (color) {
            case 'red': return 329.63; // E4
            case 'blue': return 392.00; // G4
            case 'green': return 440.00; // A4
            case 'yellow': return 493.88; // B4
            default: return 261.63;
        }
    };

    const startGame = () => {
        setSequence([]);
        setScore(0);
        setGameOver(false);
        setIsPlaying(true);
        addToSequence([]);
    };

    const addToSequence = (currentSeq) => {
        const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)].id;
        const newSeq = [...currentSeq, randomColor];
        setSequence(newSeq);
        setUserIndex(0);
        setTimeout(() => playSequence(newSeq), 1000);
    };

    const playSequence = async (seq) => {
        setIsShowingSequence(true);
        for (let i = 0; i < seq.length; i++) {
            await new Promise(resolve => {
                setTimeout(() => {
                    highlightButton(seq[i]);
                    resolve();
                }, speed);
            });
            await new Promise(resolve => setTimeout(resolve, 200)); // Gap between
        }
        setIsShowingSequence(false);
    };

    const highlightButton = (colorId) => {
        const color = COLORS.find(c => c.id === colorId);
        if (!color) return;
        setActiveButton(colorId);
        playTone(getFreq(colorId));
        setTimeout(() => setActiveButton(null), speed * 0.5);
    };

    const handleButtonClick = (colorId) => {
        if (!isPlaying || isShowingSequence || gameOver) return;

        highlightButton(colorId);

        if (colorId !== sequence[userIndex]) {
            // Wrong
            setGameOver(true);
            setIsPlaying(false);
            saveScore(username, 'sequence', score * 10 * multiplier, difficulty);
            return;
        }

        const nextIndex = userIndex + 1;
        if (nextIndex === sequence.length) {
            // Correct sequence
            const newScore = score + 1;
            setScore(newScore);
            setTimeout(() => addToSequence(sequence), 1000);
        } else {
            setUserIndex(nextIndex);
        }
    };

    return (
        <div className="container flex-center" style={{ flexDirection: 'column', height: '80vh', animation: 'fadeIn 0.5s ease' }}>

            <div style={{ width: '100%', maxWidth: '600px', display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <button onClick={onFinish} className="btn btn-secondary">
                    <ArrowLeft size={18} /> Exit
                </button>
                <div className="card" style={{ padding: '0.5rem 2rem', fontWeight: 700, fontSize: '1.5rem' }}>
                    {score}
                </div>
            </div>

            <div style={{
                position: 'relative',
                width: '300px',
                height: '300px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
            }}>
                {COLORS.map((btn) => (
                    <button
                        key={btn.id}
                        onMouseDown={() => !isShowingSequence && handleButtonClick(btn.id)}
                        style={{
                            background: activeButton === btn.id ? btn.active : btn.color,
                            borderRadius: '1rem',
                            border: 'none',
                            cursor: (isShowingSequence || gameOver) ? 'not-allowed' : 'pointer',
                            boxShadow: activeButton === btn.id ? `0 0 30px ${btn.active}` : '0 10px 15px -3px rgba(0,0,0,0.3)',
                            transition: 'all 0.1s',
                            opacity: (isShowingSequence && activeButton !== btn.id) ? 0.5 : 1
                        }}
                    />
                ))}

                {/* Center overlay for start */}
                {!isPlaying && !gameOver && (
                    <div style={{
                        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                        zIndex: 10
                    }}>
                        <button
                            onClick={startGame}
                            className="btn btn-primary"
                            style={{ width: '80px', height: '80px', borderRadius: '50%', fontSize: '1rem' }}
                        >
                            <Play size={32} fill="white" />
                        </button>
                    </div>
                )}

                {gameOver && (
                    <div style={{
                        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                        zIndex: 10, textAlign: 'center', background: 'rgba(15, 23, 42, 0.9)', padding: '1rem', borderRadius: '1rem'
                    }}>
                        <h3 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Game Over</h3>
                        <p style={{ marginBottom: '1rem' }}>Final Score: {score}</p>
                        <button onClick={startGame} className="btn btn-primary">
                            <RefreshCw size={16} /> Retry
                        </button>
                    </div>
                )}
            </div>

            <p style={{ marginTop: '3rem', color: 'var(--text-secondary)' }}>
                {isShowingSequence ? 'Watch the sequence...' : isPlaying ? 'Repeat the sequence' : 'Press Play to Start'}
            </p>

        </div>
    );
};

export default SequenceGame;
