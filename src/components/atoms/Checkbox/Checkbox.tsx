/**
 * @fileoverview Checkbox component — accessible toggle control.
 *
 * @props
 * | Prop          | Type       | Default | Description                    |
 * |---------------|------------|---------|--------------------------------|
 * | label         | string     | —       | Label text                     |
 * | checked       | boolean    | —       | Controlled checked state       |
 * | defaultChecked| boolean    | false   | Uncontrolled initial state     |
 * | indeterminate | boolean    | false   | Indeterminate visual state     |
 * | error         | string     | —       | Error message                  |
 * | size          | 'sm'\|'md'\|'lg' | 'md' | Checkbox size             |
 *
 * @example
 * ```tsx
 * <Checkbox label="I agree to the terms" />
 * <Checkbox label="Select all" indeterminate />
 * ```
 */

import React, { forwardRef, useRef, useEffect } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Checkbox.module.css';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  label?: string;
  error?: string;
  indeterminate?: boolean;
  size?: CheckboxSize;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, indeterminate = false, size = 'md', className, ...rest }, ref) => {
    const internalRef = useRef<HTMLInputElement>(null);
    const resolvedRef = (ref as React.RefObject<HTMLInputElement>) || internalRef;

    useEffect(() => {
      if (resolvedRef && 'current' in resolvedRef && resolvedRef.current) {
        resolvedRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate, resolvedRef]);

    return (
      <label className={cn(styles.wrapper, styles[`size-${size}`], className)}>
        <input
          ref={resolvedRef}
          type="checkbox"
          className={styles.input}
          aria-invalid={!!error || undefined}
          {...rest}
        />
        <span className={cn(styles.control, error && styles.error)} aria-hidden="true">
          <svg className={styles.checkIcon} viewBox="0 0 12 12" fill="none">
            {indeterminate ? (
              <line x1="2" y1="6" x2="10" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <polyline points="2,6 5,9 10,3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            )}
          </svg>
        </span>
        {label && <span className={styles.label}>{label}</span>}
        {error && <span className={styles.errorText}>{error}</span>}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
