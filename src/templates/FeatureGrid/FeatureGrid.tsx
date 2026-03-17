import React from 'react';
import styles from './FeatureGrid.module.css';
import { cn } from '../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface FeatureItem {
  /** Icon / illustration rendered above the title */
  icon: React.ReactNode;
  /** Feature title */
  title: string;
  /** Short description */
  description: string;
}

export interface FeatureGridProps {
  /** Section heading */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Array of features (3 or 4 recommended) */
  features: FeatureItem[];
  /**
   * Number of columns.
   * @default 3
   */
  columns?: 3 | 4;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `FeatureGrid` – Icon + text cards in a responsive 3 or 4-column grid.
 *
 * @example
 * ```tsx
 * <FeatureGrid
 *   title="Why choose us"
 *   subtitle="Everything you need to build faster."
 *   columns={3}
 *   features={[
 *     { icon: <RocketIcon />, title: 'Blazing Fast', description: 'Optimised bundle size under 10 KB.' },
 *     { icon: <ShieldIcon />, title: 'Accessible', description: 'WAI-ARIA compliant out of the box.' },
 *     { icon: <PaletteIcon />, title: 'Themable', description: 'Light & dark themes with token system.' },
 *   ]}
 * />
 * ```
 */
export const FeatureGrid: React.FC<FeatureGridProps> = ({
  title,
  subtitle,
  features,
  columns = 3,
  className,
}) => {
  return (
    <section className={cn(styles.section, className)}>
      {(title || subtitle) && (
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}

      <div
        className={styles.grid}
        style={{ '--cols': columns } as React.CSSProperties}
      >
        {features.map((f, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.iconWrap}>{f.icon}</div>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
