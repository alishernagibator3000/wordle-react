import React from 'react';

export default function Modal({ children, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} type="button" aria-label="Закрыть">
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
