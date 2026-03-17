import React from 'react';
import styles from './ReviewRatingSystem.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface ReviewDistribution {
  /** Star level (5 down to 1) */
  stars: number;
  /** Number of reviews at this level */
  count: number;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  /** Is the reviewer a verified buyer? */
  verified?: boolean;
  /** Helpful votes */
  helpfulCount?: number;
}

export interface ReviewRatingSystemProps {
  /** Overall average rating */
  averageRating: number;
  /** Total number of reviews */
  totalReviews: number;
  /** Distribution breakdown per star (5 entries) */
  distribution: ReviewDistribution[];
  /** List of individual reviews */
  reviews: Review[];
  /** Loading state */
  loading?: boolean;
  /** Called when user clicks "Helpful" on a review */
  onHelpful?: (reviewId: string) => void;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

const MiniStars: React.FC<{ value: number; size?: number }> = ({ value, size = 14 }) => (
  <div className={styles.starsRow} aria-hidden="true">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 14 14">
        <path
          d="M7 1l1.76 3.57 3.93.57-2.85 2.78.67 3.92L7 9.96l-3.51 1.88.67-3.92L1.31 5.14l3.93-.57L7 1z"
          fill={i < Math.round(value) ? '#FBBF24' : '#E5E7EB'}
        />
      </svg>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `ReviewRatingSystem` – Full review section with distribution bars
 * and individual reviews with "Verified Buyer" badges.
 *
 * @example
 * ```tsx
 * <ReviewRatingSystem
 *   averageRating={4.6}
 *   totalReviews={324}
 *   distribution={[
 *     { stars: 5, count: 210 },
 *     { stars: 4, count: 70 },
 *     { stars: 3, count: 25 },
 *     { stars: 2, count: 12 },
 *     { stars: 1, count: 7 },
 *   ]}
 *   reviews={reviews}
 *   onHelpful={(id) => markHelpful(id)}
 * />
 * ```
 */
export const ReviewRatingSystem: React.FC<ReviewRatingSystemProps> = ({
  averageRating,
  totalReviews,
  distribution,
  reviews,
  loading = false,
  onHelpful,
  className,
}) => {
  const maxCount = Math.max(...distribution.map((d) => d.count), 1);

  if (loading) {
    return (
      <div className={cn(styles.section, className)} aria-busy="true">
        <div className={styles.summaryRow}>
          <div className={cn(styles.bigSkeleton, styles.shimmer)} />
          <div style={{ flex: 1 }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={cn(styles.barSkeleton, styles.shimmer)} />
            ))}
          </div>
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className={cn(styles.reviewSkeleton, styles.shimmer)} />
        ))}
      </div>
    );
  }

  return (
    <section className={cn(styles.section, className)} aria-label="Reviews and ratings">
      {/* Summary */}
      <div className={styles.summaryRow}>
        <div className={styles.summaryLeft}>
          <span className={styles.bigRating}>{averageRating.toFixed(1)}</span>
          <MiniStars value={averageRating} size={18} />
          <span className={styles.totalText}>{totalReviews.toLocaleString()} avaliações</span>
        </div>

        <div className={styles.bars}>
          {distribution
            .sort((a, b) => b.stars - a.stars)
            .map((d) => (
              <div key={d.stars} className={styles.barRow}>
                <span className={styles.barLabel}>{d.stars} ★</span>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${(d.count / maxCount) * 100}%` }}
                  />
                </div>
                <span className={styles.barCount}>{d.count}</span>
              </div>
            ))}
        </div>
      </div>

      {/* Reviews list */}
      <div className={styles.reviewList}>
        {reviews.map((r) => (
          <div key={r.id} className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
              {r.avatar && <img className={styles.reviewAvatar} src={r.avatar} alt={r.author} loading="lazy" />}
              <div className={styles.reviewMeta}>
                <span className={styles.reviewAuthor}>
                  {r.author}
                  {r.verified && <span className={styles.verifiedBadge}>✓ Comprador Verificado</span>}
                </span>
                <div className={styles.reviewRatingDate}>
                  <MiniStars value={r.rating} />
                  <span className={styles.reviewDate}>{r.date}</span>
                </div>
              </div>
            </div>
            <p className={styles.reviewComment}>{r.comment}</p>
            {onHelpful && (
              <button
                type="button"
                className={styles.helpfulBtn}
                onClick={() => onHelpful(r.id)}
              >
                👍 Útil{r.helpfulCount ? ` (${r.helpfulCount})` : ''}
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
