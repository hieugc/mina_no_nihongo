import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { stopSpeech } from '../../shared/lib/speech';
import { PageRoute } from '../../shared/types/minna';

interface AppPreferencesValue {
  activeRoute: PageRoute;
  navigate: (route: PageRoute) => void;
  isDark: boolean;
  toggleTheme: () => void;
  showFurigana: boolean;
  toggleFurigana: () => void;
  streakDays: number;
  xpTotal: number;
  gainXp: (amount: number) => void;
}

const AppPreferencesContext = createContext<AppPreferencesValue | null>(null);

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('dashboard');
  const [isDark, setIsDark] = useState(false);
  const [showFurigana, setShowFurigana] = useState(true);
  const [streakDays] = useState(19);
  const [xpTotal, setXpTotal] = useState(3860);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const navigate = useCallback((route: PageRoute) => {
    stopSpeech();
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);
  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), []);
  const toggleFurigana = useCallback(() => setShowFurigana((prev) => !prev), []);
  const gainXp = useCallback((amount: number) => setXpTotal((prev) => prev + amount), []);

  return (
    <AppPreferencesContext.Provider
      value={{
        activeRoute,
        navigate,
        isDark,
        toggleTheme,
        showFurigana,
        toggleFurigana,
        streakDays,
        xpTotal,
        gainXp,
      }}
    >
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) throw new Error('useAppPreferences must be used within AppPreferencesProvider');
  return ctx;
}
