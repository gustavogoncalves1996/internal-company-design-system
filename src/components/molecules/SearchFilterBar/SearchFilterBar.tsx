import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import styles from './SearchFilterBar.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface SearchSuggestion {
  id: string;
  label: string;
  /** Optional category/type hint shown beside the label */
  hint?: string;
}

export interface FilterCategory {
  id: string;
  label: string;
  options: { value: string; label: string; count?: number }[];
}

export interface SearchFilterBarProps {
  /** Placeholder for the search input */
  placeholder?: string;
  /** Current search query (controlled) */
  query?: string;
  /** Called on query change */
  onQueryChange?: (query: string) => void;
  /** Called when user submits the search */
  onSearch?: (query: string) => void;
  /** Autocomplete suggestions */
  suggestions?: SearchSuggestion[];
  /** Called when a suggestion is selected */
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  /** If `true`, shows a loading spinner in the search bar */
  loading?: boolean;
  /** Extra className */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `SearchFilterBar` – Marketplace search input with autocomplete.
 *
 * Provides a search field with live suggestion dropdown, keyboard
 * navigation (ArrowUp/Down, Enter, Escape), and ARIA combobox pattern.
 *
 * @example
 * ```tsx
 * <SearchFilterBar
 *   placeholder="Buscar produtos ou serviços..."
 *   query={query}
 *   onQueryChange={setQuery}
 *   onSearch={handleSearch}
 *   suggestions={suggestions}
 *   onSuggestionSelect={(s) => router.push(`/item/${s.id}`)}
 *   loading={isSearching}
 * />
 * ```
 */
export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  placeholder = 'Buscar produtos ou serviços...',
  query = '',
  onQueryChange,
  onSearch,
  suggestions = [],
  onSuggestionSelect,
  loading = false,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const showSuggestions = open && suggestions.length > 0 && query.length > 0;

  /* Close on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onQueryChange?.(e.target.value);
    setActiveIdx(-1);
    setOpen(true);
  };

  const submit = useCallback(
    (value: string) => {
      onSearch?.(value);
      setOpen(false);
    },
    [onSearch],
  );

  const selectSuggestion = useCallback(
    (s: SearchSuggestion) => {
      onQueryChange?.(s.label);
      onSuggestionSelect?.(s);
      setOpen(false);
      inputRef.current?.focus();
    },
    [onQueryChange, onSuggestionSelect],
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions) {
      if (e.key === 'Enter') submit(query);
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIdx((p) => (p + 1) % suggestions.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIdx((p) => (p <= 0 ? suggestions.length - 1 : p - 1));
        break;
      case 'Enter':
        e.preventDefault();
        if (activeIdx >= 0) selectSuggestion(suggestions[activeIdx]);
        else submit(query);
        break;
      case 'Escape':
        setOpen(false);
        break;
    }
  };

  return (
    <div className={cn(styles.wrapper, className)} ref={wrapRef}>
      <div className={styles.inputWrap}>
        {/* Search icon */}
        <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <input
          ref={inputRef}
          type="search"
          className={styles.input}
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-expanded={showSuggestions}
          aria-controls={listboxId}
          aria-activedescendant={activeIdx >= 0 ? `suggestion-${activeIdx}` : undefined}
          aria-autocomplete="list"
          aria-label="Search marketplace"
        />

        {loading && <span className={styles.spinner} aria-label="Searching" />}

        {query.length > 0 && !loading && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => { onQueryChange?.(''); inputRef.current?.focus(); }}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && (
        <ul id={listboxId} className={styles.suggestions} role="listbox">
          {suggestions.map((s, i) => (
            <li
              key={s.id}
              id={`suggestion-${i}`}
              className={cn(styles.suggestionItem, i === activeIdx && styles.suggestionActive)}
              role="option"
              aria-selected={i === activeIdx}
              onMouseEnter={() => setActiveIdx(i)}
              onClick={() => selectSuggestion(s)}
            >
              <span className={styles.suggestionLabel}>{s.label}</span>
              {s.hint && <span className={styles.suggestionHint}>{s.hint}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
