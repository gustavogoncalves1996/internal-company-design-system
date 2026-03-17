import React, { useState, useRef } from 'react';
import styles from './SearchInput.module.css';
import { cn } from '../../../utils/cn';

export interface SearchInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value: controlledValue,
  defaultValue = '',
  onChange,
  onSearch,
  placeholder = 'Pesquisar…',
  size = 'md',
  disabled = false,
  autoFocus = false,
  className,
}) => {
  const [internal, setInternal] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = controlledValue !== undefined;
  const currentValue = isControlled ? controlledValue : internal;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (!isControlled) setInternal(v);
    onChange?.(v);
  };

  const handleClear = () => {
    if (!isControlled) setInternal('');
    onChange?.('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSearch?.(currentValue);
    if (e.key === 'Escape') handleClear();
  };

  return (
    <div className={cn(styles.wrapper, styles[size], className)}>
      <svg className={styles.searchIcon} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM2 9a7 7 0 1 1 12.45 4.39l3.58 3.58a.75.75 0 1 1-1.06 1.06l-3.58-3.58A7 7 0 0 1 2 9z" clipRule="evenodd" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        value={currentValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        className={styles.input}
        aria-label={placeholder}
      />
      {currentValue && (
        <button
          type="button"
          onClick={handleClear}
          className={styles.clearBtn}
          aria-label="Limpar pesquisa"
          tabIndex={-1}
        >
          ✕
        </button>
      )}
    </div>
  );
};
