import { createContext, useContext, useEffect, useState } from 'react';
import { THEMES, DEFAULT_THEME, isDarkTheme, themeConfig } from '@/config/theme';

const ThemeContext = createContext(null);

// All possible theme class names — must be removed before adding new one
const ALL_THEME_CLASSES = Object.values(THEMES);

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('flenjo-theme');
    return (saved && themeConfig[saved]) ? saved : DEFAULT_THEME;
  });

  const setTheme = (t) => {
    if (!themeConfig[t]) return;
    setThemeState(t);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove(...ALL_THEME_CLASSES);
    root.classList.add(theme);
    localStorage.setItem('flenjo-theme', theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme(theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK);

  return (
    <ThemeContext.Provider value={{
      theme,
      setTheme,
      toggleTheme,
      isDark: isDarkTheme(theme),
      config: themeConfig[theme],
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
};
