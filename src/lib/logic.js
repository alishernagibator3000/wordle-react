export function evaluateGuess(guess, solution) {
  const result = Array.from({ length: 5 }, (_, i) => ({
    key: guess[i],
    color: 'absent',
  }));

  const solutionChars = solution.split('');
  const guessChars = guess.split('');

  for (let i = 0; i < 5; i++) {
    if (guessChars[i] === solutionChars[i]) {
      result[i].color = 'correct';
      solutionChars[i] = null;
      guessChars[i] = null;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (guessChars[i] === null) continue;
    const idx = solutionChars.indexOf(guessChars[i]);
    if (idx !== -1) {
      result[i].color = 'present';
      solutionChars[idx] = null;
    }
  }

  return result;
}

export function updateUsedKeys(usedKeys, evaluation) {
  const newKeys = { ...usedKeys };
  const priority = { correct: 3, present: 2, absent: 1 };

  evaluation.forEach(({ key, color }) => {
    const currentPriority = priority[newKeys[key]] || 0;
    const newPriority = priority[color];
    if (newPriority > currentPriority) {
      newKeys[key] = color;
    }
  });

  return newKeys;
}
