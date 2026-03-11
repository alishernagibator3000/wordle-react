import React, { memo } from 'react';
import Key from './Key';

const ROW1 = ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х', 'ъ'];
const ROW2 = ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э'];
const ROW3 = ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю'];

const Keyboard = memo(({ usedKeys, onKeyPress }) => {
  return (
    <div className="keyboard">
      <div className="keyboard__row">
        {ROW1.map((key) => (
          <Key key={key} letter={key} color={usedKeys[key]} onClick={onKeyPress} />
        ))}
      </div>
      <div className="keyboard__row">
        {ROW2.map((key) => (
          <Key key={key} letter={key} color={usedKeys[key]} onClick={onKeyPress} />
        ))}
      </div>
      <div className="keyboard__row">
        <Key letter="ввод" isWide onClick={() => onKeyPress('enter')} />
        {ROW3.map((key) => (
          <Key key={key} letter={key} color={usedKeys[key]} onClick={onKeyPress} />
        ))}
        <Key letter="⌫" isWide onClick={() => onKeyPress('backspace')} />
      </div>
    </div>
  );
});

export default Keyboard;
