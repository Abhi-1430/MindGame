const STORAGE_KEY = 'mind_games_scores';

export const getScores = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveScore = (username, gameId, score, difficulty) => {
  const scores = getScores();
  const newScore = {
    id: Date.now(),
    username,
    gameId,
    score,
    difficulty,
    date: new Date().toISOString()
  };
  
  // Keep top 50 scores
  const updatedScores = [...scores, newScore]
    .sort((a, b) => b.score - a.score)
    .slice(0, 50);
    
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedScores));
  return updatedScores;
};

export const getLeaderboard = (gameId = null) => {
  const scores = getScores();
  if (!gameId) return scores;
  return scores.filter(s => s.gameId === gameId);
};
