/**
 * @fileoverview Theme context and provider for the Design System.
 * Allows runtime theme switching (light/dark/custom) and provides
 * typed access to all design tokens via React Context.
 *
 * @example
 * ```tsx
 * import { ThemeProvider } from '@company/design-system';
 *
 * function App() {
 *   return (
 *     <ThemeProvider defaultTheme="light">
 *       <YourApp />
 *     </ThemeProvider>
 *   );
 * }
 * ```
 */

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from 'react';
import type { ReactNode } from 'react';
import type { DesignTokens, ColorTokens } from '../tokens/types';
import { lightColors } from '../tokens/colors-light';
import { darkColors } from '../tokens/colors-dark';
import {
  spacing,
  radius,
  shadows,
  breakpoints,
  zIndex,
  transitions,
  typography,
} from '../tokens/base';

/* ─── Types ─── */

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeOverride {
  colors?: Partial<ColorTokens>;
}

export interface ThemeContextValue {
  /** Current resolved theme mode (never 'system') */
  mode: 'light' | 'dark';
  /** The user-selected preference including 'system' */
  preference: ThemeMode;
  /** Full design tokens for the active theme */
  tokens: DesignTokens;
  /** Switch to a specific theme mode */
  setTheme: (mode: ThemeMode) => void;
  /** Toggle between light and dark */
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/* ─── Helpers ─── */

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function resolveMode(preference: ThemeMode): 'light' | 'dark' {
  return preference === 'system' ? getSystemTheme() : preference;
}

function buildTokens(mode: 'light' | 'dark', overrides?: ThemeOverride): DesignTokens {
  const baseColors = mode === 'light' ? lightColors : darkColors;
  const mergedColors: ColorTokens = overrides?.colors
    ? {
        semantic: { ...baseColors.semantic, ...overrides.colors.semantic },
        surface: { ...baseColors.surface, ...overrides.colors.surface },
      }
    : baseColors;

  return {
    colors: mergedColors,
    typography,
    spacing,
    radius,
    shadows,
    breakpoints,
    zIndex,
    transitions,
  };
}

/* ─── Provider ─── */

export interface ThemeProviderProps {
  /** Initial theme mode. Default: 'system' */
  defaultTheme?: ThemeMode;
  /** Optional token overrides applied on top of the resolved theme */
  overrides?: ThemeOverride;
  /** Store preference in localStorage key */
  storageKey?: string;
  children: ReactNode;
}

export function ThemeProvider({
  defaultTheme = 'system',
  overrides,
  storageKey = 'ds-theme',
  children,
}: ThemeProviderProps) {
  const [preference, setPreference] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return defaultTheme;
    return (localStorage.getItem(storageKey) as ThemeMode) || defaultTheme;
  });

  const mode = resolveMode(preference);

  // Listen for system theme changes when preference is 'system'
  useEffect(() => {
    if (preference !== 'system') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => setPreference('system'); // re-trigger render
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [preference]);

  // Persist preference
  useEffect(() => {
    localStorage.setItem(storageKey, preference);
  }, [preference, storageKey]);

  // Apply class to <html> for global CSS
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('ds-light', 'ds-dark');
    root.classList.add(`ds-${mode}`);
    root.setAttribute('data-theme', mode);
  }, [mode]);

  const setTheme = useCallback((m: ThemeMode) => setPreference(m), []);
  const toggleTheme = useCallback(
    () => setPreference((prev) => (resolveMode(prev) === 'light' ? 'dark' : 'light')),
    []
  );

  const tokens = useMemo(() => buildTokens(mode, overrides), [mode, overrides]);

  const value = useMemo<ThemeContextValue>(
    () => ({ mode, preference, tokens, setTheme, toggleTheme }),
    [mode, preference, tokens, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Hook to access the current theme and design tokens.
 *
 * @example
 * ```tsx
 * const { tokens, mode, toggleTheme } = useTheme();
 * ```
 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }
  return ctx;
}
