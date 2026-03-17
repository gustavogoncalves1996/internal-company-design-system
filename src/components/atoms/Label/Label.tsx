/**
 * @fileoverview Label — semantic form label with required indicator.
 * @example
 * ```tsx
 * <Label htmlFor="email" required>E-mail</Label>
 * ```
 */
import React from 'react';
import type { LabelHTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Label.module.css';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Label: React.FC<LabelProps> = ({
  required = false,
  disabled = false,
  size = 'md',
  className,
  children,
  ...rest
}) => (
  <label
    className={cn(styles.label, styles[`size-${size}`], disabled && styles.disabled, className)}
    {...rest}
  >
    {children}
    {required && <span className={styles.asterisk} aria-hidden>*</span>}
  </label>
);

Label.displayName = 'Label';
