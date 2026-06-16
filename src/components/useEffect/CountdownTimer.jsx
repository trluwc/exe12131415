import { useState, useEffect, useRef } from 'react';

export default function CountdownTimer() {
  const [initialValue, setInitialValue] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef(null);

  // Set time left when initial value changes and timer is idle
  useEffect(() => {
    if (!isActive && timeLeft === initialValue) {
      // Do nothing, already synchronized
    } else if (!isActive) {
      setTimeLeft(initialValue);
    }
  }, [initialValue, isActive]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, timeLeft]);

  const handleStartStop = () => {
    if (timeLeft === 0) {
      setTimeLeft(initialValue);
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(initialValue);
  };

  const percentage = initialValue > 0 ? (timeLeft / initialValue) * 100 : 0;

  return (
    <div className="card-content">
      <div className="timer-setup">
        <label htmlFor="timer-initial-input" className="input-label">
          Set Timer Duration (seconds):
        </label>
        <input
          id="timer-initial-input"
          type="number"
          min="1"
          max="3600"
          className="text-input"
          value={initialValue}
          disabled={isActive}
          onChange={(e) => {
            const val = Math.max(1, parseInt(e.target.value, 10) || 1);
            setInitialValue(val);
            setTimeLeft(val);
          }}
        />
      </div>

      <div className="timer-circle-container">
        <div className="timer-progress-bar">
          <div
            className="timer-progress-fill"
            style={{
              width: `${percentage}%`,
              backgroundColor: timeLeft === 0 ? 'var(--danger)' : 'var(--accent)',
            }}
          ></div>
        </div>
        <div className="timer-display">
          {timeLeft === 0 ? (
            <span className="timer-text times-up">🎉 Time's up!</span>
          ) : (
            <span className="timer-text">
              Time Remaining: <strong>{timeLeft}s</strong>
            </span>
          )}
        </div>
      </div>

      <div className="counter-controls">
        <button
          className={`btn ${isActive ? 'btn-danger' : 'btn-primary'}`}
          onClick={handleStartStop}
        >
          {isActive ? 'Pause' : timeLeft === 0 ? 'Restart' : 'Start'}
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
