/**
 * @fileoverview Text — versatile typography component for body text.
 *
 * @description
 * Renders `<p>`, `<span>`, `<strong>`, `<em>`, `<small>`, `<label>`, or
 * `<legend>` via the `as` prop. Supports size, weight, color, alignment,
 * and truncation.
 *
 * @example
 * ```tsx
 * <Text size="text-lg" weight="medium">Product description</Text>
 * <Text as="span" size="text-sm" color="var(--ds-color-text-secondary)">Caption</Text>
 * ```
 */

import React, { forwardRef } from 'react';
import type { HTMLAttributes, ElementType } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Text.module.css';

export type TextElement = 'p' | 'span' | 'strong' | 'em' | 'small' | 'label' | 'legend' | 'div';
export type TextSize = 'text-xl' | 'text-lg' | 'text-md' | 'text-sm' | 'text-xs';
export type TextWeight = 'thin' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
export type TextAlign = 'left' | 'center' | 'right' | 'justify';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** HTML element @default 'p' */
  as?: TextElement;
  /** Visual size @default 'text-md' */
  size?: TextSize;
  /** Font weight */
  weight?: TextWeight;
  /** Text alignment */
  align?: TextAlign;
  /** Color override */
  color?: string;
  /** Truncate to N lines */
  truncate?: number;
  /** Muted color variant (secondary text) */
  muted?: boolean;
}

export const Text = forwardRef<HTMLElement, TextProps>(
  (
    {
      as: Tag = 'p',
      size = 'text-md',
      weight,
      align,
      color,
      truncate,
      muted = false,
      className,
      style,
      children,
      ...rest
    },
    ref
  ) => (
    <Tag
      ref={ref as any}
      className={cn(
        styles.text,
        styles[size],
        weight && styles[`weight-${weight}`],
        align && styles[`align-${align}`],
        muted && styles.muted,
        truncate && styles.truncate,
        className
      )}
      style={{
        ...(color ? { color } : {}),
        ...(truncate ? { WebkitLineClamp: truncate } : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
);

Text.displayName = 'Text';
