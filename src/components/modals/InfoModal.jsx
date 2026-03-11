import React from 'react';
import Modal from './Modal';

export default function InfoModal({ onClose }) {
  return (
    <Modal onClose={onClose}>
      <h2 className="modal__title">Как играть</h2>
      <div className="info-section">
        <p>Угадайте слово из <strong>5 букв</strong> за <strong>6 попыток</strong>.</p>
        <p>Каждая попытка должна быть существующим словом. Нажмите кнопку «Ввод», чтобы подтвердить.</p>
        <p>После каждой попытки цвет плиток изменится, показывая, насколько вы близки к разгадке.</p>
      </div>

      <div className="info-section">
        <p><strong>Примеры</strong></p>

        <div className="info-examples">
          <div>
            <div className="info-word-row">
              <div className="info-cell info-cell--correct">м</div>
              <div className="info-cell">о</div>
              <div className="info-cell">р</div>
              <div className="info-cell">о</div>
              <div className="info-cell">з</div>
            </div>
            <p className="info-hint">Буква <strong>М</strong> есть в слове и стоит на правильном месте.</p>
          </div>

          <div>
            <div className="info-word-row">
              <div className="info-cell">г</div>
              <div className="info-cell info-cell--present">о</div>
              <div className="info-cell">л</div>
              <div className="info-cell">о</div>
              <div className="info-cell">с</div>
            </div>
            <p className="info-hint">Буква <strong>О</strong> есть в слове, но стоит не на своём месте.</p>
          </div>

          <div>
            <div className="info-word-row">
              <div className="info-cell">с</div>
              <div className="info-cell">л</div>
              <div className="info-cell">о</div>
              <div className="info-cell">в</div>
              <div className="info-cell info-cell--absent">а</div>
            </div>
            <p className="info-hint">Буквы <strong>А</strong> нет в слове ни на одном месте.</p>
          </div>
        </div>
      </div>

      <div className="info-section">
        <p><strong>Бесконечный режим:</strong> после каждой игры вы можете сразу начать новую!</p>
      </div>
    </Modal>
  );
}
