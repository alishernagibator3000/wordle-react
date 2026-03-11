import React, { useState, useEffect, useRef, memo } from 'react';

const Cell = memo(({ letter, color, position, isRevealing, isBouncing }) => {
  const [animatedColor, setAnimatedColor] = useState(null);
  const [pop, setPop] = useState(false);
  const prevLetterRef = useRef('');

  useEffect(() => {
    if (letter && !color && letter !== prevLetterRef.current) {
      setPop(true);
      const t = setTimeout(() => setPop(false), 100);
      prevLetterRef.current = letter;
      return () => clearTimeout(t);
    }
    if (!letter) {
      prevLetterRef.current = '';
    }
  }, [letter, color]);

  useEffect(() => {
    if (isRevealing && color) {
      const delay = position * 250 + 250;
      const t = setTimeout(() => setAnimatedColor(color), delay);
      return () => clearTimeout(t);
    }
    if (color && !isRevealing) {
      setAnimatedColor(color);
    }
    if (!color) {
      setAnimatedColor(null);
    }
  }, [isRevealing, color, position]);

  useEffect(() => {
    if (!letter && !color) {
      setAnimatedColor(null);
    }
  }, [letter, color]);

  let className = 'cell';

  if (letter && !animatedColor) {
    className += ' cell--filled';
  }

  if (animatedColor) {
    className += ` cell--${animatedColor}`;
  }

  if (pop) {
    className += ' cell--pop';
  }

  if (isRevealing && color) {
    className += ` cell--flip cell--flip-${position}`;
  }

  if (isBouncing && color) {
    className += ` cell--bounce cell--bounce-${position}`;
  }

  return <div className={className}>{letter}</div>;
});

export default Cell;
