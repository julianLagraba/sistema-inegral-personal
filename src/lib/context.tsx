'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AppState } from './types';
import { DEFAULT_APP_STATE } from './defaultData';

const STORAGE_KEY = 'julian-flow-v1';

interface AppContextType {
  state: AppState;
  setState: (state: AppState) => void;
  updateState: (partial: Partial<AppState>) => void;
  printMode: boolean;
  setPrintMode: (v: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setStateRaw] = useState<AppState>(DEFAULT_APP_STATE);
  const [printMode, setPrintMode] = useState(false);
  const [activeTab, setActiveTab] = useState('itinerario');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<AppState>;
        setStateRaw({ ...DEFAULT_APP_STATE, ...parsed });
      }
    } catch {}
    setLoaded(true);
  }, []);

  const setState = (newState: AppState) => {
    setStateRaw(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  };

  const updateState = (partial: Partial<AppState>) => {
    const newState = { ...state, ...partial };
    setState(newState);
  };

  if (!loaded) return null;

  return (
    <AppContext.Provider value={{ state, setState, updateState, printMode, setPrintMode, activeTab, setActiveTab }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
