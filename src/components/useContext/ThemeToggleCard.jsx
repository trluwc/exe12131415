import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggleCard() {
  const { currentTheme, themeValues, toggleTheme } = useTheme();

  return (
    <div className="card-content">
      <p className="instruction-text">
        This component accesses the <code>ThemeContext</code> to dynamically style its layout and controls.
      </p>

      <div
        className="theme-demo-container"
        style={{
          backgroundColor: themeValues.background,
          color: themeValues.foreground,
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
          transition: 'all 0.3s ease',
          textAlign: 'center',
        }}
      >
        <h3 style={{ marginBottom: '12px', color: themeValues.foreground }}>
          Current Theme: {currentTheme.toUpperCase()}
        </h3>
        <p style={{ fontSize: '13px', marginBottom: '20px', color: themeValues.foreground, opacity: 0.8 }}>
          The foreground color is <code>{themeValues.foreground}</code> and background is <code>{themeValues.background}</code>.
        </p>
        <button
          className="btn"
          onClick={toggleTheme}
          style={{
            backgroundColor: themeValues.foreground,
            color: themeValues.background,
            border: `1px solid ${themeValues.background}`,
            fontWeight: '700',
            transition: 'all 0.3s ease',
          }}
        >
          Toggle Theme
        </button>
      </div>

      <p className="hint-text">
        Click the button to change theme state in ThemeContext.
      </p>
    </div>
  );
}
