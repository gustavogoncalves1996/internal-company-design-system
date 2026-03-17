/**
 * @fileoverview Navbar component — complex responsive navigation bar.
 *
 * @description
 * Enterprise navigation bar with logo, links, dropdown menus, CTA,
 * mobile hamburger, and theme toggle support.
 *
 * @props
 * | Prop        | Type             | Default   | Description                 |
 * |-------------|------------------|-----------|-----------------------------|
 * | brand       | NavBrand         | —         | Logo/brand config           |
 * | items       | NavItem[]        | []        | Navigation links            |
 * | actions     | ReactNode        | —         | Right-side actions/CTA      |
 * | sticky      | boolean          | true      | Stick to top on scroll      |
 * | transparent | boolean          | false     | Transparent background      |
 *
 * @example
 * ```tsx
 * <Navbar
 *   brand={{ name: 'Acme Inc', logo: '/logo.svg' }}
 *   items={[
 *     { label: 'Products', href: '/products' },
 *     { label: 'Solutions', children: [
 *       { label: 'Enterprise', href: '/enterprise' },
 *       { label: 'Startup', href: '/startup' },
 *     ]},
 *     { label: 'Pricing', href: '/pricing' },
 *   ]}
 *   actions={<Button variant="primary" size="sm">Get Started</Button>}
 * />
 * ```
 */

import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Navbar.module.css';

export interface NavBrand {
  name: string;
  logo?: string;
  href?: string;
}

export interface NavChild {
  label: string;
  href: string;
  description?: string;
  icon?: ReactNode;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
  active?: boolean;
}

export interface NavbarProps {
  brand: NavBrand;
  items?: NavItem[];
  actions?: ReactNode;
  sticky?: boolean;
  transparent?: boolean;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  brand,
  items = [],
  actions,
  sticky = true,
  transparent = false,
  className,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  useEffect(() => {
    if (!sticky) return;
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, [sticky]);

  // Close mobile on resize
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return (
    <nav
      className={cn(
        styles.navbar,
        sticky && styles.sticky,
        scrolled && styles.scrolled,
        transparent && !scrolled && styles.transparent,
        className
      )}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className={styles.container}>
        {/* Brand */}
        <a href={brand.href || '/'} className={styles.brand}>
          {brand.logo && <img src={brand.logo} alt="" className={styles.logo} />}
          <span className={styles.brandName}>{brand.name}</span>
        </a>

        {/* Desktop Links */}
        <div className={styles.desktopNav}>
          {items.map((item, i) => (
            <div
              key={i}
              className={styles.navItemWrapper}
              onMouseEnter={() => item.children && setOpenDropdown(i)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {item.href ? (
                <a
                  href={item.href}
                  className={cn(styles.navLink, item.active && styles.navLinkActive)}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  className={cn(styles.navLink, styles.navButton)}
                  aria-expanded={openDropdown === i}
                  type="button"
                >
                  {item.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M3 5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              )}
              {item.children && openDropdown === i && (
                <div className={styles.dropdown}>
                  {item.children.map((child, j) => (
                    <a key={j} href={child.href} className={styles.dropdownItem}>
                      {child.icon && <span className={styles.dropdownIcon}>{child.icon}</span>}
                      <div>
                        <div className={styles.dropdownLabel}>{child.label}</div>
                        {child.description && (
                          <div className={styles.dropdownDesc}>{child.description}</div>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {actions}
          {/* Mobile Toggle */}
          <button
            className={styles.mobileToggle}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            type="button"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {items.map((item, i) => (
            <div key={i}>
              {item.href ? (
                <a href={item.href} className={styles.mobileLink}>
                  {item.label}
                </a>
              ) : (
                <>
                  <div className={styles.mobileGroupLabel}>{item.label}</div>
                  {item.children?.map((child, j) => (
                    <a key={j} href={child.href} className={styles.mobileLink}>
                      {child.label}
                    </a>
                  ))}
                </>
              )}
            </div>
          ))}
          {actions && <div className={styles.mobileActions}>{actions}</div>}
        </div>
      )}
    </nav>
  );
};

Navbar.displayName = 'Navbar';
