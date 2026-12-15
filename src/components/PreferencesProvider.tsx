'use client';

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';
import { UiLang } from '@/types/course';
import { getStoredString, setStoredString } from '@/lib/storage';

const STORAGE_KEY_LANG = 'kuliah_ui_lang_v1';
const STORAGE_KEY_THEME = 'kuliah_theme_v1';
const PREFS_EVENT = 'kuliah-prefs-change';

function subscribePrefs(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(PREFS_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(PREFS_EVENT, callback);
  };
}

function getLangSnapshot(): UiLang {
  const saved = getStoredString(STORAGE_KEY_LANG, 'ar');
  return saved === 'id' ? 'id' : 'ar';
}

function getLangServerSnapshot(): UiLang {
  return 'ar';
}

function getThemeSnapshot(): boolean {
  const saved = getStoredString(STORAGE_KEY_THEME, '');
  if (saved === 'dark') return true;
  if (saved === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getThemeServerSnapshot(): boolean {
  return false;
}

interface PreferencesContextValue {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  lang: 'ar',
  setLang: () => {},
  isDark: false,
  toggleTheme: () => {},
});

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribePrefs, getLangSnapshot, getLangServerSnapshot);
  const isDark = useSyncExternalStore(subscribePrefs, getThemeSnapshot, getThemeServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const setLang = useCallback((next: UiLang) => {
    setStoredString(STORAGE_KEY_LANG, next);
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    setStoredString(STORAGE_KEY_THEME, current ? 'light' : 'dark');
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  return (
    <PreferencesContext.Provider value={{ lang, setLang, isDark, toggleTheme }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
