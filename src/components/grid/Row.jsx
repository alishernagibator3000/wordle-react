import React, { memo } from 'react';
import Cell from './Cell';

const Row = memo(({ evaluation, currentGuess, isShaking, isRevealing, isBouncing }) => {
  const cells = [];

  if (evaluation) {
    for (let i = 0; i < 5; i++) {
      cells.push(
        <Cell
          key={i}
          letter={evaluation[i].key}
          color={evaluation[i].color}
          position={i}
          isRevealing={isRevealing}
          isBouncing={isBouncing}
        />
      );
    }
  } else if (currentGuess !== undefined && currentGuess !== null) {
    const letters = currentGuess.split('');
    for (let i = 0; i < 5; i++) {
      cells.push(
        <Cell
          key={i}
          letter={letters[i] || ''}
          position={i}
          isRevealing={false}
          isBouncing={false}
        />
      );
    }
  } else {
    for (let i = 0; i < 5; i++) {
      cells.push(
        <Cell
          key={i}
          letter=""
          position={i}
          isRevealing={false}
          isBouncing={false}
        />
      );
    }
  }

  return (
    <div className={`row ${isShaking ? 'row--shake' : ''}`}>
      {cells}
    </div>
  );
});

export default Row;
