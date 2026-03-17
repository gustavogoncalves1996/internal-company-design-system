import React, { useState, useMemo } from 'react';
import styles from './ProductDetailsTemplate.module.css';
import { cn } from '../../utils/cn';
import { formatPrice } from '../../utils/currency';

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

export interface ProductImage {
  src: string;
  alt: string;
  thumbnail?: string;
}

export interface ProductVariantOption {
  value: string;
  label: string;
  available?: boolean;
  priceModifier?: number; // cents
}

export interface ProductVariantGroup {
  id: string;
  label: string;
  type?: 'button' | 'color' | 'dropdown';
  options: ProductVariantOption[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReviewSummary {
  average: number;
  total: number;
  distribution: { stars: number; count: number }[];
}

export interface ProductDetailsTemplateProps {
  title: string;
  description: string;
  images: ProductImage[];
  price: number;
  originalPrice?: number;
  currency?: string;
  locale?: string;
  variants?: ProductVariantGroup[];
  specs?: ProductSpec[];
  reviewSummary?: ProductReviewSummary;
  badges?: string[];
  sku?: string;
  inStock?: boolean;
  maxQuantity?: number;
  onAddToCart?: (selection: { variantSelections: Record<string, string>; quantity: number }) => void;
  onBuyNow?: (selection: { variantSelections: Record<string, string>; quantity: number }) => void;
  onShare?: () => void;
  tabs?: { id: string; label: string; content: React.ReactNode }[];
  breadcrumbs?: { label: string; href?: string }[];
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export const ProductDetailsTemplate: React.FC<ProductDetailsTemplateProps> = ({
  title,
  description,
  images,
  price,
  originalPrice,
  currency = 'BRL',
  locale = 'pt-BR',
  variants = [],
  specs = [],
  reviewSummary,
  badges = [],
  sku,
  inStock = true,
  maxQuantity = 10,
  onAddToCart,
  onBuyNow,
  onShare,
  tabs = [],
  breadcrumbs = [],
  className,
}) => {
  const [mainImage, setMainImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [variantSelections, setVariantSelections] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    variants.forEach((v) => {
      const first = v.options.find((o) => o.available !== false);
      if (first) defaults[v.id] = first.value;
    });
    return defaults;
  });
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? '');

  const priceModifier = useMemo(() => {
    let mod = 0;
    variants.forEach((v) => {
      const sel = variantSelections[v.id];
      const opt = v.options.find((o) => o.value === sel);
      if (opt?.priceModifier) mod += opt.priceModifier;
    });
    return mod;
  }, [variants, variantSelections]);

  const finalPrice = price + priceModifier;
  const fp = (v: number) => formatPrice(v, { currency, locale });
  const selection = { variantSelections, quantity };

  return (
    <div className={cn(styles.template, className)}>
      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
          <ol>
            {breadcrumbs.map((b, i) => (
              <li key={i}>
                {b.href ? <a href={b.href}>{b.label}</a> : <span aria-current={i === breadcrumbs.length - 1 ? 'page' : undefined}>{b.label}</span>}
                {i < breadcrumbs.length - 1 && <span className={styles.sep}>/</span>}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className={styles.main}>
        {/* Image gallery */}
        <section className={styles.gallery} aria-label="Galeria do produto">
          <div className={styles.mainImageWrap}>
            <img src={images[mainImage]?.src} alt={images[mainImage]?.alt} className={styles.mainImg} />
            {badges.length > 0 && (
              <div className={styles.badges}>
                {badges.map((b) => (
                  <span key={b} className={styles.badge}>{b}</span>
                ))}
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className={styles.thumbs} role="list">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  className={cn(styles.thumb, i === mainImage && styles.thumbActive)}
                  onClick={() => setMainImage(i)}
                  aria-label={`Imagem ${i + 1}`}
                  aria-current={i === mainImage}
                >
                  <img src={img.thumbnail ?? img.src} alt="" />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Product info */}
        <section className={styles.info}>
          <h1 className={styles.title}>{title}</h1>

          {reviewSummary && (
            <div className={styles.rating}>
              <span className={styles.stars} aria-label={`${reviewSummary.average} de 5 estrelas`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={i < Math.round(reviewSummary.average) ? styles.starFilled : styles.starEmpty}>★</span>
                ))}
              </span>
              <span className={styles.reviewCount}>({reviewSummary.total} avaliações)</span>
            </div>
          )}

          {sku && <span className={styles.sku}>SKU: {sku}</span>}

          <div className={styles.pricing}>
            <span className={styles.price}>{fp(finalPrice)}</span>
            {originalPrice && originalPrice > finalPrice && (
              <span className={styles.originalPrice}>{fp(originalPrice)}</span>
            )}
          </div>

          <p className={styles.description}>{description}</p>

          {/* Variants */}
          {variants.map((v) => (
            <div key={v.id} className={styles.variantGroup}>
              <span className={styles.variantLabel}>{v.label}</span>
              <div className={styles.variantOptions}>
                {v.options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={opt.available === false}
                    className={cn(
                      styles.variantBtn,
                      v.type === 'color' && styles.colorSwatch,
                      variantSelections[v.id] === opt.value && styles.variantSelected,
                    )}
                    style={v.type === 'color' ? { backgroundColor: opt.value } : undefined}
                    onClick={() => setVariantSelections((p) => ({ ...p, [v.id]: opt.value }))}
                    aria-pressed={variantSelections[v.id] === opt.value}
                    aria-label={opt.label}
                  >
                    {v.type !== 'color' && opt.label}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Quantity */}
          <div className={styles.quantityRow}>
            <span className={styles.variantLabel}>Quantidade</span>
            <div className={styles.quantityControl}>
              <button type="button" disabled={quantity <= 1} onClick={() => setQuantity((q) => q - 1)} aria-label="Diminuir quantidade">−</button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" disabled={quantity >= maxQuantity} onClick={() => setQuantity((q) => q + 1)} aria-label="Aumentar quantidade">+</button>
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button
              type="button"
              className={cn(styles.addBtn, !inStock && styles.disabled)}
              disabled={!inStock}
              onClick={() => onAddToCart?.(selection)}
            >
              {inStock ? 'Adicionar ao carrinho' : 'Indisponível'}
            </button>
            {onBuyNow && inStock && (
              <button type="button" className={styles.buyBtn} onClick={() => onBuyNow(selection)}>
                Comprar agora
              </button>
            )}
            {onShare && (
              <button type="button" className={styles.shareBtn} onClick={onShare} aria-label="Compartilhar produto">
                <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path d="M13 4.5a2.5 2.5 0 1 1 .603 1.628l-5.256 3.003a2.5 2.5 0 0 1 0 1.738l5.256 3.003A2.5 2.5 0 1 1 13 15.5a2.48 2.48 0 0 1 .344-1.247l-5.256-3.003a2.5 2.5 0 1 1 0-2.5l5.256-3.003A2.48 2.48 0 0 1 13 4.5z" /></svg>
              </button>
            )}
          </div>

          {/* Specs */}
          {specs.length > 0 && (
            <dl className={styles.specs}>
              {specs.map((s) => (
                <div key={s.label} className={styles.specRow}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      </div>

      {/* Tabs */}
      {tabs.length > 0 && (
        <div className={styles.tabs}>
          <div role="tablist" className={styles.tabList}>
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={cn(styles.tab, activeTab === t.id && styles.tabActive)}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" className={styles.tabPanel}>
            {tabs.find((t) => t.id === activeTab)?.content}
          </div>
        </div>
      )}

      {/* Review summary bar */}
      {reviewSummary && (
        <section className={styles.reviewBar} aria-label="Resumo de avaliações">
          <div className={styles.reviewAvg}>
            <span className={styles.reviewBig}>{reviewSummary.average.toFixed(1)}</span>
            <span className={styles.reviewTotal}>{reviewSummary.total} avaliações</span>
          </div>
          <div className={styles.distribution}>
            {reviewSummary.distribution.map((d) => (
              <div key={d.stars} className={styles.distRow}>
                <span>{d.stars}★</span>
                <div className={styles.distTrack}>
                  <div className={styles.distFill} style={{ width: `${(d.count / reviewSummary.total) * 100}%` }} />
                </div>
                <span className={styles.distCount}>{d.count}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
