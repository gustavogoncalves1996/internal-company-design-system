/**
 * @fileoverview useMarketplaceFilters — filter, sort, and search product/service lists.
 *
 * @description
 * Generic hook that manages URL-friendly filter state for marketplace listings.
 * Works with any item shape via a configurable accessor function.
 *
 * @example
 * ```tsx
 * const { filtered, setSearch, toggleFilter, setSort, activeFilters, search } =
 *   useMarketplaceFilters(products, {
 *     searchFields: ['name', 'description'],
 *     filterDefs: {
 *       category: (item) => item.category,
 *       priceRange: (item) => item.price < 5000 ? 'under50' : 'over50',
 *     },
 *     sortOptions: {
 *       'price-asc': (a, b) => a.price - b.price,
 *       'price-desc': (a, b) => b.price - a.price,
 *       'name-asc': (a, b) => a.name.localeCompare(b.name),
 *       newest: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
 *     },
 *     defaultSort: 'newest',
 *   });
 * ```
 */

import { useState, useMemo, useCallback } from 'react';

/* ── Types ─── */

export type SortFn<T> = (a: T, b: T) => number;

export interface MarketplaceFilterDefs<T> {
  /** Maps a filter key to a function that extracts the filterable value from an item */
  [filterKey: string]: (item: T) => string;
}

export interface UseMarketplaceFiltersOptions<T> {
  /** Fields to search (dot-path strings, shallow only) */
  searchFields: (keyof T)[];
  /** Definitions for categorical filters */
  filterDefs?: MarketplaceFilterDefs<T>;
  /** Named sort comparators */
  sortOptions?: Record<string, SortFn<T>>;
  /** Default sort key */
  defaultSort?: string;
  /** Debounce search in ms @default 0 (instant) */
  debounceMs?: number;
}

export interface ActiveFilters {
  [filterKey: string]: Set<string>;
}

export interface UseMarketplaceFiltersReturn<T> {
  /** Final filtered + sorted list */
  filtered: T[];
  /** Current search query */
  search: string;
  setSearch: (q: string) => void;
  /** Active filter selections */
  activeFilters: ActiveFilters;
  /** Toggle a single filter value on/off */
  toggleFilter: (filterKey: string, value: string) => void;
  /** Set a filter to specific values */
  setFilter: (filterKey: string, values: string[]) => void;
  /** Clear a specific filter or all filters */
  clearFilters: (filterKey?: string) => void;
  /** Current sort key */
  sortKey: string;
  setSort: (key: string) => void;
  /** Total count before filtering */
  totalCount: number;
  /** Filtered count */
  resultCount: number;
}

/* ── Hook ─── */

export function useMarketplaceFilters<T>(
  items: T[],
  options: UseMarketplaceFiltersOptions<T>,
): UseMarketplaceFiltersReturn<T> {
  const { searchFields, filterDefs = {}, sortOptions = {}, defaultSort = '' } = options;

  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});
  const [sortKey, setSort] = useState(defaultSort);

  const toggleFilter = useCallback((filterKey: string, value: string) => {
    setActiveFilters((prev) => {
      const set = new Set(prev[filterKey] ?? []);
      if (set.has(value)) {
        set.delete(value);
      } else {
        set.add(value);
      }
      const next = { ...prev };
      if (set.size === 0) {
        delete next[filterKey];
      } else {
        next[filterKey] = set;
      }
      return next;
    });
  }, []);

  const setFilter = useCallback((filterKey: string, values: string[]) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      if (values.length === 0) {
        delete next[filterKey];
      } else {
        next[filterKey] = new Set(values);
      }
      return next;
    });
  }, []);

  const clearFilters = useCallback((filterKey?: string) => {
    if (filterKey) {
      setActiveFilters((prev) => {
        const next = { ...prev };
        delete next[filterKey];
        return next;
      });
    } else {
      setActiveFilters({});
    }
  }, []);

  const filtered = useMemo(() => {
    let result = [...items];

    // Search
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter((item) =>
        searchFields.some((field) => {
          const val = item[field];
          return typeof val === 'string' && val.toLowerCase().includes(q);
        })
      );
    }

    // Categorical filters
    for (const [key, accessor] of Object.entries(filterDefs)) {
      const selected = activeFilters[key];
      if (selected && selected.size > 0) {
        result = result.filter((item) => selected.has(accessor(item)));
      }
    }

    // Sort
    if (sortKey && sortOptions[sortKey]) {
      result.sort(sortOptions[sortKey]);
    }

    return result;
  }, [items, search, activeFilters, sortKey, searchFields, filterDefs, sortOptions]);

  return {
    filtered,
    search,
    setSearch,
    activeFilters,
    toggleFilter,
    setFilter,
    clearFilters,
    sortKey,
    setSort,
    totalCount: items.length,
    resultCount: filtered.length,
  };
}
