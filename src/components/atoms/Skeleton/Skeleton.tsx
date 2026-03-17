/**
 * @fileoverview Skeleton loader — animated placeholder for loading content.
 *
 * @props
 * | Prop    | Type                              | Default     | Description                  |
 * |---------|-----------------------------------|-------------|------------------------------|
 * | variant | 'text' \| 'circular' \| 'rectangular' | 'text'   | Shape variant                |
 * | width   | string \| number                  | '100%'      | Width of the skeleton        |
 * | height  | string \| number                  | —           | Height of the skeleton       |
 * | lines   | number                            | 1           | Number of text lines         |
 * | animate | boolean                           | true        | Enable animation             |
 *
 * @example
 * ```tsx
 * <Skeleton variant="text" lines={3} />
 * <Skeleton variant="circular" width={48} height={48} />
 * <Skeleton variant="rectangular" width="100%" height={200} />
 * ```
 */

import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Skeleton.module.css';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';

export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  lines?: number;
  animate?: boolean;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  width = '100%',
  height,
  lines = 1,
  animate = true,
  className,
}) => {
  const style: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={cn(styles.textGroup, className)} role="status" aria-label="Loading">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              styles.skeleton,
              styles.text,
              animate && styles.animate
            )}
            style={{
              ...style,
              width: i === lines - 1 ? '75%' : style.width,
              height: height || undefined,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        styles.skeleton,
        styles[variant],
        animate && styles.animate,
        className
      )}
      style={style}
      role="status"
      aria-label="Loading"
    />
  );
};

Skeleton.displayName = 'Skeleton';
