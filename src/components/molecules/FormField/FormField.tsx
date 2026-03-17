/**
 * @fileoverview FormField — validation-aware wrapper for form inputs.
 *
 * @description
 * Renders a label, the input (via `children` or render-prop), and shows
 * error / success / helper states. Designed to integrate with
 * React Hook Form but works standalone too — just pass `error` / `touched`.
 *
 * For React Hook Form integration, pair with `useFormContext()`:
 * ```tsx
 * const { register, formState: { errors, touchedFields } } = useFormContext();
 *
 * <FormField
 *   label="Email"
 *   name="email"
 *   error={errors.email?.message}
 *   touched={!!touchedFields.email}
 *   required
 * >
 *   <Input {...register('email')} placeholder="seu@email.com" />
 * </FormField>
 * ```
 */

import React from 'react';
import type { ReactNode, ReactElement } from 'react';
import { cn } from '../../../utils/cn';
import styles from './FormField.module.css';

export interface FormFieldProps {
  /** Field label */
  label: string;
  /** `name` attribute — used for htmlFor link */
  name: string;
  /** Error message string (from Zod, Yup, or custom) */
  error?: string;
  /** Whether the field has been touched/blurred */
  touched?: boolean;
  /** Help text below the input */
  helperText?: string;
  /** Mark as required (shows asterisk) */
  required?: boolean;
  /** Show success state when touched && no error */
  showSuccess?: boolean;
  /** Disable the field visually */
  disabled?: boolean;
  /** Character counter: current / max */
  charCount?: { current: number; max: number };
  /** Input element(s) */
  children: ReactNode;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  error,
  touched = false,
  helperText,
  required = false,
  showSuccess = true,
  disabled = false,
  charCount,
  children,
  className,
}) => {
  const hasError = !!error;
  const isValid = touched && !hasError && showSuccess;

  return (
    <div
      className={cn(
        styles.field,
        hasError && styles.fieldError,
        isValid && styles.fieldValid,
        disabled && styles.fieldDisabled,
        className
      )}
    >
      <label htmlFor={name} className={styles.label}>
        {label}
        {required && <span className={styles.asterisk} aria-hidden>*</span>}
      </label>

      <div className={styles.inputWrapper}>
        {/* Clone children to inject aria attrs when possible */}
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;
          return React.cloneElement(child as ReactElement<Record<string, unknown>>, {
            id: name,
            'aria-invalid': hasError || undefined,
            'aria-describedby': hasError
              ? `${name}-error`
              : helperText
              ? `${name}-helper`
              : undefined,
          });
        })}

        {/* Status icon */}
        {hasError && <span className={styles.statusIcon} aria-hidden>✕</span>}
        {isValid && <span className={cn(styles.statusIcon, styles.successIcon)} aria-hidden>✓</span>}
      </div>

      {/* Bottom row: error/helper on left, char count on right */}
      <div className={styles.bottomRow}>
        <div>
          {hasError && (
            <p id={`${name}-error`} className={styles.error} role="alert">
              {error}
            </p>
          )}
          {!hasError && helperText && (
            <p id={`${name}-helper`} className={styles.helper}>
              {helperText}
            </p>
          )}
        </div>
        {charCount && (
          <span
            className={cn(
              styles.charCount,
              charCount.current > charCount.max && styles.charCountOver
            )}
          >
            {charCount.current}/{charCount.max}
          </span>
        )}
      </div>
    </div>
  );
};

FormField.displayName = 'FormField';
