/**
 * @fileoverview Accordion component — collapsible content sections.
 *
 * @props
 * | Prop            | Type                          | Default  | Description                   |
 * |-----------------|-------------------------------|----------|-------------------------------|
 * | items           | AccordionItem[]               | —        | Array of accordion items      |
 * | allowMultiple   | boolean                       | false    | Allow multiple open items     |
 * | defaultOpenIndex| number[]                      | []       | Indices open by default       |
 *
 * @example
 * ```tsx
 * <Accordion items={[
 *   { title: 'What is React?', content: 'A library for...' },
 *   { title: 'Why TypeScript?', content: 'Type safety...' },
 * ]} />
 * ```
 */

import React, { useState, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Accordion.module.css';

export interface AccordionItem {
  title: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIndex?: number[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultOpenIndex = [],
  className,
}) => {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set(defaultOpenIndex));
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = useCallback(
    (index: number) => {
      setOpenIndices((prev) => {
        const next = new Set(allowMultiple ? prev : []);
        if (prev.has(index)) {
          next.delete(index);
        } else {
          next.add(index);
        }
        return next;
      });
    },
    [allowMultiple]
  );

  const focusTrigger = (index: number) => {
    triggerRefs.current[index]?.focus();
  };

  const getEnabledIndices = () =>
    items.map((_, i) => i).filter((i) => !items[i].disabled);

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const enabled = getEnabledIndices();
    const currentPos = enabled.indexOf(index);
    if (currentPos === -1) return;

    switch (e.key) {
      case 'ArrowDown': {
        e.preventDefault();
        const next = enabled[(currentPos + 1) % enabled.length];
        focusTrigger(next);
        break;
      }
      case 'ArrowUp': {
        e.preventDefault();
        const prev = enabled[(currentPos - 1 + enabled.length) % enabled.length];
        focusTrigger(prev);
        break;
      }
      case 'Home': {
        e.preventDefault();
        focusTrigger(enabled[0]);
        break;
      }
      case 'End': {
        e.preventDefault();
        focusTrigger(enabled[enabled.length - 1]);
        break;
      }
    }
  };

  return (
    <div className={cn(styles.accordion, className)}>
      {items.map((item, index) => {
        const isOpen = openIndices.has(index);
        const id = `accordion-panel-${index}`;
        const triggerId = `accordion-trigger-${index}`;

        return (
          <div key={index} className={cn(styles.item, isOpen && styles.open)}>
            <button
              id={triggerId}
              ref={(el) => { triggerRefs.current[index] = el; }}
              className={styles.trigger}
              onClick={() => !item.disabled && toggle(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              aria-expanded={isOpen}
              aria-controls={id}
              aria-disabled={item.disabled || undefined}
              disabled={item.disabled}
              type="button"
            >
              <span className={styles.triggerText}>{item.title}</span>
              <svg
                className={cn(styles.chevron, isOpen && styles.chevronOpen)}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div
              id={id}
              role="region"
              aria-labelledby={triggerId}
              className={cn(styles.panel, isOpen && styles.panelOpen)}
            >
              <div className={styles.panelContent}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

Accordion.displayName = 'Accordion';
