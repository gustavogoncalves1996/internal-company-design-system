/**
 * @fileoverview Input component — text input field with label, error, and helper text.
 *
 * @props
 * | Prop        | Type                                         | Default | Description                |
 * |-------------|----------------------------------------------|---------|----------------------------|
 * | label       | string                                       | —       | Input label text           |
 * | error       | string                                       | —       | Error message              |
 * | helperText  | string                                       | —       | Help text below input      |
 * | size        | 'sm' \| 'md' \| 'lg'                         | 'md'    | Input size                 |
 * | leftIcon    | ReactNode                                    | —       | Icon inside left           |
 * | rightIcon   | ReactNode                                    | —       | Icon inside right          |
 * | fullWidth   | boolean                                      | false   | Expand to fill container   |
 *
 * @example
 * ```tsx
 * <Input label="Email" type="email" placeholder="you@email.com" />
 * <Input label="Password" type="password" error="Password is required" />
 * ```
 */

import React, { forwardRef, useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Input.module.css';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  size?: InputSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      size = 'md',
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      id: propId,
      ...rest
    },
    ref
  ) => {
    const autoId = useId();
    const id = propId || autoId;
    const errorId = error ? `${id}-error` : undefined;
    const helperId = helperText ? `${id}-helper` : undefined;

    return (
      <div className={cn(styles.wrapper, fullWidth && styles.fullWidth, className)}>
        {label && (
          <label htmlFor={id} className={styles.label}>
            {label}
          </label>
        )}
        <div
          className={cn(
            styles.inputWrapper,
            styles[`size-${size}`],
            error && styles.error,
            leftIcon && styles.hasLeftIcon,
            rightIcon && styles.hasRightIcon
          )}
        >
          {leftIcon && <span className={styles.leftIcon}>{leftIcon}</span>}
          <input
            ref={ref}
            id={id}
            className={styles.input}
            aria-invalid={!!error || undefined}
            aria-describedby={[errorId, helperId].filter(Boolean).join(' ') || undefined}
            {...rest}
          />
          {rightIcon && <span className={styles.rightIcon}>{rightIcon}</span>}
        </div>
        {error && (
          <p id={errorId} className={styles.errorText} role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helperId} className={styles.helperText}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
