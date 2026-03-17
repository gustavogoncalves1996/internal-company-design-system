/**
 * @fileoverview Toast notification system — context-driven, stacked, auto-dismiss.
 *
 * @description
 * Drop `<ToastProvider>` at the root; call `useToast()` anywhere to push
 * success / error / warning / info notifications. Toasts stack top-right,
 * auto-dismiss after a configurable duration, and support manual dismiss.
 *
 * @example
 * ```tsx
 * // In root:
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 *
 * // Anywhere:
 * const { toast } = useToast();
 * toast({ variant: 'success', title: 'Pedido criado!', description: 'Código #1234' });
 * ```
 */

import React, {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  useRef,
} from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Toast.module.css';

/* ── Types ─── */

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastData {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  /** Duration in ms. Use `0` for persistent. Default 5000 */
  duration?: number;
}

export interface ToastOptions {
  variant: ToastVariant;
  title: string;
  description?: string;
  duration?: number;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

/* ── Context ─── */

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
};

/* ── Provider ─── */

let toastCounter = 0;

export interface ToastProviderProps {
  children: ReactNode;
  /** Default auto-dismiss in ms */
  defaultDuration?: number;
  /** Maximum simultaneous toasts */
  maxToasts?: number;
  /** Position on screen */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  defaultDuration = 5000,
  maxToasts = 5,
  position = 'top-right',
}) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const dismissAll = useCallback(() => setToasts([]), []);

  const toast = useCallback(
    (options: ToastOptions): string => {
      const id = `toast-${++toastCounter}`;
      const newToast: ToastData = {
        id,
        variant: options.variant,
        title: options.title,
        description: options.description,
        duration: options.duration ?? defaultDuration,
      };
      setToasts((prev) => [...prev.slice(-(maxToasts - 1)), newToast]);
      return id;
    },
    [defaultDuration, maxToasts]
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss, dismissAll }}>
      {children}
      <div
        className={cn(styles.container, styles[position])}
        role="region"
        aria-label="Notificações"
        aria-live="polite"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} data={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

ToastProvider.displayName = 'ToastProvider';

/* ── Single Toast ─── */

interface ToastItemProps {
  data: ToastData;
  onDismiss: (id: string) => void;
}

const variantIcons: Record<ToastVariant, string> = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ',
};

const ToastItem: React.FC<ToastItemProps> = ({ data, onDismiss }) => {
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (data.duration && data.duration > 0) {
      timerRef.current = setTimeout(() => {
        setExiting(true);
        setTimeout(() => onDismiss(data.id), 280);
      }, data.duration);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [data.duration, data.id, onDismiss]);

  const handleDismiss = () => {
    setExiting(true);
    setTimeout(() => onDismiss(data.id), 280);
  };

  return (
    <div
      className={cn(
        styles.toast,
        styles[data.variant],
        exiting && styles.exit
      )}
      role="alert"
    >
      <span className={styles.icon} aria-hidden>
        {variantIcons[data.variant]}
      </span>
      <div className={styles.content}>
        <strong className={styles.title}>{data.title}</strong>
        {data.description && (
          <p className={styles.description}>{data.description}</p>
        )}
      </div>
      <button
        className={styles.dismiss}
        onClick={handleDismiss}
        aria-label="Fechar notificação"
      >
        ✕
      </button>
    </div>
  );
};
