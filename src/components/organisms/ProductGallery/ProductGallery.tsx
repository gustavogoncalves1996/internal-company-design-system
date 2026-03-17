import React, { useState, useCallback } from 'react';
import styles from './ProductGallery.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface GalleryMedia {
  /** Unique id */
  id: string;
  /** 'image' or 'video' */
  type: 'image' | 'video';
  /** Source URL */
  src: string;
  /** Thumbnail URL (defaults to src for images) */
  thumb?: string;
  /** Alt text */
  alt?: string;
}

export interface ProductGalleryProps {
  /** Array of media items */
  media: GalleryMedia[];
  /** Enable click-to-zoom on images @default true */
  zoomEnabled?: boolean;
  /** Loading state */
  loading?: boolean;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `ProductGallery` – Image/video gallery with thumbnails and zoom.
 *
 * Supports both product images (with click-to-zoom) and service demo
 * videos. Keyboard navigable (Arrow keys, Escape to close zoom).
 *
 * @example
 * ```tsx
 * <ProductGallery
 *   media={[
 *     { id: '1', type: 'image', src: '/photo1.jpg', alt: 'Front view' },
 *     { id: '2', type: 'image', src: '/photo2.jpg', alt: 'Side view' },
 *     { id: '3', type: 'video', src: '/demo.mp4', alt: 'Demo video' },
 *   ]}
 * />
 * ```
 */
export const ProductGallery: React.FC<ProductGalleryProps> = ({
  media,
  zoomEnabled = true,
  loading = false,
  className,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const current = media[activeIdx] || media[0];

  const navigate = useCallback(
    (dir: -1 | 1) => {
      setActiveIdx((p) => ((p + dir + media.length) % media.length));
    },
    [media.length],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') navigate(-1);
      else if (e.key === 'ArrowRight') navigate(1);
      else if (e.key === 'Escape') setZoomed(false);
    },
    [navigate],
  );

  if (loading) {
    return (
      <div className={cn(styles.gallery, className)} aria-busy="true">
        <div className={cn(styles.mainSkeleton, styles.shimmer)} />
        <div className={styles.thumbs}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={cn(styles.thumbSkeleton, styles.shimmer)} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn(styles.gallery, className)} onKeyDown={handleKeyDown} tabIndex={0} role="region" aria-label="Product gallery">
      {/* Main display */}
      <div className={styles.mainWrap}>
        {current.type === 'image' ? (
          <img
            className={cn(styles.mainImage, zoomEnabled && styles.zoomable)}
            src={current.src}
            alt={current.alt || ''}
            onClick={() => zoomEnabled && setZoomed(true)}
          />
        ) : (
          <video className={styles.mainVideo} src={current.src} controls controlsList="nodownload" />
        )}

        {/* Nav arrows */}
        {media.length > 1 && (
          <>
            <button type="button" className={cn(styles.arrow, styles.arrowLeft)} onClick={() => navigate(-1)} aria-label="Previous">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" className={cn(styles.arrow, styles.arrowRight)} onClick={() => navigate(1)} aria-label="Next">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}

        {/* Counter */}
        <span className={styles.counter}>{activeIdx + 1} / {media.length}</span>
      </div>

      {/* Thumbnails */}
      {media.length > 1 && (
        <div className={styles.thumbs} role="tablist">
          {media.map((m, i) => (
            <button
              key={m.id}
              type="button"
              className={cn(styles.thumb, i === activeIdx && styles.thumbActive)}
              onClick={() => setActiveIdx(i)}
              role="tab"
              aria-selected={i === activeIdx}
              aria-label={m.alt || `Media ${i + 1}`}
            >
              {m.type === 'video' ? (
                <div className={styles.thumbVideoIcon}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M5 3l8 5-8 5V3z" fill="currentColor" />
                  </svg>
                </div>
              ) : (
                <img src={m.thumb || m.src} alt="" loading="lazy" />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Zoom overlay */}
      {zoomed && current.type === 'image' && (
        <div className={styles.zoomOverlay} onClick={() => setZoomed(false)} role="dialog" aria-label="Zoomed image">
          <img className={styles.zoomImage} src={current.src} alt={current.alt || ''} />
          <button type="button" className={styles.zoomClose} onClick={() => setZoomed(false)} aria-label="Close zoom">×</button>
        </div>
      )}
    </div>
  );
};
