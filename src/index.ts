/**
 * Internal Company Design System
 * ================================
 * Enterprise-grade React component library built with
 * Atomic Design, TypeScript, CSS Modules, and WAI-ARIA.
 *
 * @packageDocumentation
 */

/* ---- Tokens ---- */
export {
  spacing,
  radius,
  shadows,
  breakpoints,
  zIndex,
  transitions,
  typography,
  lightColors,
  darkColors,
} from './tokens';
export type {
  DesignTokens,
  ColorTokens,
  ColorScale,
  SemanticColors,
  SurfaceColors,
  TypographyTokens,
  SpacingTokens,
  RadiusTokens,
  ShadowTokens,
  BreakpointTokens,
  ZIndexTokens,
  TransitionTokens,
} from './tokens';

/* ---- Theme ---- */
export { ThemeProvider, useTheme } from './theme';
export type { ThemeMode } from './theme/ThemeProvider';

/* ---- Utils ---- */
export { cn } from './utils/cn';

/* ---- Hooks ---- */
export { useMediaQuery, useBreakpoint } from './hooks/useMediaQuery';

/* ---- Atoms ---- */
export { Button } from './components/atoms/Button';
export type { ButtonProps } from './components/atoms/Button';

export { Input } from './components/atoms/Input';
export type { InputProps } from './components/atoms/Input';

export { Badge } from './components/atoms/Badge';
export type { BadgeProps } from './components/atoms/Badge';

export { Tooltip } from './components/atoms/Tooltip';
export type { TooltipProps } from './components/atoms/Tooltip';

export { Checkbox } from './components/atoms/Checkbox';
export type { CheckboxProps } from './components/atoms/Checkbox';

export { Skeleton } from './components/atoms/Skeleton';
export type { SkeletonProps } from './components/atoms/Skeleton';

/* ---- Molecules ---- */
export { Modal } from './components/molecules/Modal';
export type { ModalProps } from './components/molecules/Modal';

export { Card, BlogCard, ProductCard, InfoCard } from './components/molecules/Card';
export type { CardProps } from './components/molecules/Card';

export { Accordion } from './components/molecules/Accordion';
export type { AccordionProps, AccordionItem } from './components/molecules/Accordion';

export { Tabs } from './components/molecules/Tabs';
export type { TabsProps, TabItem } from './components/molecules/Tabs';

export { Dropdown } from './components/molecules/Dropdown';
export type { DropdownProps, DropdownOption } from './components/molecules/Dropdown';

/* ---- Organisms ---- */
export { Navbar } from './components/organisms/Navbar';
export type { NavbarProps, NavItem as NavbarItem } from './components/organisms/Navbar';

export { Footer } from './components/organisms/Footer';
export type { FooterProps, FooterColumn, FooterSocial, FooterBrand } from './components/organisms/Footer';

export { ContactForm } from './components/organisms/ContactForm';
export type { ContactFormProps, ContactFormField } from './components/organisms/ContactForm';

export { Sidebar } from './components/organisms/Sidebar';
export type { SidebarProps, SidebarItem, SidebarGroup } from './components/organisms/Sidebar';

/* ---- Templates ---- */
export { HeroSection } from './templates/HeroSection';
export type { HeroSectionProps, HeroAction, HeroLayout } from './templates/HeroSection';

export { PricingTable } from './templates/PricingTable';
export type { PricingTableProps, PricingPlan, PricingFeature } from './templates/PricingTable';

export { FeatureGrid } from './templates/FeatureGrid';
export type { FeatureGridProps, FeatureItem } from './templates/FeatureGrid';

export { TestimonialsSlider } from './templates/TestimonialsSlider';
export type { TestimonialsSliderProps, Testimonial } from './templates/TestimonialsSlider';
