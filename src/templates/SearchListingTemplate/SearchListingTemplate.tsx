import React, { useState, useMemo } from 'react';
import styles from './SearchListingTemplate.module.css';
import { cn } from '../../utils/cn';
import { formatPrice } from '../../utils/currency';

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

export interface SearchProduct {
  id: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  tags?: string[];
  currency?: string;
}

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
  type?: 'checkbox' | 'radio';
}

export type SortOption = { value: string; label: string };

export interface SearchListingTemplateProps {
  products: SearchProduct[];
  filters: FilterGroup[];
  sortOptions?: SortOption[];
  activeFilters?: Record<string, string[]>;
  onFilterChange?: (filterId: string, values: string[]) => void;
  onSortChange?: (sort: string) => void;
  onSearch?: (query: string) => void;
  currentSort?: string;
  searchQuery?: string;
  viewMode?: 'grid' | 'list';
  onViewModeChange?: (mode: 'grid' | 'list') => void;
  onProductClick?: (product: SearchProduct) => void;
  totalResults?: number;
  isLoading?: boolean;
  emptyMessage?: string;
  currency?: string;
  locale?: string;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export const SearchListingTemplate: React.FC<SearchListingTemplateProps> = ({
  products,
  filters,
  sortOptions = [
    { value: 'relevance', label: 'Relevância' },
    { value: 'price-asc', label: 'Menor preço' },
    { value: 'price-desc', label: 'Maior preço' },
    { value: 'rating', label: 'Melhor avaliados' },
  ],
  activeFilters = {},
  onFilterChange,
  onSortChange,
  onSearch,
  currentSort = 'relevance',
  searchQuery = '',
  viewMode: controlledMode,
  onViewModeChange,
  onProductClick,
  totalResults,
  isLoading = false,
  emptyMessage = 'Nenhum produto encontrado.',
  currency = 'BRL',
  locale = 'pt-BR',
  className,
}) => {
  const [internalMode, setInternalMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [internalSearch, setInternalSearch] = useState(searchQuery);

  const viewModeState = controlledMode ?? internalMode;
  const setViewMode = (m: 'grid' | 'list') => { onViewModeChange?.(m); setInternalMode(m); };

  const fp = (v: number) => formatPrice(v, { currency, locale });
  const total = totalResults ?? products.length;

  const toggleFilter = (filterId: string, value: string) => {
    const current = activeFilters[filterId] ?? [];
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    onFilterChange?.(filterId, next);
  };

  const activeCount = useMemo(
    () => Object.values(activeFilters).reduce((a, v) => a + v.length, 0),
    [activeFilters],
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(internalSearch);
  };

  /* ----- Sidebar ----- */
  const sidebar = (
    <aside className={cn(styles.sidebar, mobileFiltersOpen && styles.sidebarOpen)}>
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarTitle}>Filtros{activeCount > 0 && ` (${activeCount})`}</h2>
        <button type="button" className={styles.closeSidebar} onClick={() => setMobileFiltersOpen(false)} aria-label="Fechar filtros">✕</button>
      </div>
      {filters.map((fg) => (
        <fieldset key={fg.id} className={styles.filterGroup}>
          <legend className={styles.filterLegend}>{fg.label}</legend>
          {fg.options.map((opt) => {
            const checked = (activeFilters[fg.id] ?? []).includes(opt.value);
            return (
              <label key={opt.value} className={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleFilter(fg.id, opt.value)}
                  className={styles.filterCheck}
                />
                <span>{opt.label}</span>
                {opt.count !== undefined && <span className={styles.filterCount}>({opt.count})</span>}
              </label>
            );
          })}
        </fieldset>
      ))}
    </aside>
  );

  return (
    <div className={cn(styles.template, className)}>
      {/* Search bar */}
      <form className={styles.searchBar} onSubmit={handleSearchSubmit}>
        <input
          type="search"
          value={internalSearch}
          onChange={(e) => setInternalSearch(e.target.value)}
          placeholder="Pesquisar produtos…"
          className={styles.searchInput}
          aria-label="Pesquisar produtos"
        />
        <button type="submit" className={styles.searchBtn} aria-label="Pesquisar">
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM2 9a7 7 0 1 1 12.45 4.39l3.58 3.58a.75.75 0 1 1-1.06 1.06l-3.58-3.58A7 7 0 0 1 2 9z" clipRule="evenodd" /></svg>
        </button>
      </form>

      <div className={styles.body}>
        {/* Mobile filter toggle */}
        {mobileFiltersOpen && <div className={styles.overlay} onClick={() => setMobileFiltersOpen(false)} aria-hidden="true" />}
        {sidebar}

        <div className={styles.content}>
          {/* Toolbar */}
          <div className={styles.toolbar}>
            <button type="button" className={styles.mobileFilterBtn} onClick={() => setMobileFiltersOpen(true)}>
              ☰ Filtros{activeCount > 0 && ` (${activeCount})`}
            </button>
            <span className={styles.resultCount}>{total} resultado{total !== 1 ? 's' : ''}</span>
            <div className={styles.toolbarRight}>
              <select
                value={currentSort}
                onChange={(e) => onSortChange?.(e.target.value)}
                className={styles.sortSelect}
                aria-label="Ordenar por"
              >
                {sortOptions.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              <div className={styles.viewToggle}>
                <button type="button" className={cn(styles.viewBtn, viewModeState === 'grid' && styles.viewActive)} onClick={() => setViewMode('grid')} aria-label="Grade" aria-pressed={viewModeState === 'grid'}>▦</button>
                <button type="button" className={cn(styles.viewBtn, viewModeState === 'list' && styles.viewActive)} onClick={() => setViewMode('list')} aria-label="Lista" aria-pressed={viewModeState === 'list'}>☰</button>
              </div>
            </div>
          </div>

          {/* Product listing */}
          {isLoading ? (
            <div className={styles.loading}>Carregando…</div>
          ) : products.length === 0 ? (
            <div className={styles.empty}>{emptyMessage}</div>
          ) : (
            <div className={cn(styles.productGrid, viewModeState === 'list' && styles.listView)}>
              {products.map((p) => (
                <article
                  key={p.id}
                  className={styles.productCard}
                  onClick={() => onProductClick?.(p)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => { if (e.key === 'Enter') onProductClick?.(p); }}
                >
                  <div className={styles.cardImage}>
                    <img src={p.image} alt={p.title} />
                  </div>
                  <div className={styles.cardBody}>
                    <span className={styles.cardCategory}>{p.category}</span>
                    <h3 className={styles.cardTitle}>{p.title}</h3>
                    <div className={styles.cardRating}>
                      <span className={styles.cardStars}>{'★'.repeat(Math.round(p.rating))}{'☆'.repeat(5 - Math.round(p.rating))}</span>
                      <span className={styles.cardReviewCount}>({p.reviewCount})</span>
                    </div>
                    <div className={styles.cardPricing}>
                      <span className={styles.cardPrice}>{fp(p.price)}</span>
                      {p.originalPrice && <span className={styles.cardOriginal}>{fp(p.originalPrice)}</span>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
