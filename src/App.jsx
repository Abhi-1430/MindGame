import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';
import DifficultySelector from './components/DifficultySelector';
import Scoreboard from './components/Scoreboard';
import MemoryGame from './components/games/MemoryGame';
import SequenceGame from './components/games/SequenceGame';

function App() {
  const [user, setUser] = useState('');
  const [view, setView] = useState('welcome'); // welcome, dashboard, difficulty, game, scoreboard
  const [activeGame, setActiveGame] = useState(null);
  const [difficulty, setDifficulty] = useState('medium');

  const handleStart = (username) => {
    setUser(username);
    setView('dashboard');
  };

  const handleSelectGame = (gameId) => {
    setActiveGame(gameId);
    setView('difficulty');
  };

  const handleSelectDifficulty = (level) => {
    setDifficulty(level);
    setView('game');
  };

  const handleGameFinish = () => {
    setView('dashboard');
    setActiveGame(null);
  };

  const renderContent = () => {
    switch (view) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;

      case 'dashboard':
        return (
          <Dashboard
            username={user}
            onSelectGame={handleSelectGame}
            onShowLeaderboard={() => setView('scoreboard')}
            onLogout={() => { setUser(''); setView('welcome'); }}
          />
        );

      case 'difficulty':
        return (
          <DifficultySelector
            gameId={activeGame}
            onBack={() => setView('dashboard')}
            onSelectDifficulty={handleSelectDifficulty}
          />
        );

      case 'game':
        if (activeGame === 'memory') {
          return <MemoryGame difficulty={difficulty} username={user} onFinish={handleGameFinish} />;
        } else if (activeGame === 'sequence') {
          return <SequenceGame difficulty={difficulty} username={user} onFinish={handleGameFinish} />;
        }
        return null;

      case 'scoreboard':
        return <Scoreboard onBack={() => setView('dashboard')} />;

      default:
        return <div>Error: Unknown state</div>;
    }
  };

  return (
    <div className="app-container">
      {renderContent()}
    </div>
  );
}

export default App;
