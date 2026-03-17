import React from 'react';
import styles from './FormControl.module.css';
import { cn } from '../../../utils/cn';

export interface FormControlProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  children: React.ReactNode;
  className?: string;
}

export const FormControl: React.FC<FormControlProps> = ({
  label,
  htmlFor,
  required = false,
  error,
  helperText,
  children,
  className,
}) => {
  const describedBy: string[] = [];
  if (error) describedBy.push(`${htmlFor}-error`);
  if (helperText && !error) describedBy.push(`${htmlFor}-helper`);

  return (
    <div className={cn(styles.formControl, error && styles.hasError, className)}>
      {label && (
        <label htmlFor={htmlFor} className={styles.label}>
          {label}
          {required && <span className={styles.required} aria-hidden="true"> *</span>}
        </label>
      )}

      <div className={styles.inputWrapper}>
        {React.isValidElement(children)
          ? React.cloneElement(children as React.ReactElement<any>, {
              id: htmlFor,
              'aria-invalid': !!error || undefined,
              'aria-describedby': describedBy.length ? describedBy.join(' ') : undefined,
            })
          : children}
      </div>

      {error && (
        <p id={`${htmlFor}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}

      {helperText && !error && (
        <p id={`${htmlFor}-helper`} className={styles.helper}>
          {helperText}
        </p>
      )}
    </div>
  );
};
