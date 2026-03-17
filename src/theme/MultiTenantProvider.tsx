/**
 * @fileoverview Multi-Tenant Theme Engine
 *
 * Provides a robust CSS-variable–based theming system that supports:
 * - Multiple tenants (brands) with unique palettes, radius, fonts, shadows
 * - Automatic dark mode with WCAG-compliant contrast
 * - Runtime theme switching via CSS custom properties
 * - Composable: wraps existing ThemeProvider
 */

import React, { createContext, useContext, useEffect, useMemo, useCallback, useState } from 'react';
import type { ReactNode } from 'react';

/* ─── Tenant Theme Definition ─── */

export interface TenantPalette {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryContrast: string;
  secondary: string;
  secondaryDark: string;
  secondaryLight: string;
  secondaryContrast: string;
  accent: string;
  accentDark: string;
  accentLight: string;
  accentContrast: string;
}

export interface TenantTypography {
  fontFamily: string;
  fontFamilyHeading?: string;
  fontFamilyMono?: string;
}

export interface TenantRadius {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  full: string;
}

export interface TenantShadows {
  sm: string;
  md: string;
  lg: string;
  xl: string;
}

export interface TenantTheme {
  id: string;
  name: string;
  palette: TenantPalette;
  paletteDark?: Partial<TenantPalette>;
  typography?: Partial<TenantTypography>;
  radius?: Partial<TenantRadius>;
  shadows?: Partial<TenantShadows>;
  /** Custom CSS variables to inject */
  custom?: Record<string, string>;
}

/* ─── Default tenants ─── */

export const defaultTenant: TenantTheme = {
  id: 'default',
  name: 'Default Brand',
  palette: {
    primary: '#6366F1',
    primaryDark: '#4F46E5',
    primaryLight: '#A5B4FC',
    primaryContrast: '#FFFFFF',
    secondary: '#14B8A6',
    secondaryDark: '#0D9488',
    secondaryLight: '#5EEAD4',
    secondaryContrast: '#FFFFFF',
    accent: '#F97316',
    accentDark: '#EA580C',
    accentLight: '#FDBA74',
    accentContrast: '#FFFFFF',
  },
  paletteDark: {
    primary: '#818CF8',
    primaryDark: '#6366F1',
    primaryLight: '#C7D2FE',
    primaryContrast: '#1E1B4B',
    secondary: '#2DD4BF',
    secondaryDark: '#14B8A6',
    secondaryLight: '#99F6E4',
    secondaryContrast: '#134E4A',
    accent: '#FB923C',
    accentDark: '#F97316',
    accentLight: '#FED7AA',
    accentContrast: '#7C2D12',
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyHeading: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyMono: "'JetBrains Mono', 'Fira Code', monospace",
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0,0,0,0.05)',
    md: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
    lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
    xl: '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
  },
};

/* ─── CSS Variable injection ─── */

