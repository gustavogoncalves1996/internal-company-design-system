/**
 * @fileoverview Tabs component — accessible tabbed content navigation.
 *
 * @props
 * | Prop        | Type          | Default     | Description                   |
 * |-------------|---------------|-------------|-------------------------------|
 * | tabs        | TabItem[]     | —           | Array of tab items            |
 * | defaultIndex| number        | 0           | Initially active tab          |
 * | variant     | 'underline'\|'pills'\|'enclosed' | 'underline' | Tab style  |
 * | fullWidth   | boolean       | false       | Stretch tabs to full width    |
 * | onChange    | (idx) => void | —           | Tab change callback           |
 *
 * @example
 * ```tsx
 * <Tabs tabs={[
 *   { label: 'Overview', content: <Overview /> },
 *   { label: 'Features', content: <Features /> },
 *   { label: 'Pricing', content: <Pricing />, badge: 'New' },
 * ]} />
 * ```
 */

import React, { useState, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Tabs.module.css';

export interface TabItem {
  label: string;
  content: ReactNode;
  disabled?: boolean;
  badge?: string;
  icon?: ReactNode;
}

export type TabsVariant = 'underline' | 'pills' | 'enclosed';

export interface TabsProps {
  tabs: TabItem[];
  defaultIndex?: number;
  variant?: TabsVariant;
  fullWidth?: boolean;
  onChange?: (index: number) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultIndex = 0,
  variant = 'underline',
  fullWidth = false,
  onChange,
  className,
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const handleSelect = useCallback(
    (index: number) => {
      setActiveIndex(index);
      onChange?.(index);
    },
    [onChange]
  );

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
      while (tabs[nextIndex].disabled && nextIndex !== index) {
        nextIndex = (nextIndex + 1) % tabs.length;
      }
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
      while (tabs[nextIndex].disabled && nextIndex !== index) {
        nextIndex = (nextIndex - 1 + tabs.length) % tabs.length;
      }
    } else if (e.key === 'Home') {
      nextIndex = tabs.findIndex((t) => !t.disabled);
    } else if (e.key === 'End') {
      for (let i = tabs.length - 1; i >= 0; i--) {
        if (!tabs[i].disabled) { nextIndex = i; break; }
      }
    } else {
      return;
    }
    e.preventDefault();
    tabsRef.current[nextIndex]?.focus();
    handleSelect(nextIndex);
  };

  return (
    <div className={cn(styles.tabs, className)}>
      <div
        className={cn(styles.tabList, styles[`variant-${variant}`], fullWidth && styles.fullWidth)}
        role="tablist"
        aria-orientation="horizontal"
      >
        {tabs.map((tab, i) => (
          <button
            key={i}
            ref={(el) => { tabsRef.current[i] = el; }}
            role="tab"
            id={`tab-${i}`}
            aria-selected={activeIndex === i}
            aria-controls={`tabpanel-${i}`}
            tabIndex={activeIndex === i ? 0 : -1}
            disabled={tab.disabled}
            className={cn(
              styles.tab,
              activeIndex === i && styles.active,
              tab.disabled && styles.disabled
            )}
            onClick={() => handleSelect(i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            type="button"
          >
            {tab.icon && <span className={styles.tabIcon}>{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge && <span className={styles.tabBadge}>{tab.badge}</span>}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={i}
          id={`tabpanel-${i}`}
          role="tabpanel"
          aria-labelledby={`tab-${i}`}
          hidden={activeIndex !== i}
          className={styles.panel}
          tabIndex={0}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
};

Tabs.displayName = 'Tabs';
