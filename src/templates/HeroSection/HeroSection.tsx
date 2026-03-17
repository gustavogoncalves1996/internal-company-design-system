import React from 'react';
import styles from './HeroSection.module.css';
import { cn } from '../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type HeroLayout = 'left' | 'center' | 'media-right';

export interface HeroAction {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export interface HeroSectionProps {
  /** Pre-title badge/tag shown above the heading */
  tag?: string;
  /** Main heading (H1) */
  title: string;
  /** Subtitle / description paragraph */
  subtitle?: string;
  /** Call-to-action buttons (max 2 recommended) */
  actions?: HeroAction[];
  /**
   * Layout variant:
   * - `left`        — text left-aligned, stacked
   * - `center`      — text centered
   * - `media-right` — text left + image / video on the right
   * @default 'center'
   */
  layout?: HeroLayout;
  /** Image or video element shown with `media-right` layout */
  media?: React.ReactNode;
  /** Background image URL (adds overlay gradient) */
  backgroundImage?: string;
  /** Extra className */
  className?: string;
  /** Content beneath the actions (e.g. social proof logos, stats) */
  bottomContent?: React.ReactNode;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `HeroSection` – Full-width hero banner with layout variants.
 *
 * @example
 * ```tsx
 * <HeroSection
 *   tag="🚀 Now in Beta"
 *   title="Build stunning interfaces at record speed"
 *   subtitle="Our design system gives your team a shared language."
 *   layout="center"
 *   actions={[
 *     { label: 'Get Started', href: '/signup', variant: 'primary' },
 *     { label: 'Learn More', href: '/docs', variant: 'secondary' },
 *   ]}
 * />
 *
 * <HeroSection
 *   layout="media-right"
 *   title="Ship faster, stay consistent"
 *   subtitle="Enterprise-grade components ready to use."
 *   media={<img src="/hero.png" alt="Dashboard preview" />}
 *   actions={[{ label: 'Try it Free', variant: 'primary' }]}
 * />
 * ```
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  tag,
  title,
  subtitle,
  actions,
  layout = 'center',
  media,
  backgroundImage,
  className,
  bottomContent,
}) => {
  const hasBg = Boolean(backgroundImage);

  return (
    <section
      className={cn(
        styles.hero,
        styles[`layout_${layout}`],
        hasBg && styles.heroBg,
        className,
      )}
      style={hasBg ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      {hasBg && <div className={styles.overlay} aria-hidden="true" />}

      <div className={styles.container}>
        {/* ---- Text column ---- */}
        <div className={styles.textCol}>
          {tag && <span className={styles.tag}>{tag}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

          {actions && actions.length > 0 && (
            <div className={styles.actions}>
              {actions.map((a, i) => {
                const cls = cn(
                  styles.btn,
                  a.variant === 'secondary' ? styles.btnSecondary : styles.btnPrimary,
                );
                return a.href ? (
                  <a key={i} href={a.href} className={cls}>{a.label}</a>
                ) : (
                  <button key={i} type="button" className={cls} onClick={a.onClick}>{a.label}</button>
                );
              })}
            </div>
          )}

          {bottomContent && <div className={styles.bottomContent}>{bottomContent}</div>}
        </div>

        {/* ---- Media column ---- */}
        {layout === 'media-right' && media && (
          <div className={styles.mediaCol}>{media}</div>
        )}
      </div>
    </section>
  );
};
