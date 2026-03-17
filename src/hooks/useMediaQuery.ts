/**
 * @fileoverview Custom hook for responsive breakpoint detection.
 * Uses the Design System breakpoint tokens.
 *
 * @example
 * ```tsx
 * const isMobile = useMediaQuery('(max-width: 768px)');
 * const isDesktop = useBreakpoint('lg');
 * ```
 */

import { useState, useEffect } from 'react';
import { breakpoints } from '../tokens/base';
import type { BreakpointTokens } from '../tokens/types';

/**
 * Matches a raw CSS media query string.
 * @param query - A valid CSS media query
 * @returns boolean indicating if the query matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener('change', handler);
    setMatches(mql.matches);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/**
 * Check if the viewport is at or above the specified design-token breakpoint.
 * @param bp - A breakpoint key from the token system
 * @returns boolean
 */
export function useBreakpoint(bp: keyof BreakpointTokens): boolean {
  return useMediaQuery(`(min-width: ${breakpoints[bp]})`);
}
