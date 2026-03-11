import React from 'react';

export default function AlertContainer({ alerts }) {
  if (alerts.length === 0) return null;

  return (
    <div className="alert-container">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`alert ${alert.fading ? 'alert--fading' : ''}`}
        >
          {alert.msg}
        </div>
      ))}
    </div>
  );
}
