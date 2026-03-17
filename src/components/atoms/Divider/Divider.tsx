import React from 'react';
import styles from './Divider.module.css';
import { cn } from '../../../utils/cn';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  variant = 'solid',
  spacing = 'md',
  label,
  className,
}) => {
  if (label && orientation === 'horizontal') {
    return (
      <div
        role="separator"
        aria-orientation={orientation}
        className={cn(
          styles.wrapper,
          styles[orientation],
          styles[`spacing-${spacing}`],
          className,
        )}
      >
        <span className={cn(styles.line, styles[variant])} />
        <span className={styles.label}>{label}</span>
        <span className={cn(styles.line, styles[variant])} />
      </div>
    );
  }

  return (
    <hr
      role="separator"
      aria-orientation={orientation}
      className={cn(
        styles.divider,
        styles[orientation],
        styles[variant],
        styles[`spacing-${spacing}`],
        className,
      )}
    />
  );
};
