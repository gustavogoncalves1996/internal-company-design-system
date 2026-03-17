import React from 'react';
import styles from './Statistic.module.css';
import { cn } from '../../../utils/cn';

export interface StatisticProps {
  label: string;
  value: string | number;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  trend?: { value: number; direction: 'up' | 'down' };
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Statistic: React.FC<StatisticProps> = ({
  label,
  value,
  prefix,
  suffix,
  trend,
  size = 'md',
  className,
}) => (
  <div className={cn(styles.statistic, styles[size], className)}>
    <span className={styles.label}>{label}</span>
    <span className={styles.valueRow}>
      {prefix && <span className={styles.prefix}>{prefix}</span>}
      <span className={styles.value}>{value}</span>
      {suffix && <span className={styles.suffix}>{suffix}</span>}
    </span>
    {trend && (
      <span className={cn(styles.trend, styles[`trend-${trend.direction}`])}>
        {trend.direction === 'up' ? '↑' : '↓'} {Math.abs(trend.value)}%
      </span>
    )}
  </div>
);
