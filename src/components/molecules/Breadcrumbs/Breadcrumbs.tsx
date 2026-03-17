import React from 'react';
import styles from './Breadcrumbs.module.css';
import { cn } from '../../../utils/cn';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  separator = '/',
  className,
}) => (
  <nav aria-label="Breadcrumb" className={cn(styles.breadcrumbs, className)}>
    <ol className={styles.list}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <li key={i} className={styles.item}>
            {isLast ? (
              <span aria-current="page" className={styles.current}>{item.label}</span>
            ) : item.href ? (
              <a href={item.href} className={styles.link}>{item.label}</a>
            ) : item.onClick ? (
              <button type="button" onClick={item.onClick} className={styles.link}>{item.label}</button>
            ) : (
              <span className={styles.link}>{item.label}</span>
            )}
            {!isLast && <span className={styles.separator} aria-hidden="true">{separator}</span>}
          </li>
        );
      })}
    </ol>
  </nav>
);
