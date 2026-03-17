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
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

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
    },
    [onChange]
  );

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Focus search on open
  useEffect(() => {
    if (isOpen && searchable && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isOpen, searchable]);

  return (
    <div
      ref={wrapperRef}
      className={cn(styles.wrapper, fullWidth && styles.fullWidth, className)}
    >
      {label && <label className={styles.label}>{label}</label>}
      <button
        type="button"
        className={cn(styles.trigger, error && styles.error, disabled && styles.disabled)}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={label ? `${id}-label` : undefined}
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
        <div className={styles.listbox} role="listbox">
          {searchable && (
            <div className={styles.searchWrapper}>
              <input
                ref={searchRef}
                className={styles.searchInput}
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search options"
              />
            </div>
          )}
          {filteredOptions.length === 0 && (
            <div className={styles.empty}>No results found</div>
          )}
          {filteredOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={opt.value === value}
              className={cn(
                styles.option,
                opt.value === value && styles.selected,
                opt.disabled && styles.optionDisabled
              )}
              onClick={() => !opt.disabled && handleSelect(opt.value)}
              disabled={opt.disabled}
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
