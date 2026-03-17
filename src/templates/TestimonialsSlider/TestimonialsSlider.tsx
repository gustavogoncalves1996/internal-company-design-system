import React, { useState, useCallback, useEffect, useRef } from 'react';
import styles from './TestimonialsSlider.module.css';
import { cn } from '../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  /** Quote / review text */
  quote: string;
  /** Author name */
  author: string;
  /** Author role / company */
  role?: string;
  /** Avatar image URL */
  avatar?: string;
  /** Star rating (1-5) */
  rating?: number;
}

export interface TestimonialsSliderProps {
  /** Section heading */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Array of testimonials */
  testimonials: Testimonial[];
  /**
   * Auto-play interval in ms. Set `0` to disable.
   * @default 5000
   */
  autoPlay?: number;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill={filled ? '#FBBF24' : 'none'} aria-hidden="true">
    <path
      d="M9 1.5l2.12 4.3 4.74.69-3.43 3.34.81 4.72L9 12.26l-4.24 2.29.81-4.72L2.14 6.5l4.74-.69L9 1.5z"
      stroke="#FBBF24"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `TestimonialsSlider` – Carousel / slider for customer testimonials.
 *
 * @example
 * ```tsx
 * <TestimonialsSlider
 *   title="What our customers say"
 *   testimonials={[
 *     { quote: 'Amazing product!', author: 'Jane Doe', role: 'CTO, Acme', rating: 5, avatar: '/jane.jpg' },
 *     { quote: 'Saved us months of work.', author: 'John Smith', role: 'Lead Dev', rating: 4 },
 *   ]}
 *   autoPlay={6000}
 * />
 * ```
 */
export const TestimonialsSlider: React.FC<TestimonialsSliderProps> = ({
  title,
  subtitle,
  testimonials,
  autoPlay = 5000,
  className,
}) => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonials.length;

  const goTo = useCallback((idx: number) => {
    setCurrent(((idx % total) + total) % total);
  }, [total]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  /* Auto-play */
  useEffect(() => {
    if (autoPlay <= 0 || total <= 1) return;
    timerRef.current = setInterval(next, autoPlay);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [autoPlay, next, total]);

  /* Pause on hover */
  const pause = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);
  const resume = useCallback(() => {
    if (autoPlay > 0 && total > 1) {
      timerRef.current = setInterval(next, autoPlay);
    }
  }, [autoPlay, next, total]);

  const t = testimonials[current];

  return (
    <section
      className={cn(styles.section, className)}
      onMouseEnter={pause}
      onMouseLeave={resume}
      aria-roledescription="carousel"
      aria-label={title || 'Testimonials'}
    >
      {(title || subtitle) && (
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}

      <div className={styles.slider} aria-live="polite">
        <div className={styles.card} key={current}>
          {/* Rating */}
          {t.rating && (
            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} filled={i < t.rating!} />
              ))}
            </div>
          )}

          <blockquote className={styles.quote}>&ldquo;{t.quote}&rdquo;</blockquote>

          <div className={styles.author}>
            {t.avatar && (
              <img className={styles.avatar} src={t.avatar} alt={t.author} loading="lazy" />
            )}
            <div>
              <span className={styles.authorName}>{t.author}</span>
              {t.role && <span className={styles.authorRole}>{t.role}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      {total > 1 && (
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={prev} aria-label="Previous testimonial">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className={styles.dots} role="tablist">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                className={cn(styles.dot, i === current && styles.dotActive)}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={i === current}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button type="button" className={styles.arrow} onClick={next} aria-label="Next testimonial">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
};
