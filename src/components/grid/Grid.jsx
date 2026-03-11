import React, { memo } from 'react';
import Row from './Row';

const Grid = memo(({ guesses, currentGuess, turn, shakeRow, revealingRow, bounceRow }) => {
  const rows = [];
  for (let i = 0; i < 6; i++) {
    if (i < guesses.length) {
      rows.push(
        <Row
          key={i}
          evaluation={guesses[i]}
          isRevealing={revealingRow === i}
          isBouncing={bounceRow === i}
          isShaking={false}
        />
      );
    } else if (i === turn) {
      rows.push(
        <Row
          key={i}
          currentGuess={currentGuess}
          isShaking={shakeRow === i}
          isRevealing={false}
          isBouncing={false}
        />
      );
    } else {
      rows.push(
        <Row
          key={i}
          isShaking={false}
          isRevealing={false}
          isBouncing={false}
        />
      );
    }
  }

  return <div className="grid">{rows}</div>;
});

export default Grid;
