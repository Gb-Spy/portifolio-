import { createContext, useContext, useLayoutEffect, useState } from 'react';

const ThemeContext = createContext(null);
const storageKey = 'marcos-tema';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(storageKey) === 'escuro' ? 'escuro' : 'claro';
    } catch {
      return 'claro';
    }
  });

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // O tema continua ativo durante a sessão.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme(current => current === 'claro' ? 'escuro' : 'claro');
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
