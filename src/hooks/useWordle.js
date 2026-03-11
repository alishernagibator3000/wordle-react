import { useState, useCallback, useEffect, useRef } from 'react';
import { evaluateGuess, updateUsedKeys } from '../lib/logic';
import { VALID_GUESSES, getRandomWord } from '../lib/words';

const RUSSIAN_LETTERS = new Set('абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split(''));

const QWERTY_TO_RUSSIAN = {
  'q': 'й', 'w': 'ц', 'e': 'у', 'r': 'к', 't': 'е', 'y': 'н', 'u': 'г',
  'i': 'ш', 'o': 'щ', 'p': 'з', '[': 'х', ']': 'ъ',
  'a': 'ф', 's': 'ы', 'd': 'в', 'f': 'а', 'g': 'п', 'h': 'р', 'j': 'о',
  'k': 'л', 'l': 'д', ';': 'ж', "'": 'э',
  'z': 'я', 'x': 'ч', 'c': 'с', 'v': 'м', 'b': 'и', 'n': 'т', 'm': 'ь',
  ',': 'б', '.': 'ю', '`': 'ё',
};

export function useWordle() {
  const [solution, setSolution] = useState(() => getRandomWord());
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [turn, setTurn] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [usedKeys, setUsedKeys] = useState({});
  const [alerts, setAlerts] = useState([]);
  const [shakeRow, setShakeRow] = useState(-1);
  const [revealingRow, setRevealingRow] = useState(-1);
  const [bounceRow, setBounceRow] = useState(-1);

  const isProcessing = useRef(false);

  const showAlert = useCallback((msg, duration = 1500, persistent = false) => {
    const id = Date.now() + Math.random();
    setAlerts((prev) => [...prev, { id, msg, persistent }]);
    if (!persistent) {
      setTimeout(() => {
        setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, fading: true } : a)));
        setTimeout(() => {
          setAlerts((prev) => prev.filter((a) => a.id !== id));
        }, 300);
      }, duration);
    }
  }, []);

  const triggerShake = useCallback(() => {
    setShakeRow(turn);
    setTimeout(() => setShakeRow(-1), 500);
  }, [turn]);

  const handleKeyPress = useCallback(
    (key) => {
      if (isCorrect || isGameOver || isProcessing.current) return;

      if (key === 'backspace') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (key === 'enter') {
        if (currentGuess.length !== 5) {
          showAlert('Недостаточно букв');
          triggerShake();
          return;
        }

        if (!VALID_GUESSES.has(currentGuess)) {
          showAlert('Слова нет в словаре');
          triggerShake();
          return;
        }

        isProcessing.current = true;

        const evaluation = evaluateGuess(currentGuess, solution);
        const newGuesses = [...guesses, evaluation];
        const newUsedKeys = updateUsedKeys(usedKeys, evaluation);
        const won = currentGuess === solution;

        setRevealingRow(turn);

        const flipDuration = 500;

        setTimeout(() => {
          setGuesses(newGuesses);
          setUsedKeys(newUsedKeys);
          setRevealingRow(-1);

          if (won) {
            setIsCorrect(true);
            setBounceRow(turn);
            setTimeout(() => {
              setBounceRow(-1);
              setIsGameOver(true);
            }, 800);

            const messages = ['Гений!', 'Великолепно!', 'Отлично!', 'Хорошо!', 'Неплохо!', 'Успел!'];
            showAlert(messages[turn] || 'Победа!', 2000, true);
          } else if (turn + 1 >= 6) {
            setIsGameOver(true);
            showAlert(solution.toUpperCase(), 3000, true);
          }

          setTurn((t) => t + 1);
          setCurrentGuess('');
          isProcessing.current = false;
        }, flipDuration);

        return;
      }

      if (RUSSIAN_LETTERS.has(key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess, guesses, isCorrect, isGameOver, showAlert, solution, triggerShake, turn, usedKeys]
  );

  const startNewGame = useCallback(() => {
    setSolution(getRandomWord());
    setGuesses([]);
    setCurrentGuess('');
    setTurn(0);
    setIsCorrect(false);
    setIsGameOver(false);
    setUsedKeys({});
    setAlerts([]);
    setShakeRow(-1);
    setRevealingRow(-1);
    setBounceRow(-1);
    isProcessing.current = false;
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase();

      if (key === 'enter') {
        e.preventDefault();
        handleKeyPress('enter');
        return;
      }
      if (key === 'backspace') {
        e.preventDefault();
        handleKeyPress('backspace');
        return;
      }

      if (RUSSIAN_LETTERS.has(key)) {
        handleKeyPress(key);
        return;
      }

      const mapped = QWERTY_TO_RUSSIAN[key];
      if (mapped) {
        handleKeyPress(mapped);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleKeyPress]);

  return {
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
  };
}
