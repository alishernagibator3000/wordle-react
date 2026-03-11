import React, { memo } from 'react';

const Key = memo(({ letter, isWide, color, onClick }) => {
  let className = 'key';
  if (isWide) className += ' key--wide';
  if (color) className += ` key--${color}`;

  const handleClick = () => {
    if (onClick) {
      if (letter === 'ввод') onClick('enter');
      else if (letter === '⌫') onClick('backspace');
      else onClick(letter);
    }
  };

  return (
    <button className={className} onClick={handleClick} type="button">
      {letter}
    </button>
  );
});

export default Key;
