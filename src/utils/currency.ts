/**
 * @fileoverview Currency & price formatting utilities for the Marketplace.
 *
 * Handles multi-currency display, discount calculations, and
 * locale-aware number formatting.
 *
 * @example
 * ```ts
 * formatPrice(2999, { currency: 'BRL', locale: 'pt-BR' })
 * // => "R$ 29,99"
 *
 * formatPrice(4999, { currency: 'USD' })
 * // => "$49.99"
 *
 * getDiscountPercentage(10000, 7500) // => 25
 * ```
 */

export interface PriceFormatOptions {
  /** ISO 4217 currency code. @default 'BRL' */
  currency?: string;
  /** BCP 47 locale string. @default 'pt-BR' */
  locale?: string;
  /**
   * If `true`, the amount is in the smallest currency unit (cents).
   * e.g. 2999 = R$29,99.
   * @default true
   */
  inCents?: boolean;
  /** Minimum fraction digits @default 2 */
  minimumFractionDigits?: number;
  /** Maximum fraction digits @default 2 */
  maximumFractionDigits?: number;
}

/**
 * Format a numeric amount into a locale-aware currency string.
 *
 * @param amount  – raw amount (cents by default)
 * @param options – formatting options
 * @returns formatted string, e.g. "R$ 29,99"
 */
export function formatPrice(
  amount: number,
  options: PriceFormatOptions = {},
): string {
  const {
    currency = 'BRL',
    locale = 'pt-BR',
    inCents = true,
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
  } = options;

  const value = inCents ? amount / 100 : amount;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value);
}

/**
 * Calculate discount percentage between original and sale price.
 *
 * @returns integer percentage (e.g. 25 for 25% off), or 0 if no discount.
 */
export function getDiscountPercentage(
  originalPrice: number,
  salePrice: number,
): number {
  if (originalPrice <= 0 || salePrice >= originalPrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

/**
 * Map of common currency symbols for quick display.
 */
export const currencySymbols: Record<string, string> = {
  BRL: 'R$',
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  ARS: 'AR$',
  CLP: 'CL$',
  COP: 'COL$',
  MXN: 'MX$',
  PEN: 'S/',
};
