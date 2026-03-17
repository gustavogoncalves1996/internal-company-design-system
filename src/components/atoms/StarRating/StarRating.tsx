import React from 'react';
import styles from './StarRating.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface StarRatingProps {
  /** Current rating value (0 – 5, supports halves e.g. 3.5) */
  value: number;
  /** Maximum stars @default 5 */
  max?: number;
  /** Size variant @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Show numeric label beside stars, e.g. "4.5" @default false */
  showValue?: boolean;
  /** Number of reviews, shown as "(123)" */
  reviewCount?: number;
  /** If true, stars are clickable and invoke `onChange` */
  interactive?: boolean;
  /** Callback when a star is clicked (1-indexed) */
  onChange?: (rating: number) => void;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `StarRating` – Displays 1-5 star rating with optional interactivity.
 * Supports half-star display, numeric label, and review count.
 *
 * @example
 * ```tsx
 * <StarRating value={4.5} showValue reviewCount={128} />
 * <StarRating value={rating} interactive onChange={setRating} />
 * ```
 */
export const StarRating: React.FC<StarRatingProps> = ({
  value,
  max = 5,
  size = 'md',
  showValue = false,
  reviewCount,
  interactive = false,
  onChange,
  className,
}) => {
  const clampedValue = Math.max(0, Math.min(value, max));

  const handleClick = (star: number) => {
    if (interactive && onChange) onChange(star);
  };

  const handleKeyDown = (e: React.KeyboardEvent, star: number) => {
    if (interactive && onChange && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onChange(star);
    }
  };

  return (
    <div
      className={cn(styles.wrapper, styles[`size_${size}`], className)}
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={`Rating: ${clampedValue} out of ${max} stars`}
    >
      <div className={styles.stars}>
        {Array.from({ length: max }).map((_, i) => {
          const starIndex = i + 1;
          const fillPercentage = Math.max(0, Math.min(1, clampedValue - i)) * 100;

          return (
            <span
              key={i}
              className={cn(styles.star, interactive && styles.starInteractive)}
              onClick={() => handleClick(starIndex)}
              onKeyDown={(e) => handleKeyDown(e, starIndex)}
              role={interactive ? 'radio' : undefined}
              aria-checked={interactive ? starIndex <= clampedValue : undefined}
              aria-label={interactive ? `${starIndex} star${starIndex > 1 ? 's' : ''}` : undefined}
              tabIndex={interactive ? 0 : undefined}
            >
              <svg viewBox="0 0 20 20" className={styles.starSvg} aria-hidden="true">
                <defs>
                  <linearGradient id={`star-fill-${i}-${Math.round(fillPercentage)}`}>
                    <stop offset={`${fillPercentage}%`} stopColor="currentColor" />
                    <stop offset={`${fillPercentage}%`} stopColor="transparent" />
                  </linearGradient>
                </defs>
                <path
                  d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.49L10 13.93l-4.94 2.77.94-5.49-4-3.9 5.53-.8L10 1.5z"
                  fill={`url(#star-fill-${i}-${Math.round(fillPercentage)})`}
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          );
        })}
      </div>

      {showValue && <span className={styles.valueLabel}>{clampedValue.toFixed(1)}</span>}
      {reviewCount !== undefined && (
        <span className={styles.reviewCount}>({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
};
