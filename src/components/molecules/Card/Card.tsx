/**
 * @fileoverview Card component family — composable card with Header, Body, Footer, and Image sub-components.
 *
 * @description
 * Three card presets (Blog, Product, Info) built on top of a flexible base Card.
 *
 * @example
 * ```tsx
 * // Base Card
 * <Card variant="elevated">
 *   <Card.Image src="/photo.jpg" alt="Cover" />
 *   <Card.Header title="Article Title" subtitle="Jan 2026" />
 *   <Card.Body>Content here...</Card.Body>
 *   <Card.Footer><Button>Read More</Button></Card.Footer>
 * </Card>
 *
 * // Preset: Blog Card
 * <BlogCard
 *   image="/cover.jpg"
 *   title="How to Scale Design Systems"
 *   excerpt="A deep dive into..."
 *   author="John"
 *   date="Mar 2026"
 * />
 * ```
 */

import React from 'react';
import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Card.module.css';

/* ─── Base Card ─── */

export type CardVariant = 'flat' | 'outlined' | 'elevated';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
  fullWidth?: boolean;
  children?: ReactNode;
}

const CardRoot: React.FC<CardProps> = ({
  variant = 'elevated',
  hoverable = false,
  fullWidth = false,
  children,
  className,
  ...rest
}) => (
  <div
    className={cn(
      styles.card,
      styles[`variant-${variant}`],
      hoverable && styles.hoverable,
      fullWidth && styles.fullWidth,
      className
    )}
    {...rest}
  >
    {children}
  </div>
);

/* ─── Sub-components ─── */

interface CardImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  aspectRatio?: string;
}

const CardImage: React.FC<CardImageProps> = ({
  aspectRatio = '16/9',
  className,
  style,
  alt = '',
  ...rest
}) => (
  <div className={styles.imageWrapper} style={{ aspectRatio, ...style }}>
    <img className={cn(styles.image, className)} alt={alt} {...rest} />
  </div>
);

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

const CardHeader: React.FC<CardHeaderProps> = ({ title, subtitle, action, className }) => (
  <div className={cn(styles.header, className)}>
    <div>
      <h3 className={styles.title}>{title}</h3>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
    {action && <div className={styles.action}>{action}</div>}
  </div>
);

interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const CardBody: React.FC<CardBodyProps> = ({ children, className, ...rest }) => (
  <div className={cn(styles.body, className)} {...rest}>
    {children}
  </div>
);

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const CardFooter: React.FC<CardFooterProps> = ({ children, className, ...rest }) => (
  <div className={cn(styles.footer, className)} {...rest}>
    {children}
  </div>
);

/* ─── Compound Export ─── */

export const Card = Object.assign(CardRoot, {
  Image: CardImage,
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
});

/* ─── Blog Card Preset ─── */

export interface BlogCardProps {
  image?: string;
  imageAlt?: string;
  category?: string;
  title: string;
  excerpt: string;
  author?: string;
  date?: string;
  href?: string;
  className?: string;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  image,
  imageAlt = '',
  category,
  title,
  excerpt,
  author,
  date,
  href,
  className,
}) => (
  <Card variant="elevated" hoverable className={cn(styles.blogCard, className)}>
    {image && <Card.Image src={image} alt={imageAlt} />}
    <Card.Body>
      {category && <span className={styles.category}>{category}</span>}
      {href ? (
        <a href={href} className={styles.blogTitleLink}>
          <h3 className={styles.blogTitle}>{title}</h3>
        </a>
      ) : (
        <h3 className={styles.blogTitle}>{title}</h3>
      )}
      <p className={styles.excerpt}>{excerpt}</p>
    </Card.Body>
    {(author || date) && (
      <Card.Footer>
        <div className={styles.meta}>
          {author && <span className={styles.author}>{author}</span>}
          {date && <time className={styles.date}>{date}</time>}
        </div>
      </Card.Footer>
    )}
  </Card>
);

/* ─── Product Card Preset ─── */

export interface ProductCardProps {
  image?: string;
  imageAlt?: string;
  title: string;
  description?: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  rating?: number;
  onAddToCart?: () => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  image,
  imageAlt = '',
  title,
  description,
  price,
  originalPrice,
  badge,
  rating,
  onAddToCart,
  className,
}) => (
  <Card variant="elevated" hoverable className={cn(styles.productCard, className)}>
    <div className={styles.productImageWrapper}>
      {image && <Card.Image src={image} alt={imageAlt} />}
      {badge && <span className={styles.productBadge}>{badge}</span>}
    </div>
    <Card.Body>
      <h3 className={styles.productTitle}>{title}</h3>
      {description && <p className={styles.productDesc}>{description}</p>}
      {rating !== undefined && (
        <div className={styles.rating} aria-label={`Rating: ${rating} out of 5`}>
          {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
        </div>
      )}
      <div className={styles.priceRow}>
        <span className={styles.price}>{price}</span>
        {originalPrice && <span className={styles.originalPrice}>{originalPrice}</span>}
      </div>
    </Card.Body>
    {onAddToCart && (
      <Card.Footer>
        <button className={styles.addToCartBtn} onClick={onAddToCart} type="button">
          Add to Cart
        </button>
      </Card.Footer>
    )}
  </Card>
);

/* ─── Info Card Preset ─── */

export interface InfoCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  href?: string;
  className?: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  icon,
  title,
  description,
  href,
  className,
}) => (
  <Card variant="outlined" hoverable className={cn(styles.infoCard, className)}>
    <Card.Body>
      {icon && <div className={styles.infoIcon}>{icon}</div>}
      <h3 className={styles.infoTitle}>{title}</h3>
      <p className={styles.infoDesc}>{description}</p>
      {href && (
        <a href={href} className={styles.infoLink}>
          Learn more →
        </a>
      )}
    </Card.Body>
  </Card>
);

BlogCard.displayName = 'BlogCard';
ProductCard.displayName = 'ProductCard';
InfoCard.displayName = 'InfoCard';
