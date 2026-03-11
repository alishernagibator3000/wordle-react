import React from 'react';
import Modal from './Modal';

export default function StatsModal({ stats, onClose, onNewGame, isGameOver, lastTurn }) {
  const winRate = stats.gamesPlayed > 0
    ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
    : 0;

  const maxDist = Math.max(...Object.values(stats.distribution), 1);

  return (
    <Modal onClose={onClose}>
      <h2 className="modal__title">Статистика</h2>

      <div className="stats">
        <div className="stats__item">
          <span className="stats__value">{stats.gamesPlayed}</span>
          <span className="stats__label">Сыграно</span>
        </div>
        <div className="stats__item">
          <span className="stats__value">{winRate}</span>
          <span className="stats__label">% побед</span>
        </div>
        <div className="stats__item">
          <span className="stats__value">{stats.currentStreak}</span>
          <span className="stats__label">Текущая серия</span>
        </div>
        <div className="stats__item">
          <span className="stats__value">{stats.maxStreak}</span>
          <span className="stats__label">Макс. серия</span>
        </div>
      </div>

      <div className="distribution">
        <h3 className="distribution__title">Распределение попыток</h3>
        {[1, 2, 3, 4, 5, 6].map((num) => {
          const count = stats.distribution[num] || 0;
          const pct = Math.max((count / maxDist) * 100, 7);
          const isHighlight = isGameOver && lastTurn === num;
          return (
            <div className="dist-row" key={num}>
              <span className="dist-row__num">{num}</span>
              <div
                className={`dist-row__bar ${isHighlight ? 'dist-row__bar--highlight' : ''}`}
                style={{ width: `${pct}%` }}
              >
                {count}
              </div>
            </div>
          );
        })}
      </div>

      {isGameOver && (
        <button className="btn-new-game" onClick={onNewGame} type="button">
          Следующее слово
        </button>
      )}
    </Modal>
  );
}
