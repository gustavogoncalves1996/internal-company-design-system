/**
 * @fileoverview VisuallyHidden — hide content visually but keep it accessible to screen readers.
 *
 * @example
 * ```tsx
 * <button>
 *   <Icon name="close" />
 *   <VisuallyHidden>Fechar menu</VisuallyHidden>
 * </button>
 * ```
 */

import React from 'react';
import type { HTMLAttributes, ReactNode } from 'react';

export interface VisuallyHiddenProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /** If true, becomes visible when focused (skip-link pattern) */
  focusable?: boolean;
}

const hiddenStyles: React.CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  whiteSpace: 'nowrap',
  border: 0,
};

export const VisuallyHidden: React.FC<VisuallyHiddenProps> = ({
  children,
  focusable = false,
  style,
  ...rest
}) => (
  <span
    style={{ ...hiddenStyles, ...style }}
    tabIndex={focusable ? 0 : undefined}
    {...rest}
  >
    {children}
  </span>
);

VisuallyHidden.displayName = 'VisuallyHidden';
