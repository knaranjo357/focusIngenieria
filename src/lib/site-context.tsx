import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Locale = 'es' | 'en';
export type Theme = 'light' | 'dark';

type SiteContextValue = {
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('focus-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export function SiteProvider({ initialLocale, children }: { initialLocale: Locale; children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    window.localStorage.setItem('focus-theme', theme);

    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    themeMeta?.setAttribute('content', theme === 'dark' ? '#050505' : '#f7f7f5');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = initialLocale === 'es' ? 'es-CO' : 'en';
  }, [initialLocale]);

  const setLocale = (nextLocale: Locale) => {
    if (nextLocale === initialLocale) return;

    const currentPath = window.location.pathname;
    const pathWithoutEnglishPrefix = currentPath.replace(/^\/en(?=\/|$)/, '') || '/';
    const nextPath = nextLocale === 'en'
      ? `/en${pathWithoutEnglishPrefix === '/' ? '' : pathWithoutEnglishPrefix}`
      : pathWithoutEnglishPrefix;

    window.location.assign(`${nextPath}${window.location.search}${window.location.hash}`);
  };

  const value: SiteContextValue = {
    locale: initialLocale,
    theme,
    setLocale,
    setTheme,
    toggleTheme: () => setTheme((current) => current === 'light' ? 'dark' : 'light'),
  };

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error('useSite must be used inside SiteProvider');
  return context;
}
