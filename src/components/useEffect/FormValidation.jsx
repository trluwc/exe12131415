import { useState, useEffect } from 'react';

export default function FormValidation() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [isPasswordValid, setIsPasswordValid] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });

  useEffect(() => {
    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsEmailValid(emailRegex.test(email));
  }, [email]);

  useEffect(() => {
    // Password validation: must be at least 6 characters
    setIsPasswordValid(password.length >= 6);
  }, [password]);

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const showEmailError = touched.email && !isEmailValid;
  const showPasswordError = touched.password && !isPasswordValid;

  return (
    <div className="card-content">
      <div className="input-group">
        <label htmlFor="validation-email" className="input-label">
          Email Address:
        </label>
        <input
          id="validation-email"
          type="email"
          className={`text-input ${showEmailError ? 'input-error' : touched.email && isEmailValid ? 'input-success' : ''}`}
          placeholder="your.name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur('email')}
        />
        {showEmailError && (
          <span className="validation-error-text">⚠️ Please enter a valid email address.</span>
        )}
      </div>

      <div className="input-group">
        <label htmlFor="validation-password" className="input-label">
          Password (min 6 characters):
        </label>
        <input
          id="validation-password"
          type="password"
          className={`text-input ${showPasswordError ? 'input-error' : touched.password && isPasswordValid ? 'input-success' : ''}`}
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => handleBlur('password')}
        />
        {showPasswordError && (
          <span className="validation-error-text">⚠️ Password must be 6 characters or longer.</span>
        )}
      </div>

      <div className="validation-checklist">
        <span className="checklist-title">Requirements Status:</span>
        <ul className="checklist-items">
          <li className={isEmailValid ? 'passed' : 'failed'}>
            {isEmailValid ? '✓' : '✗'} Valid Email Pattern
          </li>
          <li className={isPasswordValid ? 'passed' : 'failed'}>
            {isPasswordValid ? '✓' : '✗'} Password is at least 6 chars (Length: {password.length})
          </li>
        </ul>
      </div>

      {isEmailValid && isPasswordValid && (
        <div className="success-banner">
          🎉 Form entries verified! Ready to submit.
        </div>
      )}
    </div>
  );
}
