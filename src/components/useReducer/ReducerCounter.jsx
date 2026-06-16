import { useReducer, useState } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

export default function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [animate, setAnimate] = useState(false);

  const triggerAnimation = () => {
    setAnimate(true);
    setTimeout(() => setAnimate(false), 300);
  };

  const handleIncrement = () => {
    dispatch({ type: 'INCREMENT' });
    triggerAnimation();
  };

  const handleDecrement = () => {
    dispatch({ type: 'DECREMENT' });
    triggerAnimation();
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
    triggerAnimation();
  };

  return (
    <div className="card-content">
      <p className="instruction-text">
        This component implements <code>useReducer</code> to dispatch discrete state transitions.
      </p>

      <div className="counter-display">
        <span className={`counter-number ${animate ? 'pop-animation' : ''}`} style={{ color: 'var(--success)' }}>
          {state.count}
        </span>
      </div>

      <div className="counter-controls">
        <button className="btn btn-danger" onClick={handleDecrement}>
          - Decrement
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
        <button className="btn btn-primary" style={{ backgroundColor: 'var(--success)' }} onClick={handleIncrement}>
          + Increment
        </button>
      </div>

      <p className="hint-text">
        Action: INCREMENT | DECREMENT | RESET
      </p>
    </div>
  );
}
