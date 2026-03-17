/**
 * @fileoverview Footer component — dynamic multi-column footer.
 *
 * @example
 * ```tsx
 * <Footer
 *   brand={{ name: 'Acme Inc', description: 'Building the future.', logo: '/logo.svg' }}
 *   columns={[
 *     { title: 'Product', links: [{ label: 'Features', href: '/features' }, ...] },
 *     { title: 'Company', links: [{ label: 'About', href: '/about' }, ...] },
 *   ]}
 *   socials={[{ label: 'Twitter', href: 'https://twitter.com', icon: <TwitterIcon /> }]}
 *   copyright="© 2026 Acme Inc. All rights reserved."
 * />
 * ```
 */

import React from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Footer.module.css';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterSocial {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface FooterBrand {
  name: string;
  description?: string;
  logo?: string;
}

export interface FooterProps {
  brand?: FooterBrand;
  columns?: FooterColumn[];
  socials?: FooterSocial[];
  copyright?: string;
  newsletter?: boolean;
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({
  brand,
  columns = [],
  socials = [],
  copyright,
  newsletter = false,
  className,
}) => (
  <footer className={cn(styles.footer, className)} role="contentinfo">
    <div className={styles.container}>
      <div className={styles.grid}>
        {/* Brand Column */}
        {brand && (
          <div className={styles.brandCol}>
            <div className={styles.brandHeader}>
              {brand.logo && <img src={brand.logo} alt="" className={styles.logo} />}
              <span className={styles.brandName}>{brand.name}</span>
            </div>
            {brand.description && <p className={styles.brandDesc}>{brand.description}</p>}
            {socials.length > 0 && (
              <div className={styles.socials}>
                {socials.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className={styles.socialLink}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Link Columns */}
        {columns.map((col, i) => (
          <div key={i} className={styles.linkCol}>
            <h4 className={styles.colTitle}>{col.title}</h4>
            <ul className={styles.linkList}>
              {col.links.map((link, j) => (
                <li key={j}>
                  <a href={link.href} className={styles.link}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter */}
        {newsletter && (
          <div className={styles.newsletterCol}>
            <h4 className={styles.colTitle}>Stay Updated</h4>
            <p className={styles.newsletterDesc}>
              Subscribe to our newsletter for the latest updates.
            </p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className={styles.newsletterInput}
                aria-label="Email for newsletter"
              />
              <button type="submit" className={styles.newsletterBtn}>
                Subscribe
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      {copyright && (
        <div className={styles.bottom}>
          <p className={styles.copyright}>{copyright}</p>
        </div>
      )}
    </div>
  </footer>
);

Footer.displayName = 'Footer';
