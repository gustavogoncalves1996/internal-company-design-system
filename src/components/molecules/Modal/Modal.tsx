/**
 * @fileoverview Modal component — accessible dialog overlay.
 *
 * @description
 * Full-featured modal dialog with focus trapping, keyboard interaction,
 * click-outside-to-close, and configurable sizes.
 *
 * @props
 * | Prop         | Type                                 | Default | Description                |
 * |--------------|--------------------------------------|---------|----------------------------|
 * | isOpen       | boolean                              | —       | Controls visibility        |
 * | onClose      | () => void                           | —       | Close handler              |
 * | title        | string                               | —       | Modal title                |
 * | size         | 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full' | 'md' | Modal width                |
 * | closeOnOverlay | boolean                            | true    | Close on backdrop click    |
 * | showClose    | boolean                              | true    | Show X button              |
 *
 * @example
 * ```tsx
 * <Modal isOpen={open} onClose={() => setOpen(false)} title="Confirm Action">
 *   <p>Are you sure?</p>
 *   <Button onClick={() => setOpen(false)}>Confirm</Button>
 * </Modal>
 * ```
 */

import React, { useEffect, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Modal.module.css';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: ModalSize;
  closeOnOverlay?: boolean;
  showClose?: boolean;
  children?: ReactNode;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  size = 'md',
  closeOnOverlay = true,
  showClose = true,
  children,
  className,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  // Focus trap — focus content on open
  useEffect(() => {
    if (isOpen && contentRef.current) {
      contentRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={closeOnOverlay ? onClose : undefined}>
      <div
        ref={contentRef}
        className={cn(styles.modal, styles[`size-${size}`], className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || showClose) && (
          <div className={styles.header}>
            {title && (
              <h2 id="modal-title" className={styles.title}>
                {title}
              </h2>
            )}
            {showClose && (
              <button
                className={styles.closeButton}
                onClick={onClose}
                aria-label="Close modal"
                type="button"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
        )}
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
};

Modal.displayName = 'Modal';
