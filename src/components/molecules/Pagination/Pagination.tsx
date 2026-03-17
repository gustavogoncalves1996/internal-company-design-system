import React from 'react';
import styles from './Pagination.module.css';
import { cn } from '../../../utils/cn';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblings?: number;
  size?: 'sm' | 'md';
  className?: string;
}

function range(start: number, end: number) {
  const result: number[] = [];
  for (let i = start; i <= end; i++) result.push(i);
  return result;
}

function getPages(current: number, total: number, siblings: number): (number | 'dots')[] {
  const totalNumbers = siblings * 2 + 5;
  if (totalNumbers >= total) return range(1, total);

  const leftIdx = Math.max(current - siblings, 1);
  const rightIdx = Math.min(current + siblings, total);
  const showLeftDots = leftIdx > 2;
  const showRightDots = rightIdx < total - 1;

  if (!showLeftDots && showRightDots) {
    const left = range(1, 3 + 2 * siblings);
    return [...left, 'dots', total];
  }
  if (showLeftDots && !showRightDots) {
    const right = range(total - (2 + 2 * siblings), total);
    return [1, 'dots', ...right];
  }
  return [1, 'dots', ...range(leftIdx, rightIdx), 'dots', total];
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  siblings = 1,
  size = 'md',
  className,
}) => {
  if (totalPages <= 1) return null;
  const pages = getPages(currentPage, totalPages, siblings);

  return (
    <nav aria-label="Paginação" className={cn(styles.pagination, styles[size], className)}>
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={styles.arrow}
        aria-label="Página anterior"
      >
        ‹
      </button>

      {pages.map((p, i) =>
        p === 'dots' ? (
          <span key={`dots-${i}`} className={styles.dots}>…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={cn(styles.page, p === currentPage && styles.active)}
            aria-current={p === currentPage ? 'page' : undefined}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={styles.arrow}
        aria-label="Próxima página"
      >
        ›
      </button>
    </nav>
  );
};
