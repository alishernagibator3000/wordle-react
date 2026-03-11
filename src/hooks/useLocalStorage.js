import { useState, useCallback } from 'react';

const STORAGE_KEY = 'wordle-ru-stats';

const DEFAULT_STATS = {
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  maxStreak: 0,
  distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
};

function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return { ...DEFAULT_STATS, distribution: { ...DEFAULT_STATS.distribution } };
}

function saveStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    // ignore
  }
}

export function useLocalStorage() {
  const [stats, setStats] = useState(loadStats);

  const recordWin = useCallback((turn) => {
    setStats((prev) => {
      const next = {
        ...prev,
        gamesPlayed: prev.gamesPlayed + 1,
        gamesWon: prev.gamesWon + 1,
        currentStreak: prev.currentStreak + 1,
        maxStreak: Math.max(prev.maxStreak, prev.currentStreak + 1),
        distribution: {
          ...prev.distribution,
          [turn]: (prev.distribution[turn] || 0) + 1,
        },
      };
      saveStats(next);
      return next;
    });
  }, []);

  const recordLoss = useCallback(() => {
    setStats((prev) => {
      const next = {
        ...prev,
        gamesPlayed: prev.gamesPlayed + 1,
        currentStreak: 0,
      };
      saveStats(next);
      return next;
    });
  }, []);

  return { stats, recordWin, recordLoss };
}
