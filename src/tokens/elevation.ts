/**
 * @fileoverview Extended elevation & semantic token system.
 *
 * @description
 * Provides a luxury elevation scale (6 levels + ring focus) for visual hierarchy,
 * and a semantic color helper map applied via CSS custom properties.
 * These supplement the base tokens in `base.ts`.
 */

import type { ShadowTokens } from './types';

/* ── Elevation Scale ─── */

export interface ElevationTokens {
  /** Flat — no elevation (inputs, inline elements) */
  0: string;
  /** Subtle — slight lift (cards at rest) */
  1: string;
  /** Low — resting cards, buttons */
  2: string;
  /** Medium — dropdowns, popovers */
  3: string;
  /** High — modals, drawers */
  4: string;
  /** Highest — toasts, tooltips, top-level overlays */
  5: string;
  /** Focus ring glow */
  ring: string;
}

export const elevation: ElevationTokens = {
  0: 'none',
  1: '0 1px 2px rgba(0,0,0,.04), 0 1px 3px rgba(0,0,0,.06)',
  2: '0 2px 4px rgba(0,0,0,.04), 0 4px 8px rgba(0,0,0,.06)',
  3: '0 4px 8px rgba(0,0,0,.05), 0 8px 24px rgba(0,0,0,.08)',
  4: '0 8px 16px rgba(0,0,0,.06), 0 16px 48px rgba(0,0,0,.12)',
  5: '0 12px 24px rgba(0,0,0,.08), 0 24px 64px rgba(0,0,0,.16)',
  ring: '0 0 0 3px rgba(99,102,241,.35)',
};

/* ── Semantic Feedback Colors ─── */

export interface SemanticFeedbackPalette {
  bg: string;
  bgSubtle: string;
  border: string;
  text: string;
  icon: string;
}

export interface SemanticFeedbackTokens {
  success: SemanticFeedbackPalette;
  error: SemanticFeedbackPalette;
  warning: SemanticFeedbackPalette;
  info: SemanticFeedbackPalette;
}

export const semanticFeedback: SemanticFeedbackTokens = {
  success: {
    bg: '#16a34a',
    bgSubtle: '#dcfce7',
    border: '#86efac',
    text: '#166534',
    icon: '#22c55e',
  },
  error: {
    bg: '#dc2626',
    bgSubtle: '#fee2e2',
    border: '#fca5a5',
    text: '#991b1b',
    icon: '#ef4444',
  },
  warning: {
    bg: '#f59e0b',
    bgSubtle: '#fef9c3',
    border: '#fde68a',
    text: '#854d0e',
    icon: '#f59e0b',
  },
  info: {
    bg: '#6366f1',
    bgSubtle: '#e0e7ff',
    border: '#a5b4fc',
    text: '#3730a3',
    icon: '#818cf8',
  },
};

/* ── Typography Scale (modern, applied via CSS vars) ─── */

export interface TypeScaleEntry {
  fontSize: string;
  lineHeight: string;
  letterSpacing: string;
  fontWeight: number;
}

export interface TypeScale {
  'display-2xl': TypeScaleEntry;
  'display-xl': TypeScaleEntry;
  'display-lg': TypeScaleEntry;
  'display-md': TypeScaleEntry;
  'display-sm': TypeScaleEntry;
  'display-xs': TypeScaleEntry;
  'text-xl': TypeScaleEntry;
  'text-lg': TypeScaleEntry;
  'text-md': TypeScaleEntry;
  'text-sm': TypeScaleEntry;
  'text-xs': TypeScaleEntry;
}

export const typeScale: TypeScale = {
  'display-2xl': { fontSize: '4.5rem', lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: 700 },
  'display-xl': { fontSize: '3.75rem', lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: 700 },
  'display-lg': { fontSize: '3rem', lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: 700 },
  'display-md': { fontSize: '2.25rem', lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: 600 },
  'display-sm': { fontSize: '1.875rem', lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: 600 },
  'display-xs': { fontSize: '1.5rem', lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: 600 },
  'text-xl': { fontSize: '1.25rem', lineHeight: '1.5', letterSpacing: '0', fontWeight: 400 },
  'text-lg': { fontSize: '1.125rem', lineHeight: '1.55', letterSpacing: '0', fontWeight: 400 },
  'text-md': { fontSize: '1rem', lineHeight: '1.5', letterSpacing: '0', fontWeight: 400 },
  'text-sm': { fontSize: '0.875rem', lineHeight: '1.45', letterSpacing: '0', fontWeight: 400 },
  'text-xs': { fontSize: '0.75rem', lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: 400 },
};
