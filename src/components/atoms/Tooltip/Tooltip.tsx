/**
 * @fileoverview Tooltip component — accessible floating information label.
 *
 * @props
 * | Prop      | Type                                     | Default  | Description              |
 * |-----------|------------------------------------------|----------|--------------------------|
 * | content   | ReactNode                                | —        | Tooltip content          |
 * | position  | 'top' \| 'bottom' \| 'left' \| 'right'  | 'top'    | Placement direction      |
 * | delay     | number                                   | 200      | Show delay in ms         |
 *
 * @example
 * ```tsx
 * <Tooltip content="Save your progress">
 *   <Button>Save</Button>
 * </Tooltip>
 * ```
 */

import React, { useState, useRef, useCallback } from 'react';
import type { ReactNode, ReactElement } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Tooltip.module.css';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  position?: TooltipPosition;
  delay?: number;
  children: ReactElement;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = 'top',
  delay = 200,
  children,
}) => {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback(() => {
    timeoutRef.current = setTimeout(() => setVisible(true), delay);
  }, [delay]);

  const hide = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(false);
  }, []);

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && (
        <div
          className={cn(styles.tooltip, styles[`position-${position}`])}
          role="tooltip"
        >
          {content}
          <span className={styles.arrow} aria-hidden="true" />
        </div>
      )}
    </div>
  );
};

Tooltip.displayName = 'Tooltip';
