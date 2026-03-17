import React from 'react';
import styles from './Spinner.module.css';
import { cn } from '../../../utils/cn';

export interface SpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'white' | 'current';
  label?: string;
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'primary',
  label = 'Carregando…',
  className,
}) => (
  <span
    role="status"
    aria-label={label}
    className={cn(styles.spinner, styles[`size-${size}`], styles[color], className)}
  >
    <svg viewBox="0 0 24 24" fill="none" className={styles.svg} aria-hidden="true">
      <circle
        cx="12" cy="12" r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        className={styles.track}
      />
      <circle
        cx="12" cy="12" r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="60 200"
        className={styles.arc}
      />
    </svg>
  </span>
);
