import { createContext, useState, useContext, useEffect } from 'react';

const themes = {
  light: {
    foreground: "#000000",
    background: "#eeeeee",
    name: "light"
  },
  dark: {
    foreground: "#ffffff",
    background: "#222222",
    name: "dark"
  }
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState('light');

  const toggleTheme = () => {
    setCurrentTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const themeValues = themes[currentTheme];

  return (
    <ThemeContext.Provider value={{ currentTheme, themeValues, toggleTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
