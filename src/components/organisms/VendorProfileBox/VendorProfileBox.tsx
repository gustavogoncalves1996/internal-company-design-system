import React from 'react';
import { cn } from '../../../utils/cn';
import { StarRating } from '../../atoms/StarRating';
import styles from './VendorProfileBox.module.css';

export interface VendorProduct {
  id: string;
  title: string;
  image: string;
  price: number;
  currency?: string;
}

export interface VendorProfileBoxProps {
  name: string;
  avatar: string;
  description?: string;
  rating: number;
  totalReviews: number;
  totalSales: number;
  responseTime?: string;
  memberSince?: string;
  verified?: boolean;
  location?: string;
  otherProducts?: VendorProduct[];
  onViewStore?: () => void;
  onContactVendor?: () => void;
  onProductClick?: (productId: string) => void;
  loading?: boolean;
  className?: string;
}

export const VendorProfileBox: React.FC<VendorProfileBoxProps> = ({
  name,
  avatar,
  description,
  rating,
  totalReviews,
  totalSales,
  responseTime,
  memberSince,
  verified = false,
  location,
  otherProducts = [],
  onViewStore,
  onContactVendor,
  onProductClick,
  loading = false,
  className,
}) => {
  if (loading) {
    return (
      <div className={cn(styles.container, styles.skeleton, className)} aria-busy="true" aria-label="Carregando perfil do vendedor">
        <div className={styles.skeletonHeader}>
          <div className={cn(styles.skeletonAvatar, styles.shimmer)} />
          <div className={styles.skeletonHeaderText}>
            <div className={cn(styles.skeletonLine, styles.skeletonLineLg, styles.shimmer)} />
            <div className={cn(styles.skeletonLine, styles.skeletonLineSm, styles.shimmer)} />
          </div>
        </div>
        <div className={cn(styles.skeletonLine, styles.skeletonLineFull, styles.shimmer)} />
        <div className={cn(styles.skeletonLine, styles.skeletonLineFull, styles.shimmer)} />
        <div className={styles.skeletonStats}>
          <div className={cn(styles.skeletonStat, styles.shimmer)} />
          <div className={cn(styles.skeletonStat, styles.shimmer)} />
          <div className={cn(styles.skeletonStat, styles.shimmer)} />
        </div>
        <div className={styles.skeletonActions}>
          <div className={cn(styles.skeletonButton, styles.shimmer)} />
          <div className={cn(styles.skeletonButton, styles.shimmer)} />
        </div>
      </div>
    );
  }

  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k`;
    }
    return num.toString();
  };

  return (
    <aside className={cn(styles.container, className)} aria-label={`Perfil do vendedor: ${name}`}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.avatarWrapper}>
          <img src={avatar} alt={name} className={styles.avatar} loading="lazy" />
          {verified && (
            <span className={styles.verifiedBadge} title="Vendedor verificado" aria-label="Vendedor verificado">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="8" fill="currentColor" />
                <path d="M5 8l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </div>

        <div className={styles.headerInfo}>
          <h3 className={styles.name}>{name}</h3>
          <div className={styles.ratingRow}>
            <StarRating value={rating} size="sm" />
            <span className={styles.reviewCount}>({formatNumber(totalReviews)} avaliações)</span>
          </div>
          {location && <span className={styles.location}>{location}</span>}
        </div>
      </div>

      {/* Description */}
      {description && <p className={styles.description}>{description}</p>}

      {/* Stats */}
      <div className={styles.stats} role="list" aria-label="Estatísticas do vendedor">
        <div className={styles.stat} role="listitem">
          <span className={styles.statValue}>{formatNumber(totalSales)}</span>
          <span className={styles.statLabel}>Vendas</span>
        </div>
        <div className={styles.statDivider} aria-hidden="true" />
        <div className={styles.stat} role="listitem">
          <span className={styles.statValue}>{rating.toFixed(1)}</span>
          <span className={styles.statLabel}>Avaliação</span>
        </div>
        {responseTime && (
          <>
            <div className={styles.statDivider} aria-hidden="true" />
            <div className={styles.stat} role="listitem">
              <span className={styles.statValue}>{responseTime}</span>
              <span className={styles.statLabel}>Tempo de resposta</span>
            </div>
          </>
        )}
      </div>

      {memberSince && (
        <p className={styles.memberSince}>Membro desde {memberSince}</p>
      )}

      {/* Actions */}
      <div className={styles.actions}>
        {onViewStore && (
          <button type="button" className={styles.viewStoreBtn} onClick={onViewStore}>
            Ver Loja
          </button>
        )}
        {onContactVendor && (
          <button type="button" className={styles.contactBtn} onClick={onContactVendor}>
            Contatar Vendedor
          </button>
        )}
      </div>

      {/* Other Products */}
      {otherProducts.length > 0 && (
        <div className={styles.otherProducts}>
          <h4 className={styles.otherProductsTitle}>Outros produtos deste vendedor</h4>
          <ul className={styles.productList}>
            {otherProducts.slice(0, 4).map((product) => (
              <li key={product.id} className={styles.productItem}>
                <button
                  type="button"
                  className={styles.productLink}
                  onClick={() => onProductClick?.(product.id)}
                  aria-label={`Ver produto: ${product.title}`}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className={styles.productImage}
                    loading="lazy"
                  />
                  <div className={styles.productInfo}>
                    <span className={styles.productTitle}>{product.title}</span>
                    <span className={styles.productPrice}>
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: product.currency || 'BRL',
                      }).format(product.price / 100)}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
};
