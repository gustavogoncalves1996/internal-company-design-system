import React from 'react';
import styles from './Steps.module.css';
import { cn } from '../../../utils/cn';

export interface StepItem {
  label: string;
  description?: string;
}

export interface StepsProps {
  items: StepItem[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md';
  className?: string;
}

export const Steps: React.FC<StepsProps> = ({
  items,
  currentStep,
  orientation = 'horizontal',
  size = 'md',
  className,
}) => (
  <nav aria-label="Progresso" className={cn(styles.steps, styles[orientation], styles[size], className)}>
    <ol className={styles.list}>
      {items.map((item, i) => {
        const status = i < currentStep ? 'completed' : i === currentStep ? 'active' : 'pending';
        return (
          <li
            key={i}
            className={cn(styles.item, styles[status])}
            aria-current={status === 'active' ? 'step' : undefined}
          >
            <span className={styles.indicator}>
              {status === 'completed' ? (
                <svg viewBox="0 0 16 16" fill="currentColor" className={styles.check} aria-hidden="true">
                  <path d="M12.207 4.793a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L6.5 9.086l4.293-4.293a1 1 0 0 1 1.414 0z" />
                </svg>
              ) : (
                <span>{i + 1}</span>
              )}
            </span>
            <span className={styles.content}>
              <span className={styles.label}>{item.label}</span>
              {item.description && <span className={styles.description}>{item.description}</span>}
            </span>
            {i < items.length - 1 && <span className={styles.connector} aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  </nav>
);
