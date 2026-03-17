/**
 * @fileoverview useCart — shopping cart state management with LocalStorage persistence.
 *
 * @description
 * Provides a context-free hook for managing cart items. State is persisted
 * to `localStorage` under a configurable key and synchronized across tabs
 * via the `storage` event.
 *
 * @example
 * ```tsx
 * const { items, addItem, removeItem, updateQuantity, total, clear, itemCount } = useCart();
 *
 * addItem({ id: 'sku-1', name: 'Produto A', price: 2999, image: '/img.jpg' });
 * updateQuantity('sku-1', 3);
 * removeItem('sku-1');
 * ```
 */

import { useState, useCallback, useEffect, useMemo } from 'react';

/* ── Types ─── */

export interface CartItem {
  /** Unique product / variant identifier */
  id: string;
  name: string;
  /** Price in cents */
  price: number;
  quantity: number;
  image?: string;
  /** Arbitrary variant metadata */
  variant?: Record<string, string>;
  /** Max quantity allowed (stock) */
  maxQuantity?: number;
}

export interface UseCartOptions {
  /** localStorage key @default 'ds-cart' */
  storageKey?: string;
  /** Maximum distinct items allowed @default Infinity */
  maxItems?: number;
}

export interface UseCartReturn {
  items: CartItem[];
  /** Add or increment quantity of an item */
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  /** Remove an item entirely */
  removeItem: (id: string) => void;
  /** Set exact quantity for an item */
  updateQuantity: (id: string, quantity: number) => void;
  /** Empty the cart */
  clear: () => void;
  /** Total price in cents */
  total: number;
  /** Total number of individual items */
  itemCount: number;
  /** Number of distinct SKUs */
  uniqueCount: number;
  /** Check if a specific item is in the cart */
  hasItem: (id: string) => boolean;
  /** Get a specific item */
  getItem: (id: string) => CartItem | undefined;
}

/* ── Helpers ─── */

function loadFromStorage(key: string): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage(key: string, items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    /* quota exceeded — silent */
  }
}

/* ── Hook ─── */

export function useCart(options: UseCartOptions = {}): UseCartReturn {
  const { storageKey = 'ds-cart', maxItems = Infinity } = options;
  const [items, setItems] = useState<CartItem[]>(() => loadFromStorage(storageKey));

  // Persist on change
  useEffect(() => {
    saveToStorage(storageKey, items);
  }, [items, storageKey]);

  // Sync across tabs
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === storageKey && e.newValue) {
        try {
          setItems(JSON.parse(e.newValue));
        } catch { /* ignore */ }
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, [storageKey]);

  const addItem = useCallback(
    (newItem: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === newItem.id);
        if (existing) {
          return prev.map((i) =>
            i.id === newItem.id
              ? {
                  ...i,
                  quantity: Math.min(
                    i.quantity + (newItem.quantity ?? 1),
                    i.maxQuantity ?? Infinity
                  ),
                }
              : i
          );
        }
        if (prev.length >= maxItems) return prev;
        return [...prev, { ...newItem, quantity: newItem.quantity ?? 1 }];
      });
    },
    [maxItems]
  );

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, quantity: Math.min(quantity, i.maxQuantity ?? Infinity) }
          : i
      )
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const total = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items]);
  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const uniqueCount = items.length;

  const hasItem = useCallback((id: string) => items.some((i) => i.id === id), [items]);
  const getItem = useCallback((id: string) => items.find((i) => i.id === id), [items]);

  return { items, addItem, removeItem, updateQuantity, clear, total, itemCount, uniqueCount, hasItem, getItem };
}
