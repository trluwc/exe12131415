import { useState } from 'react';

export default function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="card-content">
      <div className="toggle-container">
        <button
          className={`btn ${isVisible ? 'btn-danger' : 'btn-primary'} toggle-action-btn`}
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? 'Hide' : 'Show'}
        </button>

        <div className={`toggle-content-wrapper ${isVisible ? 'visible' : 'hidden'}`}>
          <div className="toggle-card">
            <h4>👋 Hello there!</h4>
            <p>
              This is a piece of text whose visibility is controlled by the state hook.
              Toggle it again to hide this card with smooth transition effects.
            </p>
          </div>
        </div>
      </div>
      <p className="hint-text">Status: {isVisible ? 'Visible' : 'Hidden'}</p>
    </div>
  );
}
