import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type AppColors = {
  background: string;
  card: string;
  elevatedCard: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  tabBar: string;
  danger: string;
};

type AppStateValue = {
  isAuthenticated: boolean;
  setAuthenticated: (value: boolean) => void;
  isDarkMode: boolean;
  setDarkMode: (value: boolean) => void;
  pushNotifications: boolean;
  setPushNotifications: (value: boolean) => void;
  colors: AppColors;
};

const lightColors: AppColors = {
  background: '#EDF4FF',
  card: '#FFFFFF',
  elevatedCard: '#F4F8FF',
  text: '#0F172A',
  mutedText: '#475569',
  border: '#D7E5FF',
  primary: '#0B6DFF',
  tabBar: '#F8FBFF',
  danger: '#D92D20',
};

const darkColors: AppColors = {
  background: '#0D1320',
  card: '#182237',
  elevatedCard: '#121B2E',
  text: '#EAF1FF',
  mutedText: '#AABAD7',
  border: '#293A5B',
  primary: '#2D8BFF',
  tabBar: '#121A2C',
  danger: '#FF6B6B',
};

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [isDarkMode, setDarkMode] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const value = useMemo<AppStateValue>(() => {
    return {
      isAuthenticated,
      setAuthenticated,
      isDarkMode,
      setDarkMode,
      pushNotifications,
      setPushNotifications,
      colors: lightColors,
    };
  }, [isAuthenticated, isDarkMode, pushNotifications]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);

  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }

  return context;
}
