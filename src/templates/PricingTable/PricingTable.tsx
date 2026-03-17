import React from 'react';
import styles from './PricingTable.module.css';
import { cn } from '../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  /** Plan name, e.g. "Starter", "Pro" */
  name: string;
  /** Short description */
  description?: string;
  /** Price string, e.g. "$29" or "Free" */
  price: string;
  /** Billing period, e.g. "/month" */
  period?: string;
  /** Feature list */
  features: PricingFeature[];
  /** CTA button label */
  ctaLabel?: string;
  /** CTA link */
  ctaHref?: string;
  /** Called on CTA click */
  onCtaClick?: () => void;
  /** Highlight this plan as "Best Value" */
  highlighted?: boolean;
  /** Badge text (e.g. "Most Popular") shown on highlighted plans */
  badge?: string;
}

export interface PricingTableProps {
  /** Section heading */
  title?: string;
  /** Section subtitle */
  subtitle?: string;
  /** Array of plans (recommended: 3) */
  plans: PricingPlan[];
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const CheckIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M4.5 9.5l3 3 6-6" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M5 5l8 8M13 5l-8 8" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/**
 * `PricingTable` – Three-column pricing comparison with "Best Value" highlight.
 *
 * @example
 * ```tsx
 * <PricingTable
 *   title="Simple, transparent pricing"
 *   subtitle="No hidden fees. Cancel any time."
 *   plans={[
 *     {
 *       name: 'Starter',
 *       price: 'Free',
 *       features: [
 *         { text: '5 projects', included: true },
 *         { text: 'Community support', included: true },
 *         { text: 'API access', included: false },
 *       ],
 *       ctaLabel: 'Get Started',
 *     },
 *     {
 *       name: 'Pro',
 *       price: '$29',
 *       period: '/month',
 *       highlighted: true,
 *       badge: 'Best Value',
 *       features: [
 *         { text: 'Unlimited projects', included: true },
 *         { text: 'Priority support', included: true },
 *         { text: 'API access', included: true },
 *       ],
 *       ctaLabel: 'Start Free Trial',
 *     },
 *     {
 *       name: 'Enterprise',
 *       price: '$99',
 *       period: '/month',
 *       features: [
 *         { text: 'Unlimited everything', included: true },
 *         { text: 'Dedicated support', included: true },
 *         { text: 'Custom integrations', included: true },
 *       ],
 *       ctaLabel: 'Contact Sales',
 *     },
 *   ]}
 * />
 * ```
 */
export const PricingTable: React.FC<PricingTableProps> = ({
  title,
  subtitle,
  plans,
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

      <div className={styles.grid}>
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={cn(styles.card, plan.highlighted && styles.cardHighlighted)}
          >
            {plan.badge && plan.highlighted && (
              <span className={styles.badge}>{plan.badge}</span>
            )}

            <h3 className={styles.planName}>{plan.name}</h3>
            {plan.description && <p className={styles.planDesc}>{plan.description}</p>}

            <div className={styles.priceRow}>
              <span className={styles.price}>{plan.price}</span>
              {plan.period && <span className={styles.period}>{plan.period}</span>}
            </div>

            <ul className={styles.featureList}>
              {plan.features.map((f, fi) => (
                <li key={fi} className={cn(styles.featureItem, !f.included && styles.featureExcluded)}>
                  {f.included ? <CheckIcon /> : <CrossIcon />}
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>

            {plan.ctaLabel && (
              plan.ctaHref ? (
                <a
                  href={plan.ctaHref}
                  className={cn(styles.cta, plan.highlighted && styles.ctaHighlighted)}
                >
                  {plan.ctaLabel}
                </a>
              ) : (
                <button
                  type="button"
                  className={cn(styles.cta, plan.highlighted && styles.ctaHighlighted)}
                  onClick={plan.onCtaClick}
                >
                  {plan.ctaLabel}
                </button>
              )
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
