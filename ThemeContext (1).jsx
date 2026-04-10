import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

function getSystemPrefersDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function resolveInitialDark() {
  const stored = localStorage.getItem('wcie_dark');
  const manuallySet = localStorage.getItem('wcie_dark_manual') === 'true';
  if (manuallySet && stored !== null) return stored === 'true';
  return getSystemPrefersDark();
}

export function ThemeProvider({ children }) {
  const [darkMode, setDarkModeState] = useState(resolveInitialDark);

  const setDarkMode = (value) => {
    setDarkModeState(value);
    localStorage.setItem('wcie_dark', String(value));
    localStorage.setItem('wcie_dark_manual', 'true');
  };

  // Apply theme to DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Sync with OS changes (only if user hasn't manually set a preference)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      const manual = localStorage.getItem('wcie_dark_manual') === 'true';
      if (!manual) {
        setDarkModeState(e.matches);
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
