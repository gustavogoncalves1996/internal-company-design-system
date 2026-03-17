/**
 * @fileoverview Heading — polymorphic heading component (h1–h6).
 *
 * @description
 * Renders the correct heading level via the `as` prop while allowing
 * independent visual sizing via `size`. Integrates with the type scale.
 *
 * @example
 * ```tsx
 * <Heading as="h1" size="display-lg">Welcome</Heading>
 * <Heading as="h2" size="display-sm" weight="medium">Section</Heading>
 * ```
 */

import React, { forwardRef } from 'react';
import type { HTMLAttributes, ElementType } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Heading.module.css';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingSize =
  | 'display-2xl' | 'display-xl' | 'display-lg' | 'display-md'
  | 'display-sm' | 'display-xs';
export type HeadingWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
export type HeadingAlign = 'left' | 'center' | 'right';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic level @default 'h2' */
  as?: HeadingLevel;
  /** Visual size @default 'display-md' */
  size?: HeadingSize;
  /** Font weight override */
  weight?: HeadingWeight;
  /** Text alignment */
  align?: HeadingAlign;
  /** Truncate to N lines */
  truncate?: number;
  /** Color override via CSS var name */
  color?: string;
}

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      as: Tag = 'h2',
      size = 'display-md',
      weight,
      align,
      truncate,
      color,
      className,
      style,
      children,
      ...rest
    },
    ref
  ) => (
    <Tag
      ref={ref}
      className={cn(
        styles.heading,
        styles[size],
        weight && styles[`weight-${weight}`],
        align && styles[`align-${align}`],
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

Heading.displayName = 'Heading';
