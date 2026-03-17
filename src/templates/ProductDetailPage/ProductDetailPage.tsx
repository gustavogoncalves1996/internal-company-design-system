import React, { useState } from 'react';
import { cn } from '../../utils/cn';
import { formatPrice } from '../../utils/currency';
import { StarRating } from '../../components/atoms/StarRating';
import { CategoryBadge } from '../../components/atoms/CategoryBadge';
import { Badge } from '../../components/atoms/Badge';
import { Button } from '../../components/atoms/Button';
import styles from './ProductDetailPage.module.css';

export interface ProductVariant {
  id: string;
  label: string;
  options: { value: string; label: string; available?: boolean }[];
}

export interface ProductTab {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface RelatedProduct {
  id: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  currency?: string;
}

export interface ProductDetailPageProps {
  /** Gallery images (first is main) */
  images: { src: string; alt: string; type?: 'image' | 'video' }[];
  title: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  currency?: string;
  rating: number;
  reviewCount: number;
  sku?: string;
  inStock?: boolean;
  stockCount?: number;
  badges?: { label: string; variant?: 'product' | 'sale' | 'new' | 'featured' | 'free-shipping' }[];
  variants?: ProductVariant[];
  tabs?: ProductTab[];
  relatedProducts?: RelatedProduct[];
  vendorSlot?: React.ReactNode;
  reviewSlot?: React.ReactNode;
  breadcrumb?: { label: string; href?: string }[];
  onAddToCart?: (variantSelections: Record<string, string>, quantity: number) => void;
  onBuyNow?: (variantSelections: Record<string, string>, quantity: number) => void;
  onFavorite?: () => void;
  onShare?: () => void;
  onRelatedClick?: (productId: string) => void;
  isFavorited?: boolean;
  loading?: boolean;
  className?: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  images,
  title,
  subtitle,
  price,
  originalPrice,
  currency = 'BRL',
  rating,
  reviewCount,
  sku,
  inStock = true,
  stockCount,
  badges = [],
  variants = [],
  tabs = [],
  relatedProducts = [],
  vendorSlot,
  reviewSlot,
  breadcrumb = [],
  onAddToCart,
  onBuyNow,
  onFavorite,
  onShare,
  onRelatedClick,
  isFavorited = false,
  loading = false,
  className,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [variantSelections, setVariantSelections] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || '');

  if (loading) {
    return (
      <div className={cn(styles.page, styles.skeleton, className)} aria-busy="true" aria-label="Carregando produto">
        <div className={styles.skeletonBreadcrumb}>
          <div className={cn(styles.skeletonLine, styles.shimmer)} style={{ width: '40%' }} />
        </div>
        <div className={styles.skeletonMain}>
          <div className={cn(styles.skeletonGallery, styles.shimmer)} />
          <div className={styles.skeletonInfo}>
            <div className={cn(styles.skeletonLine, styles.shimmer)} style={{ width: '70%', height: 24 }} />
            <div className={cn(styles.skeletonLine, styles.shimmer)} style={{ width: '30%', height: 32 }} />
            <div className={cn(styles.skeletonLine, styles.shimmer)} style={{ width: '50%' }} />
            <div className={cn(styles.skeletonLine, styles.shimmer)} style={{ width: '100%', height: 44 }} />
            <div className={cn(styles.skeletonLine, styles.shimmer)} style={{ width: '100%', height: 44 }} />
          </div>
        </div>
      </div>
    );
  }

  const handleVariantChange = (variantId: string, value: string) => {
    setVariantSelections((prev) => ({ ...prev, [variantId]: value }));
  };

  const discountPercent =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : null;