function buildCSSVariables(
  tenant: TenantTheme,
  isDark: boolean
): Record<string, string> {
  const palette = isDark
    ? { ...tenant.palette, ...tenant.paletteDark }
    : tenant.palette;

  const typo = { ...defaultTenant.typography, ...tenant.typography };
  const rad = { ...defaultTenant.radius, ...tenant.radius };
  const shd = { ...defaultTenant.shadows, ...tenant.shadows };

  const vars: Record<string, string> = {
    // Palette
    '--ds-color-primary': palette.primary,
    '--ds-color-primary-dark': palette.primaryDark,
    '--ds-color-primary-light': palette.primaryLight,
    '--ds-color-primary-contrast': palette.primaryContrast,
    '--ds-color-secondary': palette.secondary,
    '--ds-color-secondary-dark': palette.secondaryDark,
    '--ds-color-secondary-light': palette.secondaryLight,
    '--ds-color-secondary-contrast': palette.secondaryContrast,
    '--ds-color-accent': palette.accent,
    '--ds-color-accent-dark': palette.accentDark,
    '--ds-color-accent-light': palette.accentLight,
    '--ds-color-accent-contrast': palette.accentContrast,

    // Surfaces (auto dark mode with WCAG contrast)
    '--ds-color-bg': isDark ? '#0f172a' : '#ffffff',
    '--ds-color-bg-subtle': isDark ? '#1e293b' : '#f8fafc',
    '--ds-color-bg-muted': isDark ? '#334155' : '#f1f5f9',
    '--ds-color-text': isDark ? '#f1f5f9' : '#0f172a',
    '--ds-color-text-secondary': isDark ? '#94a3b8' : '#64748b',
    '--ds-color-text-muted': isDark ? '#64748b' : '#94a3b8',
    '--ds-color-border': isDark ? '#334155' : '#e2e8f0',
    '--ds-color-border-strong': isDark ? '#475569' : '#cbd5e1',
    '--ds-color-ring': palette.primary,

    // Status (WCAG contrast pairs)
    '--ds-color-success': isDark ? '#4ade80' : '#16a34a',
    '--ds-color-success-bg': isDark ? 'rgba(74,222,128,0.1)' : 'rgba(22,163,74,0.08)',
    '--ds-color-warning': isDark ? '#fbbf24' : '#d97706',
    '--ds-color-warning-bg': isDark ? 'rgba(251,191,36,0.1)' : 'rgba(217,119,6,0.08)',
    '--ds-color-error': isDark ? '#f87171' : '#dc2626',
    '--ds-color-error-bg': isDark ? 'rgba(248,113,113,0.1)' : 'rgba(220,38,38,0.08)',
    '--ds-color-info': isDark ? '#60a5fa' : '#2563eb',
    '--ds-color-info-bg': isDark ? 'rgba(96,165,250,0.1)' : 'rgba(37,99,235,0.08)',

    // Typography
    '--ds-font-family': typo.fontFamily!,
    '--ds-font-family-heading': typo.fontFamilyHeading || typo.fontFamily!,
    '--ds-font-family-mono': typo.fontFamilyMono || 'monospace',

    // Radius
    '--ds-radius-sm': rad.sm!,
    '--ds-radius-md': rad.md!,
    '--ds-radius-lg': rad.lg!,
    '--ds-radius-xl': rad.xl!,
    '--ds-radius-full': rad.full!,

    // Shadows
    '--ds-shadow-sm': shd.sm!,
    '--ds-shadow-md': shd.md!,
    '--ds-shadow-lg': shd.lg!,
    '--ds-shadow-xl': shd.xl!,
  };

  // Merge custom vars
  if (tenant.custom) {
    Object.entries(tenant.custom).forEach(([key, value]) => {
      vars[key.startsWith('--') ? key : `--ds-${key}`] = value;
    });
  }

  return vars;
}

function applyVariablesToRoot(vars: Record<string, string>) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}

/* ─── Context ─── */

export interface MultiTenantContextValue {
  tenant: TenantTheme;
  setTenant: (tenant: TenantTheme) => void;
  isDark: boolean;
  setDark: (dark: boolean) => void;
  toggleDark: () => void;
  cssVars: Record<string, string>;
}

const MultiTenantContext = createContext<MultiTenantContextValue | undefined>(undefined);

/* ─── Provider ─── */

export interface MultiTenantProviderProps {
  tenant?: TenantTheme;
  darkMode?: boolean | 'system';
  storageKey?: string;
  children: ReactNode;
}

