/**
 * @fileoverview Framer Motion micro-interaction primitives.
 *
 * @description
 * Reusable animation wrappers that provide hover effects, page transitions,
 * cart-drawer slide animation, and layout-morphing grid helpers.
 * All components are thin wrappers around framer-motion — consumers only
 * install `framer-motion` once and import these ready-made presets.
 *
 * @example
 * ```tsx
 * import { FadeIn, SlideUp, HoverScale, CartDrawer, AnimatedGrid } from '@company/design-system';
 *
 * <FadeIn><Card>...</Card></FadeIn>
 *
 * <HoverScale>
 *   <ProductCard ... />
 * </HoverScale>
 *
 * <CartDrawer isOpen={open} onClose={close}>
 *   ...items
 * </CartDrawer>
 * ```
 */

import React from 'react';
import type { ReactNode, CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants, Transition } from 'framer-motion';

/* ================================================================
   Shared Transitions
   ================================================================ */

const springTransition: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
};

const easeTransition: Transition = {
  duration: 0.35,
  ease: [0.4, 0, 0.2, 1],
};

/* ================================================================
   A) FadeIn — simple opacity entrance
   ================================================================ */

export interface FadeInProps {
  children: ReactNode;
  /** Delay in seconds */
  delay?: number;
  /** Duration in seconds */
  duration?: number;
  className?: string;
  style?: CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.4,
  className,
  style,
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration, delay, ease: 'easeOut' }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

FadeIn.displayName = 'FadeIn';

/* ================================================================
   B) SlideUp — slide-up entrance with fade
   ================================================================ */

export interface SlideUpProps {
  children: ReactNode;
  /** Vertical offset in px */
  offset?: number;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}

export const SlideUp: React.FC<SlideUpProps> = ({
  children,
  offset = 24,
  delay = 0,
  duration = 0.45,
  className,
  style,
}) => (
  <motion.div
    initial={{ opacity: 0, y: offset }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: offset }}
    transition={{ duration, delay, ease: [0.4, 0, 0.2, 1] }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

SlideUp.displayName = 'SlideUp';

/* ================================================================
   C) HoverScale — hover lift/scale effect for cards & buttons
   ================================================================ */

export interface HoverScaleProps {
  children: ReactNode;
  /** Scale factor on hover */
  scale?: number;
  /** Y translate on hover (px) */
  lift?: number;
  className?: string;
  style?: CSSProperties;
}

export const HoverScale: React.FC<HoverScaleProps> = ({
  children,
  scale = 1.03,
  lift = -4,
  className,
  style,
}) => (
  <motion.div
    whileHover={{ scale, y: lift }}
    whileTap={{ scale: 0.98 }}
    transition={springTransition}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

HoverScale.displayName = 'HoverScale';

/* ================================================================
   D) PageTransition — wraps route content for enter/exit animation
   ================================================================ */

const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export interface PageTransitionProps {
  children: ReactNode;
  /** Unique key for AnimatePresence (usually pathname) */
  pageKey: string;
  className?: string;
  style?: CSSProperties;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  pageKey,
  className,
  style,
}) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={pageKey}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={easeTransition}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);

PageTransition.displayName = 'PageTransition';

/* ================================================================
   E) CartDrawer — lateral slide drawer (right-side)
   ================================================================ */

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Width of drawer */
  width?: string | number;
  /** Side from which the drawer slides */
  side?: 'left' | 'right';
  /** Show semi-transparent backdrop */
  showOverlay?: boolean;
  className?: string;
  style?: CSSProperties;
}

const overlayStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,.45)',
  zIndex: 1000,
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  children,
  width = 380,
  side = 'right',
  showOverlay = true,
  className,
  style,
}) => {
  const xHidden = side === 'right' ? '100%' : '-100%';

  const drawerStyle: CSSProperties = {
    position: 'fixed',
    top: 0,
    bottom: 0,
    [side]: 0,
    width: typeof width === 'number' ? `${width}px` : width,
    background: 'var(--ds-color-bg, #fff)',
    boxShadow: 'var(--ds-shadow-xl, 0 20px 40px rgba(0,0,0,.15))',
    zIndex: 1001,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    ...style,
  };

  // Close on Escape
  React.useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {showOverlay && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={overlayStyle}
              onClick={onClose}
              aria-hidden
            />
          )}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrinho"
            className={className}
            style={drawerStyle}
            initial={{ x: xHidden }}
            animate={{ x: 0 }}
            exit={{ x: xHidden }}
            transition={{ type: 'spring', stiffness: 350, damping: 35 }}
          >
            {children}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

CartDrawer.displayName = 'CartDrawer';

/* ================================================================
   F) AnimatedGrid — layout morphing grid (filter transitions)
   ================================================================ */

export interface AnimatedGridProps {
  children: ReactNode;
  /** CSS columns value */
  columns?: string;
  gap?: string | number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Wrap each child item with `<motion.div layout>` externally. The grid
 * itself is an `AnimatePresence` that handles enter/exit of items.
 *
 * @example
 * ```tsx
 * <AnimatedGrid columns="repeat(auto-fill, minmax(250px, 1fr))">
 *   <AnimatePresence>
 *     {filteredItems.map(item => (
 *       <motion.div key={item.id} layout animate={{ opacity:1 }} exit={{ opacity:0 }}>
 *         <ProductCard ... />
 *       </motion.div>
 *     ))}
 *   </AnimatePresence>
 * </AnimatedGrid>
 * ```
 */
export const AnimatedGrid: React.FC<AnimatedGridProps> = ({
  children,
  columns = 'repeat(auto-fill, minmax(260px, 1fr))',
  gap = 16,
  className,
  style,
}) => (
  <motion.div
    layout
    className={className}
    style={{
      display: 'grid',
      gridTemplateColumns: columns,
      gap: typeof gap === 'number' ? `${gap}px` : gap,
      ...style,
    }}
  >
    {children}
  </motion.div>
);

AnimatedGrid.displayName = 'AnimatedGrid';

/* ================================================================
   G) StaggerChildren — staggers child animation
   ================================================================ */

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export interface StaggerChildrenProps {
  children: ReactNode;
  /** Stagger delay between items in seconds */
  stagger?: number;
  className?: string;
  style?: CSSProperties;
}

export const StaggerChildren: React.FC<StaggerChildrenProps> = ({
  children,
  stagger = 0.06,
  className,
  style,
}) => (
  <motion.div
    variants={{
      ...staggerContainer,
      visible: { transition: { staggerChildren: stagger } },
    }}
    initial="hidden"
    animate="visible"
    className={className}
    style={style}
  >
    {React.Children.map(children, (child) =>
      child ? (
        <motion.div variants={staggerItem} transition={easeTransition}>
          {child}
        </motion.div>
      ) : null
    )}
  </motion.div>
);

StaggerChildren.displayName = 'StaggerChildren';