  return (
    <div className={cn(styles.page, className)}>
      {/* Breadcrumb */}
      {breadcrumb.length > 0 && (
        <nav className={styles.breadcrumb} aria-label="Navegação de migalha de pão">
          <ol className={styles.breadcrumbList}>
            {breadcrumb.map((item, i) => (
              <li key={i} className={styles.breadcrumbItem}>
                {i > 0 && <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>}
                {item.href ? (
                  <a href={item.href} className={styles.breadcrumbLink}>{item.label}</a>
                ) : (
                  <span className={styles.breadcrumbCurrent} aria-current="page">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Main Grid */}
      <div className={styles.main}>
        {/* Gallery */}
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            {images[selectedImage]?.type === 'video' ? (
              <video
                src={images[selectedImage].src}
                className={styles.mainMedia}
                controls
                aria-label={images[selectedImage].alt}
              />
            ) : (
              <img
                src={images[selectedImage]?.src}
                alt={images[selectedImage]?.alt || title}
                className={styles.mainMedia}
              />
            )}
            {discountPercent && (
              <span className={styles.discountTag} aria-label={`${discountPercent}% de desconto`}>
                -{discountPercent}%
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className={styles.thumbnails} role="list" aria-label="Imagens do produto">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  className={cn(styles.thumbnail, i === selectedImage && styles.thumbnailActive)}
                  onClick={() => setSelectedImage(i)}
                  role="listitem"
                  aria-label={`Imagem ${i + 1}`}
                  aria-current={i === selectedImage ? 'true' : undefined}
                >
                  <img src={img.src} alt="" className={styles.thumbnailImg} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className={styles.info}>
          {/* Badges */}
          {badges.length > 0 && (
            <div className={styles.badges}>
              {badges.map((b, i) => (
                <CategoryBadge key={i} variant={b.variant || 'product'} label={b.label} size="sm" />
              ))}
            </div>
          )}

          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

          {/* Rating */}
          <div className={styles.ratingRow}>
            <StarRating value={rating} size="sm" />
            <span className={styles.reviewLink}>{reviewCount} avaliações</span>
            {sku && <span className={styles.sku}>SKU: {sku}</span>}
          </div>

          {/* Price */}
          <div className={styles.priceBlock}>
            {originalPrice && originalPrice > price && (
              <span className={styles.originalPrice}>
                {formatPrice(originalPrice, { currency, inCents: true })}
              </span>
            )}
            <span className={styles.price}>
              {formatPrice(price, { currency, inCents: true })}
            </span>
            {discountPercent && (
              <Badge variant="success">-{discountPercent}%</Badge>
            )}
          </div>

          {/* Stock */}
          <div className={styles.stockRow}>
            {inStock ? (
              <span className={styles.inStock}>
                ✓ Em estoque
                {stockCount !== undefined && stockCount <= 10 && (
                  <span className={styles.stockLow}> — apenas {stockCount} restantes</span>
                )}
              </span>
            ) : (
              <span className={styles.outOfStock}>✗ Fora de estoque</span>
            )}
          </div>

          {/* Variants */}
          {variants.map((variant) => (
            <fieldset key={variant.id} className={styles.variantGroup}>
              <legend className={styles.variantLabel}>{variant.label}</legend>
              <div className={styles.variantOptions}>
                {variant.options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={cn(
                      styles.variantOption,
                      variantSelections[variant.id] === opt.value && styles.variantOptionActive,
                      opt.available === false && styles.variantOptionDisabled
                    )}
                    onClick={() => opt.available !== false && handleVariantChange(variant.id, opt.value)}
                    disabled={opt.available === false}
                    aria-pressed={variantSelections[variant.id] === opt.value}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}

          {/* Quantity */}
          <div className={styles.quantityRow}>
            <label htmlFor="pdp-qty" className={styles.quantityLabel}>Quantidade:</label>
            <div className={styles.quantityControl}>
              <button
                type="button"
                className={styles.quantityBtn}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                disabled={quantity <= 1}
              >
                −
              </button>
              <input
                id="pdp-qty"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className={styles.quantityInput}
                aria-label="Quantidade"
              />
              <button
                type="button"
                className={styles.quantityBtn}
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar quantidade"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <Button
              variant="primary"
              size="lg"
              onClick={() => onAddToCart?.(variantSelections, quantity)}
              disabled={!inStock}
              className={styles.addToCartBtn}
            >
              Adicionar ao Carrinho
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onBuyNow?.(variantSelections, quantity)}
              disabled={!inStock}
              className={styles.buyNowBtn}
            >
              Comprar Agora
            </Button>
          </div>

          {/* Utility actions */}
          <div className={styles.utilActions}>
            {onFavorite && (
              <button
                type="button"
                className={cn(styles.utilBtn, isFavorited && styles.utilBtnActive)}
                onClick={onFavorite}
                aria-label={isFavorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                aria-pressed={isFavorited}
              >
                {isFavorited ? '♥' : '♡'} Favoritar
              </button>
            )}
            {onShare && (
              <button type="button" className={styles.utilBtn} onClick={onShare} aria-label="Compartilhar produto">
                ↗ Compartilhar
              </button>
            )}
          </div>
        </div>

        {/* Vendor Slot (sidebar) */}
        {vendorSlot && <div className={styles.vendorSlot}>{vendorSlot}</div>}
      </div>

      {/* Tabs */}
      {tabs.length > 0 && (
        <div className={styles.tabsSection}>
          <div className={styles.tabList} role="tablist" aria-label="Informações do produto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                className={cn(styles.tab, activeTab === tab.id && styles.tabActive)}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {tabs.map((tab) => (
            <div
              key={tab.id}
              role="tabpanel"
              id={`panel-${tab.id}`}
              aria-labelledby={`tab-${tab.id}`}
              hidden={activeTab !== tab.id}
              className={styles.tabPanel}
            >
              {tab.content}
            </div>
          ))}
        </div>
      )}

      {/* Reviews Slot */}
      {reviewSlot && <div className={styles.reviewSlot}>{reviewSlot}</div>}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className={styles.relatedSection} aria-label="Produtos relacionados">
          <h2 className={styles.relatedTitle}>Produtos Relacionados</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.slice(0, 4).map((product) => (
              <button
                key={product.id}
                type="button"
                className={styles.relatedCard}
                onClick={() => onRelatedClick?.(product.id)}
                aria-label={`Ver produto: ${product.title}`}
              >
                <img src={product.image} alt={product.title} className={styles.relatedImage} loading="lazy" />
                <div className={styles.relatedInfo}>
                  <span className={styles.relatedName}>{product.title}</span>
                  <div className={styles.relatedPriceRow}>
                    <span className={styles.relatedPrice}>
                      {formatPrice(product.price, { currency: product.currency || currency, inCents: true })}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className={styles.relatedOriginal}>
                        {formatPrice(product.originalPrice, { currency: product.currency || currency, inCents: true })}
                      </span>
                    )}
                  </div>
                  <div className={styles.relatedRating}>
                    <StarRating value={product.rating} size="sm" />
                    <span className={styles.relatedReviewCount}>({product.reviewCount})</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
