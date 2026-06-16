import { useState } from 'react';

export default function ControlledInput() {
  const [text, setText] = useState('');

  return (
    <div className="card-content">
      <div className="input-group">
        <label htmlFor="controlled-input-field" className="input-label">
          Type something:
        </label>
        <div className="input-wrapper">
          <input
            id="controlled-input-field"
            type="text"
            className="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your message here..."
          />
          {text && (
            <button className="clear-btn" onClick={() => setText('')} aria-label="Clear text">
              &times;
            </button>
          )}
        </div>
      </div>
      
      <div className="preview-box">
        <span className="preview-label">Live Preview:</span>
        <p className="preview-text">{text || 'Start typing to see live preview...'}</p>
      </div>

      <div className="input-stats">
        <span>Characters: <strong>{text.length}</strong></span>
        <span>Words: <strong>{text.trim() === '' ? 0 : text.trim().split(/\s+/).length}</strong></span>
      </div>
    </div>
  );
}
