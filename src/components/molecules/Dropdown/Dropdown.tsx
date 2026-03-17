/**
 * @fileoverview Dropdown component — accessible select/menu.
 *
 * @props
 * | Prop         | Type                     | Default       | Description                  |
 * |--------------|--------------------------|---------------|------------------------------|
 * | options      | DropdownOption[]          | —             | List of options              |
 * | value        | string                   | —             | Selected value (controlled)  |
 * | defaultValue | string                   | —             | Default selected value       |
 * | onChange     | (value: string) => void  | —             | Change callback              |
 * | placeholder  | string                   | 'Select...'   | Placeholder text             |
 * | label        | string                   | —             | Label text                   |
 * | error        | string                   | —             | Error message                |
 * | disabled     | boolean                  | false         | Disable interaction          |
 * | searchable   | boolean                  | false         | Enable search filter         |
 *
 * @example
 * ```tsx
 * <Dropdown
 *   label="Country"
 *   options={[
 *     { value: 'us', label: 'United States' },
 *     { value: 'br', label: 'Brazil' },
 *   ]}
 *   onChange={(v) => console.log(v)}
 * />
 * ```
 */

import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Dropdown.module.css';

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownProps {
  options: DropdownOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  disabled?: boolean;
  searchable?: boolean;
  fullWidth?: boolean;
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = 'Select...',
  label,
  error,
  disabled = false,
  searchable = false,
  fullWidth = false,
  className,
}) => {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  const [search, setSearch] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const selectedOption = options.find((o) => o.value === value);

  const filteredOptions = searchable && search
    ? options.filter((o) => o.label.toLowerCase().includes(search.toLowerCase()))
    : options;

  const handleSelect = useCallback(
    (val: string) => {
      setInternalValue(val);
      onChange?.(val);
      setIsOpen(false);
      setSearch('');
      setFocusedIndex(-1);
      triggerRef.current?.focus();
    },
    [onChange]
  );

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
        setFocusedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Focus search on open, or first option
  useEffect(() => {
    if (isOpen && searchable && searchRef.current) {
      searchRef.current.focus();
    } else if (isOpen && !searchable) {
      // Focus the selected option or the first one
      const idx = filteredOptions.findIndex((o) => o.value === value);
      const initial = idx >= 0 ? idx : 0;
      setFocusedIndex(initial);
    }
  }, [isOpen, searchable]);

  // Scroll focused option into view
  useEffect(() => {
    if (focusedIndex >= 0 && optionRefs.current[focusedIndex]) {
      optionRefs.current[focusedIndex]?.focus();
    }
  }, [focusedIndex]);

  // Find next non-disabled index
  const findNextIndex = (current: number, direction: 1 | -1): number => {
    let next = current + direction;
    while (next >= 0 && next < filteredOptions.length) {
      if (!filteredOptions[next].disabled) return next;
      next += direction;
    }
    return current;
  };

  // Keyboard handler for listbox
  const handleListboxKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown': {
        e.preventDefault();
        setFocusedIndex((i) => findNextIndex(i, 1));
        break;
      }
      case 'ArrowUp': {
        e.preventDefault();
        setFocusedIndex((i) => findNextIndex(i, -1));
        break;
      }
      case 'Home': {
        e.preventDefault();
        const first = filteredOptions.findIndex((o) => !o.disabled);
        if (first >= 0) setFocusedIndex(first);
        break;
      }
      case 'End': {
        e.preventDefault();
        for (let i = filteredOptions.length - 1; i >= 0; i--) {
          if (!filteredOptions[i].disabled) { setFocusedIndex(i); break; }
        }
        break;
      }
      case 'Enter':
      case ' ': {
        e.preventDefault();
        const opt = filteredOptions[focusedIndex];
        if (opt && !opt.disabled) handleSelect(opt.value);
        break;
      }
      case 'Escape': {
        e.preventDefault();
        setIsOpen(false);
        setSearch('');
        setFocusedIndex(-1);
        triggerRef.current?.focus();
        break;
      }
      case 'Tab': {
        setIsOpen(false);
        setSearch('');
        setFocusedIndex(-1);
        break;
      }
    }
  };

  // Keyboard handler for trigger button
  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  const listboxId = `${id}-listbox`;
  const activeDescendant = focusedIndex >= 0 ? `${id}-option-${focusedIndex}` : undefined;

  return (
    <div
      ref={wrapperRef}
      className={cn(styles.wrapper, fullWidth && styles.fullWidth, className)}
    >
      {label && <label id={`${id}-label`} className={styles.label}>{label}</label>}
      <button
        ref={triggerRef}
        type="button"
        className={cn(styles.trigger, error && styles.error, disabled && styles.disabled)}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={label ? `${id}-label` : undefined}
        aria-controls={isOpen ? listboxId : undefined}
        disabled={disabled}
      >
        <span className={selectedOption ? styles.value : styles.placeholder}>
          {selectedOption?.label || placeholder}
        </span>
        <svg
          className={cn(styles.chevron, isOpen && styles.chevronOpen)}
          width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {isOpen && (
        <div
          id={listboxId}
          className={styles.listbox}
          role="listbox"
          aria-activedescendant={activeDescendant}
          onKeyDown={handleListboxKeyDown}
        >
          {searchable && (
            <div className={styles.searchWrapper}>
              <input
                ref={searchRef}
                className={styles.searchInput}
                placeholder="Search..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setFocusedIndex(0); }}
                onKeyDown={handleListboxKeyDown}
                aria-label="Search options"
              />
            </div>
          )}
          {filteredOptions.length === 0 && (
            <div className={styles.empty}>No results found</div>
          )}
          {filteredOptions.map((opt, idx) => (
            <button
              key={opt.value}
              ref={(el) => { optionRefs.current[idx] = el; }}
              id={`${id}-option-${idx}`}
              type="button"
              role="option"
              aria-selected={opt.value === value}
              className={cn(
                styles.option,
                opt.value === value && styles.selected,
                idx === focusedIndex && styles.focused,
                opt.disabled && styles.optionDisabled
              )}
              onClick={() => !opt.disabled && handleSelect(opt.value)}
              onMouseEnter={() => setFocusedIndex(idx)}
              disabled={opt.disabled}
              tabIndex={-1}
            >
              {opt.label}
              {opt.value === value && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
      {error && <p className={styles.errorText} role="alert">{error}</p>}
    </div>
  );
};

Dropdown.displayName = 'Dropdown';
