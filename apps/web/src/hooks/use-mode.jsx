import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const STORAGE_KEY = 'cinema.mode';
const ModeContext = createContext(null);

export function ModeProvider({ children }) {
  const [mode, setModeState] = useState('color');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'color' || saved === 'bw') setModeState(saved);
    } catch (_e) {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch (_e) {}
  }, [mode]);

  const setMode = useCallback((m) => {
    if (m === 'color' || m === 'bw') setModeState(m);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((m) => (m === 'color' ? 'bw' : 'color'));
  }, []);

  return (
    <ModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error('useMode must be used within ModeProvider');
  return ctx;
}