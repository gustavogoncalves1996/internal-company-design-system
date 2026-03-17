import React from 'react';
import styles from './CategoryBadge.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type CategoryBadgeVariant =
  | 'product'
  | 'in-person'
  | 'online'
  | 'free-shipping'
  | 'featured'
  | 'new'
  | 'sale'
  | 'custom';

export interface CategoryBadgeProps {
  /** Display label */
  label: string;
  /** Semantic variant that controls color */
  variant?: CategoryBadgeVariant;
  /** Optional icon before the label */
  icon?: React.ReactNode;
  /** Custom color (used when variant='custom') */
  color?: string;
  /** Custom background (used when variant='custom') */
  bg?: string;
  /** Size @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Extra className */
  className?: string;
  /** Click handler (makes it interactive) */
  onClick?: () => void;
  /** If true, show a remove "×" button */
  removable?: boolean;
  /** Called when remove button is clicked */
  onRemove?: () => void;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `CategoryBadge` – Visual tag for marketplace offer types.
 *
 * Provides semantic color variants for common marketplace categories
 * like "Produto", "Serviço Presencial", "Consultoria Online", etc.
 *
 * @example
 * ```tsx
 * <CategoryBadge label="Produto" variant="product" />
 * <CategoryBadge label="Serviço Presencial" variant="in-person" icon={<MapPinIcon />} />
 * <CategoryBadge label="Consultoria Online" variant="online" />
 * <CategoryBadge label="Entrega Grátis" variant="free-shipping" icon={<TruckIcon />} />
 * <CategoryBadge label="-30%" variant="sale" />
 * <CategoryBadge label="VIP" variant="custom" color="#7C3AED" bg="#EDE9FE" />
 * ```
 */
export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  label,
  variant = 'product',
  icon,
  color,
  bg,
  size = 'md',
  className,
  onClick,
  removable = false,
  onRemove,
}) => {
  const Tag = onClick ? 'button' : 'span';

  const customStyle =
    variant === 'custom' && (color || bg)
      ? { color: color || undefined, backgroundColor: bg || undefined }
      : undefined;

  return (
    <Tag
      className={cn(
        styles.badge,
        styles[`variant_${variant}`],
        styles[`size_${size}`],
        onClick && styles.interactive,
        className,
      )}
      style={customStyle}
      onClick={onClick}
      type={onClick ? 'button' : undefined}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{label}</span>
      {removable && (
        <button
          type="button"
          className={styles.removeBtn}
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          aria-label={`Remove ${label}`}
        >
          ×
        </button>
      )}
    </Tag>
  );
};
