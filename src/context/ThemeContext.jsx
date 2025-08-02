import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const themes = {
    light: {
      name: 'Light Mode',
      primary: 'from-blue-500 to-purple-600',
      secondary: 'from-teal-400 to-blue-500',
      background: 'bg-white',
      surface: 'bg-gray-50',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      accent: 'text-blue-600',
      border: 'border-gray-200',
      card: 'bg-white shadow-lg',
      hover: 'hover:bg-gray-50'
    },
    dark: {
      name: 'Dark Mode',
      primary: 'from-gray-800 to-black',
      secondary: 'from-gray-700 to-gray-900',
      background: 'bg-gray-900',
      surface: 'bg-gray-800',
      text: 'text-white',
      textSecondary: 'text-gray-300',
      accent: 'text-blue-400',
      border: 'border-gray-700',
      card: 'bg-gray-800 shadow-2xl',
      hover: 'hover:bg-gray-700'
    },
    ocean: {
      name: 'Ocean Mode',
      primary: 'from-cyan-500 to-blue-600',
      secondary: 'from-teal-400 to-cyan-600',
      background: 'bg-slate-900',
      surface: 'bg-slate-800',
      text: 'text-cyan-50',
      textSecondary: 'text-cyan-100',
      accent: 'text-cyan-400',
      border: 'border-cyan-700',
      card: 'bg-slate-800 shadow-cyan-500/20 shadow-2xl',
      hover: 'hover:bg-slate-700'
    },
    gold: {
      name: 'Gold Mode',
      primary: 'from-amber-500 to-orange-600',
      secondary: 'from-yellow-400 to-amber-600',
      background: 'bg-amber-50',
      surface: 'bg-amber-100',
      text: 'text-amber-900',
      textSecondary: 'text-amber-700',
      accent: 'text-amber-600',
      border: 'border-amber-300',
      card: 'bg-white shadow-amber-200 shadow-xl',
      hover: 'hover:bg-amber-50'
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('everrise-theme');
    if (savedTheme && themes[savedTheme]) {
      setTheme(savedTheme);
    }
  }, []);

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('everrise-theme', newTheme);
  };

  const value = {
    theme,
    themes,
    currentTheme: themes[theme],
    changeTheme
  };

  return (
    <ThemeContext.Provider value={value}>
      <div className={`min-h-screen transition-all duration-500 ${themes[theme].background} ${themes[theme].text}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};