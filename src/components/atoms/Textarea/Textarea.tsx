/**
 * @fileoverview Textarea — multi-line text input.
 *
 * @description
 * Styled multi-line input with label, error, helper text, auto-resize,
 * and character counter. Follows the same API pattern as the Input atom.
 *
 * @example
 * ```tsx
 * <Textarea label="Descrição" rows={4} maxLength={500} showCount />
 * ```
 */

import React, { forwardRef, useId } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Textarea.module.css';

export type TextareaSize = 'sm' | 'md' | 'lg';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  size?: TextareaSize;
  fullWidth?: boolean;
  /** Auto-resize to content */
  autoResize?: boolean;
  /** Show character counter (needs maxLength) */
  showCount?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helperText,
      size = 'md',
      fullWidth = false,
      autoResize = false,
      showCount = false,
      className,
      id: propId,
      maxLength,
      value,
      defaultValue,
      onChange,
      ...rest
    },
    ref
  ) => {
    const autoId = useId();
    const id = propId || autoId;
    const [charCount, setCharCount] = React.useState(
      () => String(value ?? defaultValue ?? '').length
    );

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCharCount(e.target.value.length);
      if (autoResize) {
        e.target.style.height = 'auto';
        e.target.style.height = `${e.target.scrollHeight}px`;
      }
      onChange?.(e);
    };

    return (
      <div className={cn(styles.wrapper, fullWidth && styles.fullWidth, className)}>
        {label && (
          <label htmlFor={id} className={styles.label}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={cn(styles.textarea, styles[`size-${size}`], error && styles.error)}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          {...rest}
        />
        <div className={styles.footer}>
          <div>
            {error && <p id={`${id}-error`} className={styles.errorText} role="alert">{error}</p>}
            {!error && helperText && <p id={`${id}-helper`} className={styles.helperText}>{helperText}</p>}
          </div>
          {showCount && maxLength && (
            <span className={cn(styles.count, charCount > maxLength && styles.countOver)}>
              {charCount}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
