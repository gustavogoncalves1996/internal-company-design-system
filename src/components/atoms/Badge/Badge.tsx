/**
 * @fileoverview Badge component — small status/label indicator.
 *
 * @props
 * | Prop    | Type                                                        | Default   | Description          |
 * |---------|-------------------------------------------------------------|-----------|----------------------|
 * | variant | 'default' \| 'primary' \| 'success' \| 'warning' \| 'error' \| 'info' | 'default' | Color variant        |
 * | size    | 'sm' \| 'md' \| 'lg'                                       | 'md'      | Badge size           |
 * | dot     | boolean                                                     | false     | Show dot indicator   |
 * | pill    | boolean                                                     | true      | Rounded pill shape   |
 *
 * @example
 * ```tsx
 * <Badge variant="success">Active</Badge>
 * <Badge variant="error" dot>Offline</Badge>
 * ```
 */

import React from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Badge.module.css';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  pill?: boolean;
  children?: ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'md',
  dot = false,
  pill = true,
  children,
  className,
  ...rest
}) => (
  <span
    className={cn(
      styles.badge,
      styles[`variant-${variant}`],
      styles[`size-${size}`],
      pill && styles.pill,
      className
    )}
    {...rest}
  >
    {dot && <span className={styles.dot} aria-hidden="true" />}
    {children}
  </span>
);

Badge.displayName = 'Badge';
