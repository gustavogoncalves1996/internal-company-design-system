import React from 'react';
import styles from './MarketplaceServiceCard.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface MarketplaceServiceCardProps {
  /** Provider avatar URL */
  avatar: string;
  /** Provider name */
  providerName: string;
  /** Provider tagline / specialty */
  providerTitle?: string;
  /** Service title */
  title: string;
  /** Short description */
  description?: string;
  /** Formatted price string, e.g. "R$ 150,00" */
  price: string;
  /** Billing unit, e.g. "por hora", "por projeto" @default 'por hora' */
  priceUnit?: string;
  /** Star rating (0-5) */
  rating?: number;
  /** Number of reviews */
  reviewCount?: number;
  /** Duration / delivery estimate, e.g. "1h", "3 dias" */
  duration?: string;
  /** Category badges */
  badges?: React.ReactNode;
  /** CTA label @default 'Agendar / Reservar' */
  ctaLabel?: string;
  /** CTA click handler */
  onBook?: () => void;
  /** Link URL */
  href?: string;
  /** Is the provider verified? */
  verified?: boolean;
  /** Loading skeleton state */
  loading?: boolean;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const VerifiedBadge: React.FC = () => (
  <span className={styles.verifiedBadge} title="Verificado">
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-label="Verified">
      <circle cx="7" cy="7" r="7" fill="#6366F1" />
      <path d="M4 7l2 2 4-4" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const MiniStars: React.FC<{ value: number }> = ({ value }) => (
  <div className={styles.miniStars} aria-label={`${value} stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
        <path
          d="M6 1l1.5 3 3.3.48-2.4 2.34.57 3.28L6 8.52 3.03 10.1l.57-3.28L1.2 4.48 4.5 4 6 1z"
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
 * `MarketplaceServiceCard` – Service-focused marketplace card.
 *
 * Highlights provider identity (avatar, verified badge), star rating,
 * price per unit, and a "Book" CTA.
 *
 * @example
 * ```tsx
 * <MarketplaceServiceCard
 *   avatar="/maria.jpg"
 *   providerName="Maria Silva"
 *   providerTitle="Designer UX/UI"
 *   verified
 *   title="Consultoria de Design"
 *   description="Revisão completa da interface do seu produto."
 *   price="R$ 250,00"
 *   priceUnit="por hora"
 *   rating={4.8}
 *   reviewCount={64}
 *   duration="1h"
 *   badges={<CategoryBadge label="Consultoria Online" variant="online" />}
 *   onBook={() => bookService(id)}
 * />
 * ```
 */
export const MarketplaceServiceCard: React.FC<MarketplaceServiceCardProps> = ({
  avatar,
  providerName,
  providerTitle,
  title,
  description,
  price,
  priceUnit = 'por hora',
  rating,
  reviewCount,
  duration,
  badges,
  ctaLabel = 'Agendar / Reservar',
  onBook,
  href,
  verified = false,
  loading = false,
  className,
}) => {
  if (loading) {
    return (
      <div className={cn(styles.card, styles.skeleton, className)} aria-busy="true">
        <div className={styles.skeletonHeader}>
          <div className={cn(styles.avatarSkeleton, styles.shimmer)} />
          <div style={{ flex: 1 }}>
            <div className={cn(styles.textSkeleton, styles.shimmer)} style={{ width: '50%' }} />
            <div className={cn(styles.textSkeleton, styles.shimmer)} style={{ width: '70%', marginTop: '0.375rem' }} />
          </div>
        </div>
        <div className={cn(styles.textSkeleton, styles.shimmer)} style={{ width: '80%' }} />
        <div className={cn(styles.textSkeleton, styles.shimmer)} style={{ width: '60%' }} />
        <div className={cn(styles.btnSkeleton, styles.shimmer)} />
      </div>
    );
  }

  const inner = (
    <>
      {/* Provider header */}
      <div className={styles.providerRow}>
        <img className={styles.avatar} src={avatar} alt={providerName} loading="lazy" />
        <div className={styles.providerInfo}>
          <span className={styles.providerName}>
            {providerName}
            {verified && <VerifiedBadge />}
          </span>
          {providerTitle && <span className={styles.providerTitle}>{providerTitle}</span>}
        </div>
      </div>

      {badges && <div className={styles.badgesRow}>{badges}</div>}

      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}

      {/* Rating + duration */}
      <div className={styles.metaRow}>
        {rating !== undefined && (
          <div className={styles.ratingGroup}>
            <MiniStars value={rating} />
            <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
            {reviewCount !== undefined && <span className={styles.reviewCount}>({reviewCount})</span>}
          </div>
        )}
        {duration && (
          <span className={styles.duration}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M7 4v3l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            {duration}
          </span>
        )}
      </div>

      {/* Price + CTA */}
      <div className={styles.footer}>
        <div className={styles.priceBlock}>
          <span className={styles.price}>{price}</span>
          <span className={styles.priceUnit}>{priceUnit}</span>
        </div>
        <button
          type="button"
          className={styles.cta}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onBook?.(); }}
        >
          {ctaLabel}
        </button>
      </div>
    </>
  );

  if (href) {
    return <a href={href} className={cn(styles.card, className)} aria-label={title}>{inner}</a>;
  }
  return <div className={cn(styles.card, className)}>{inner}</div>;
};
