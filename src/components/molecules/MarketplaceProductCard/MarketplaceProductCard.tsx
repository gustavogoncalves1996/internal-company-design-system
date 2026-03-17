import React from 'react';
import styles from './MarketplaceProductCard.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface MarketplaceProductCardProps {
  /** Product image URL */
  image: string;
  /** Alt text for the image */
  imageAlt?: string;
  /** Product name */
  title: string;
  /** Formatted sale/current price string, e.g. "R$ 79,90" */
  price: string;
  /** Formatted original price (before discount) */
  originalPrice?: string;
  /** Discount percentage badge, e.g. "-25%" */
  discountBadge?: string;
  /** Stock status indicator */
  stock?: StockStatus;
  /** Custom stock label (overrides default) */
  stockLabel?: string;
  /** Star rating value (0-5) */
  rating?: number;
  /** Number of reviews */
  reviewCount?: number;
  /** Seller / brand name */
  seller?: string;
  /** Category badges rendered above the image */
  badges?: React.ReactNode;
  /** "Add to cart" button label @default 'Adicionar ao Carrinho' */
  ctaLabel?: string;
  /** Called when CTA button is clicked */
  onAddToCart?: () => void;
  /** Link URL for the card (wraps the clickable area) */
  href?: string;
  /** Loading skeleton state */
  loading?: boolean;
  /** Wishlist / favorite toggle */
  favorited?: boolean;
  onToggleFavorite?: () => void;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const defaultStockLabels: Record<StockStatus, string> = {
  'in-stock': 'Em estoque',
  'low-stock': 'Últimas unidades',
  'out-of-stock': 'Esgotado',
};

const HeartIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill={filled ? '#EF4444' : 'none'} aria-hidden="true">
    <path
      d="M10 17s-7-4.35-7-8.5A3.5 3.5 0 0110 5.6a3.5 3.5 0 017 2.9C17 12.65 10 17 10 17z"
      stroke={filled ? '#EF4444' : 'currentColor'}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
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
 * `MarketplaceProductCard` – High-conversion product card for marketplace.
 *
 * Optimised for CRO: prominent image, price with discount badge,
 * stock urgency indicator, star ratings, and primary CTA.
 *
 * @example
 * ```tsx
 * <MarketplaceProductCard
 *   image="/sneakers.jpg"
 *   title="Tênis Runner Pro"
 *   price="R$ 199,90"
 *   originalPrice="R$ 299,90"
 *   discountBadge="-33%"
 *   stock="low-stock"
 *   rating={4.5}
 *   reviewCount={128}
 *   seller="Nike Store"
 *   badges={<><CategoryBadge label="Entrega Grátis" variant="free-shipping" /></>}
 *   onAddToCart={() => addToCart(id)}
 *   href={`/product/${id}`}
 * />
 * ```
 */
export const MarketplaceProductCard: React.FC<MarketplaceProductCardProps> = ({
  image,
  imageAlt,
  title,
  price,
  originalPrice,
  discountBadge,
  stock,
  stockLabel,
  rating,
  reviewCount,
  seller,
  badges,
  ctaLabel = 'Adicionar ao Carrinho',
  onAddToCart,
  href,
  loading = false,
  favorited = false,
  onToggleFavorite,
  className,
}) => {
  /* ---- Skeleton ---- */
  if (loading) {
    return (
      <div className={cn(styles.card, styles.skeleton, className)} aria-busy="true">
        <div className={cn(styles.imageSkeleton, styles.shimmer)} />
        <div className={styles.body}>
          <div className={cn(styles.textSkeleton, styles.shimmer)} style={{ width: '60%' }} />
          <div className={cn(styles.textSkeleton, styles.shimmer)} style={{ width: '40%' }} />
          <div className={cn(styles.textSkeleton, styles.shimmer)} style={{ width: '80%' }} />
          <div className={cn(styles.btnSkeleton, styles.shimmer)} />
        </div>
      </div>
    );
  }

  const stockStatus = stock || 'in-stock';
  const stockText = stockLabel || defaultStockLabels[stockStatus];

  const cardInner = (
    <>
      {/* Image area */}
      <div className={styles.imageWrap}>
        <img className={styles.image} src={image} alt={imageAlt || title} loading="lazy" />

        {discountBadge && <span className={styles.discountBadge}>{discountBadge}</span>}

        {onToggleFavorite && (
          <button
            type="button"
            className={styles.favBtn}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleFavorite(); }}
            aria-label={favorited ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <HeartIcon filled={favorited} />
          </button>
        )}

        {badges && <div className={styles.badgesRow}>{badges}</div>}
      </div>

      {/* Body */}
      <div className={styles.body}>
        {seller && <span className={styles.seller}>{seller}</span>}
        <h3 className={styles.title}>{title}</h3>

        {rating !== undefined && (
          <div className={styles.ratingRow}>
            <MiniStars value={rating} />
            <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
            {reviewCount !== undefined && <span className={styles.reviewCount}>({reviewCount})</span>}
          </div>
        )}

        <div className={styles.priceRow}>
          <span className={styles.price}>{price}</span>
          {originalPrice && <span className={styles.originalPrice}>{originalPrice}</span>}
        </div>

        <div className={cn(styles.stockIndicator, styles[`stock_${stockStatus}`])}>
          <span className={styles.stockDot} />
          <span>{stockText}</span>
        </div>

        <button
          type="button"
          className={cn(styles.cta, stockStatus === 'out-of-stock' && styles.ctaDisabled)}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart?.(); }}
          disabled={stockStatus === 'out-of-stock'}
        >
          {stockStatus === 'out-of-stock' ? 'Indisponível' : ctaLabel}
        </button>
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} className={cn(styles.card, className)} aria-label={title}>
        {cardInner}
      </a>
    );
  }

  return <div className={cn(styles.card, className)}>{cardInner}</div>;
};
