/**
 * @fileoverview Confirmation Modal — pre-built dialog for confirm/cancel flows.
 *
 * @description
 * Wraps the existing Modal component with a footer containing confirm/cancel
 * buttons. Supports a `danger` variant for destructive actions (red button).
 * Fully accessible with auto-focus on the cancel button (safe default).
 *
 * @example
 * ```tsx
 * <ConfirmationModal
 *   isOpen={open}
 *   onClose={() => setOpen(false)}
 *   onConfirm={handleDelete}
 *   title="Excluir produto?"
 *   description="Esta ação não pode ser desfeita."
 *   variant="danger"
 *   confirmLabel="Excluir"
 * />
 * ```
 */

import React, { useRef, useEffect } from 'react';
import { cn } from '../../../utils/cn';
import { Modal } from '../Modal';
import styles from './ConfirmationModal.module.css';

export type ConfirmationVariant = 'default' | 'danger';

export interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description?: string;
  /** Visual style. `danger` shows a red confirm button */
  variant?: ConfirmationVariant;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Show loading spinner on confirm button */
  loading?: boolean;
  /** Icon element rendered above title */
  icon?: React.ReactNode;
  className?: string;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  variant = 'default',
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  loading = false,
  icon,
  className,
}) => {
  const cancelRef = useRef<HTMLButtonElement>(null);

  // Auto-focus cancel on open (safe default)
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => cancelRef.current?.focus());
    }
  }, [isOpen]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      showClose={false}
      className={cn(styles.modal, className)}
    >
      <div className={styles.body}>
        {icon && (
          <div className={cn(styles.iconWrapper, variant === 'danger' && styles.iconDanger)}>
            {icon}
          </div>
        )}
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
      </div>

      <div className={styles.footer}>
        <button
          ref={cancelRef}
          type="button"
          className={styles.cancelBtn}
          onClick={onClose}
          disabled={loading}
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          className={cn(
            styles.confirmBtn,
            variant === 'danger' && styles.confirmDanger
          )}
          onClick={onConfirm}
          disabled={loading}
        >
          {loading && <span className={styles.spinner} aria-hidden />}
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
};

ConfirmationModal.displayName = 'ConfirmationModal';
