/**
 * @fileoverview useCurrency — reactive price formatting based on user locale & currency.
 *
 * @description
 * Wraps `Intl.NumberFormat` in a hook that auto-detects the user's browser
 * locale (or accepts explicit overrides). Returns a `format` function
 * and lets consumers switch currency/locale at runtime.
 *
 * @example
 * ```tsx
 * const { format, setCurrency, setLocale, currency, locale } = useCurrency();
 *
 * format(2999);          // "R$ 29,99" (default BRL/pt-BR)
 * setCurrency('USD');
 * setLocale('en-US');
 * format(2999);          // "$29.99"
 * ```
 */

import { useState, useCallback, useMemo } from 'react';

/* ── Types ─── */

export interface UseCurrencyOptions {
  /** ISO 4217 currency code @default 'BRL' */
  defaultCurrency?: string;
  /** BCP 47 locale @default auto-detect or 'pt-BR' */
  defaultLocale?: string;
  /** If true, amounts are in cents @default true */
  inCents?: boolean;
  /** Min fraction digits @default 2 */
  minimumFractionDigits?: number;
  /** Max fraction digits @default 2 */
  maximumFractionDigits?: number;
}

export interface UseCurrencyReturn {
  /** Format an amount to currency string */
  format: (amount: number) => string;
  /** Current ISO 4217 currency code */
  currency: string;
  /** Current BCP 47 locale */
  locale: string;
  /** Change currency at runtime */
  setCurrency: (currency: string) => void;
  /** Change locale at runtime */
  setLocale: (locale: string) => void;
  /** Get the currency symbol */
  symbol: string;
}

/* ── Helpers ─── */

function detectLocale(): string {
  if (typeof navigator === 'undefined') return 'pt-BR';
  return navigator.language || 'pt-BR';
}

function getCurrencySymbol(currency: string, locale: string): string {
  try {
    const parts = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
    }).formatToParts(0);
    return parts.find((p) => p.type === 'currency')?.value ?? currency;
  } catch {
    return currency;
  }
}

/* ── Hook ─── */

export function useCurrency(options: UseCurrencyOptions = {}): UseCurrencyReturn {
  const {
    defaultCurrency = 'BRL',
    defaultLocale,
    inCents = true,
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
  } = options;

  const [currency, setCurrency] = useState(defaultCurrency);
  const [locale, setLocale] = useState(defaultLocale ?? detectLocale());

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        minimumFractionDigits,
        maximumFractionDigits,
      }),
    [currency, locale, minimumFractionDigits, maximumFractionDigits]
  );

  const format = useCallback(
    (amount: number): string => {
      const value = inCents ? amount / 100 : amount;
      return formatter.format(value);
    },
    [formatter, inCents]
  );

  const symbol = useMemo(() => getCurrencySymbol(currency, locale), [currency, locale]);

  return { format, currency, locale, setCurrency, setLocale, symbol };
}
