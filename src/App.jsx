import React, { useState, useEffect, useCallback } from 'react';
import { useWordle } from './hooks/useWordle';
import { useLocalStorage } from './hooks/useLocalStorage';
import Grid from './components/grid/Grid';
import Keyboard from './components/keyboard/Keyboard';
import Header from './components/ui/Header';
import AlertContainer from './components/ui/Alert';
import StatsModal from './components/modals/StatsModal';
import InfoModal from './components/modals/InfoModal';

export default function App() {
  const {
    solution,
    guesses,
    currentGuess,
    turn,
    isCorrect,
    isGameOver,
    usedKeys,
    alerts,
    shakeRow,
    revealingRow,
    bounceRow,
    handleKeyPress,
    startNewGame,
  } = useWordle();

  const { stats, recordWin, recordLoss } = useLocalStorage();

  const [showStats, setShowStats] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const [gameRecorded, setGameRecorded] = useState(false);



  useEffect(() => {
    if (isGameOver && !gameRecorded) {
      setGameRecorded(true);
      if (isCorrect) {
        recordWin(turn);
      } else {
        recordLoss();
      }
      const delay = isCorrect ? 800 : 500;
      const t = setTimeout(() => setShowStats(true), delay);
      return () => clearTimeout(t);
    }
  }, [isGameOver, isCorrect, gameRecorded, recordWin, recordLoss, turn]);

  const handleNewGame = useCallback(() => {
    setShowStats(false);
    setGameRecorded(false);
    startNewGame();
  }, [startNewGame]);



  return (
    <>
      <Header
        onInfoClick={() => setShowInfo(true)}
        onStatsClick={() => setShowStats(true)}
      />
      <div className="game">
        <AlertContainer alerts={alerts} />
        <div className="grid-container">
          <Grid
            guesses={guesses}
            currentGuess={currentGuess}
            turn={turn}
            shakeRow={shakeRow}
            revealingRow={revealingRow}
            bounceRow={bounceRow}
          />
        </div>
        {isGameOver ? (
          <div className="keyboard-replacement">
            <button className="btn-new-game btn-new-game--main" onClick={handleNewGame}>
              Следующее слово
            </button>
          </div>
        ) : (
          <Keyboard usedKeys={usedKeys} onKeyPress={handleKeyPress} />
        )}
      </div>
      {showStats && (
        <StatsModal
          stats={stats}
          onClose={() => setShowStats(false)}
          onNewGame={handleNewGame}
          isGameOver={isGameOver}
          lastTurn={turn}
        />
      )}

      {showInfo && (
        <InfoModal onClose={() => setShowInfo(false)} />
      )}
    </>
  );
}