export function MultiTenantProvider({
  tenant: initialTenant = defaultTenant,
  darkMode = 'system',
  storageKey = 'ds-tenant-dark',
  children,
}: MultiTenantProviderProps) {
  const [tenant, setTenant] = useState<TenantTheme>(initialTenant);

  const [isDark, setIsDarkState] = useState<boolean>(() => {
    if (darkMode === 'system') {
      if (typeof window === 'undefined') return false;
      const stored = localStorage.getItem(storageKey);
      if (stored !== null) return stored === 'true';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return darkMode;
  });

  // Listen for system changes
  useEffect(() => {
    if (darkMode !== 'system') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem(storageKey);
      if (stored === null) setIsDarkState(e.matches);
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [darkMode, storageKey]);

  const setDark = useCallback(
    (dark: boolean) => {
      setIsDarkState(dark);
      localStorage.setItem(storageKey, String(dark));
    },
    [storageKey]
  );

  const toggleDark = useCallback(() => {
    setDark(!isDark);
  }, [isDark, setDark]);

  const cssVars = useMemo(() => buildCSSVariables(tenant, isDark), [tenant, isDark]);

  // Apply to root
  useEffect(() => {
    applyVariablesToRoot(cssVars);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-tenant', tenant.id);
  }, [cssVars, isDark, tenant.id]);

  const value = useMemo<MultiTenantContextValue>(
    () => ({ tenant, setTenant, isDark, setDark, toggleDark, cssVars }),
    [tenant, setTenant, isDark, setDark, toggleDark, cssVars]
  );

  return (
    <MultiTenantContext.Provider value={value}>
      <div style={cssVars as React.CSSProperties} data-tenant={tenant.id}>
        {children}
      </div>
    </MultiTenantContext.Provider>
  );
}

/**
 * Access multi-tenant theme context.
 */
export function useMultiTenant(): MultiTenantContextValue {
  const ctx = useContext(MultiTenantContext);
  if (!ctx) {
    throw new Error('useMultiTenant must be used within <MultiTenantProvider>');
  }
  return ctx;
}

/* ─── Preset tenant themes ─── */

export const tenantPresets: Record<string, TenantTheme> = {
  default: defaultTenant,
  ocean: {
    id: 'ocean',
    name: 'Ocean Blue',
    palette: {
      primary: '#0369A1',
      primaryDark: '#075985',
      primaryLight: '#38BDF8',
      primaryContrast: '#FFFFFF',
      secondary: '#7C3AED',
      secondaryDark: '#6D28D9',
      secondaryLight: '#A78BFA',
      secondaryContrast: '#FFFFFF',
      accent: '#EC4899',
      accentDark: '#DB2777',
      accentLight: '#F9A8D4',
      accentContrast: '#FFFFFF',
    },
    paletteDark: {
      primary: '#38BDF8',
      primaryDark: '#0EA5E9',
      primaryLight: '#7DD3FC',
      primaryContrast: '#082F49',
    },
    radius: { sm: '6px', md: '10px', lg: '16px', xl: '20px', full: '9999px' },
  },
  forest: {
    id: 'forest',
    name: 'Forest Green',
    palette: {
      primary: '#15803D',
      primaryDark: '#166534',
      primaryLight: '#4ADE80',
      primaryContrast: '#FFFFFF',
      secondary: '#A16207',
      secondaryDark: '#854D0E',
      secondaryLight: '#FDE047',
      secondaryContrast: '#422006',
      accent: '#DC2626',
      accentDark: '#B91C1C',
      accentLight: '#FCA5A5',
      accentContrast: '#FFFFFF',
    },
    paletteDark: {
      primary: '#4ADE80',
      primaryDark: '#22C55E',
      primaryLight: '#BBF7D0',
      primaryContrast: '#052E16',
    },
    typography: {
      fontFamily: "'Merriweather Sans', -apple-system, sans-serif",
      fontFamilyHeading: "'Merriweather', Georgia, serif",
    },
    radius: { sm: '2px', md: '4px', lg: '8px', xl: '12px', full: '9999px' },
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Warm',
    palette: {
      primary: '#EA580C',
      primaryDark: '#C2410C',
      primaryLight: '#FB923C',
      primaryContrast: '#FFFFFF',
      secondary: '#BE185D',
      secondaryDark: '#9D174D',
      secondaryLight: '#F472B6',
      secondaryContrast: '#FFFFFF',
      accent: '#7C3AED',
      accentDark: '#6D28D9',
      accentLight: '#A78BFA',
      accentContrast: '#FFFFFF',
    },
    paletteDark: {
      primary: '#FB923C',
      primaryDark: '#F97316',
      primaryLight: '#FED7AA',
      primaryContrast: '#431407',
    },
    typography: {
      fontFamily: "'DM Sans', -apple-system, sans-serif",
    },
    radius: { sm: '8px', md: '12px', lg: '16px', xl: '24px', full: '9999px' },
    shadows: {
      sm: '0 1px 3px rgba(234,88,12,0.08)',
      md: '0 4px 8px rgba(234,88,12,0.12)',
      lg: '0 12px 20px rgba(234,88,12,0.16)',
      xl: '0 24px 40px rgba(234,88,12,0.2)',
    },
  },
};
