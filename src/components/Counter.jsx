import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  const [animate, setAnimate] = useState(false);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
    triggerAnimation();
  };

  const handleDecrement = () => {
    setCount(prev => prev - 1);
    triggerAnimation();
  };

  const handleReset = () => {
    setCount(0);
    triggerAnimation();
  };

  const triggerAnimation = () => {
    setAnimate(true);
    setTimeout(() => setAnimate(false), 300);
  };

  return (
    <div className="card-content">
      <div className="counter-display">
        <span className={`counter-number ${animate ? 'pop-animation' : ''}`}>
          {count}
        </span>
      </div>
      <div className="counter-controls">
        <button className="btn btn-danger" onClick={handleDecrement}>
          - Decrement
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
        <button className="btn btn-primary" onClick={handleIncrement}>
          + Increment
        </button>
      </div>
      <p className="hint-text">Count: {count}</p>
    </div>
  );
}
