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

export { MultiTenantProvider, useMultiTenant, defaultTenant, tenantPresets } from './theme';
export type {
  TenantTheme,
  TenantPalette,
  TenantTypography,
  TenantRadius,
  TenantShadows,
  MultiTenantProviderProps,
} from './theme';

/* ---- Utils ---- */
export { cn } from './utils/cn';
export { formatPrice, getDiscountPercentage, currencySymbols } from './utils/currency';
export type { PriceFormatOptions } from './utils/currency';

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

export { StarRating } from './components/atoms/StarRating';
export type { StarRatingProps } from './components/atoms/StarRating';

export { RangeSlider } from './components/atoms/RangeSlider';
export type { RangeSliderProps } from './components/atoms/RangeSlider';

export { CategoryBadge } from './components/atoms/CategoryBadge';
export type { CategoryBadgeProps } from './components/atoms/CategoryBadge';

export { StatusBadge } from './components/atoms/StatusBadge';
export type { StatusBadgeProps, OrderStatus } from './components/atoms/StatusBadge';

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

export { SearchFilterBar } from './components/molecules/SearchFilterBar';
export type { SearchFilterBarProps, SearchSuggestion, FilterCategory } from './components/molecules/SearchFilterBar';

export { MarketplaceProductCard } from './components/molecules/MarketplaceProductCard';
export type { MarketplaceProductCardProps } from './components/molecules/MarketplaceProductCard';

export { MarketplaceServiceCard } from './components/molecules/MarketplaceServiceCard';
export type { MarketplaceServiceCardProps } from './components/molecules/MarketplaceServiceCard';

export { ConfirmationModal } from './components/molecules/ConfirmationModal';
export type { ConfirmationModalProps, ConfirmationVariant } from './components/molecules/ConfirmationModal';

export { FormField } from './components/molecules/FormField';
export type { FormFieldProps } from './components/molecules/FormField';

/* ---- Organisms ---- */
export { Navbar } from './components/organisms/Navbar';
export type { NavbarProps, NavItem as NavbarItem } from './components/organisms/Navbar';

export { Footer } from './components/organisms/Footer';
export type { FooterProps, FooterColumn, FooterSocial, FooterBrand } from './components/organisms/Footer';

export { ContactForm } from './components/organisms/ContactForm';
export type { ContactFormProps, ContactFormField } from './components/organisms/ContactForm';

export { Sidebar } from './components/organisms/Sidebar';
export type { SidebarProps, SidebarItem, SidebarGroup } from './components/organisms/Sidebar';

export { ProductGallery } from './components/organisms/ProductGallery';
export type { ProductGalleryProps, GalleryMedia } from './components/organisms/ProductGallery';

export { ReviewRatingSystem } from './components/organisms/ReviewRatingSystem';
export type { ReviewRatingSystemProps, Review, ReviewDistribution } from './components/organisms/ReviewRatingSystem';

export { VendorProfileBox } from './components/organisms/VendorProfileBox';
export type { VendorProfileBoxProps, VendorProduct } from './components/organisms/VendorProfileBox';

export { DataTable } from './components/organisms/DataTable';
export type { DataTableColumn, DataTableAction, DataTableProps } from './components/organisms/DataTable';

export { BarChart, LineChart, PieChart, StatCard } from './components/organisms/Chart';
export type {
  ChartDataPoint,
  BarChartProps,
  LineChartProps,
  PieChartProps,
  StatCardProps,
} from './components/organisms/Chart';

export { FileUploader } from './components/organisms/FileUploader';
export type { FileUploaderProps, UploadedFile } from './components/organisms/FileUploader';

export { ToastProvider, useToast } from './components/organisms/Toast';
export type { ToastProviderProps, ToastData, ToastOptions, ToastVariant } from './components/organisms/Toast';

export {
  FadeIn,
  SlideUp,
  HoverScale,
  PageTransition,
  CartDrawer,
  AnimatedGrid,
  StaggerChildren,
} from './components/organisms/Animations';
export type {
  FadeInProps,
  SlideUpProps,
  HoverScaleProps,
  PageTransitionProps,
  CartDrawerProps,
  AnimatedGridProps,
  StaggerChildrenProps,
} from './components/organisms/Animations';

/* ---- Templates ---- */
export { HeroSection } from './templates/HeroSection';
export type { HeroSectionProps, HeroAction, HeroLayout } from './templates/HeroSection';

export { PricingTable } from './templates/PricingTable';
export type { PricingTableProps, PricingPlan, PricingFeature } from './templates/PricingTable';

export { FeatureGrid } from './templates/FeatureGrid';
export type { FeatureGridProps, FeatureItem } from './templates/FeatureGrid';

export { TestimonialsSlider } from './templates/TestimonialsSlider';
export type { TestimonialsSliderProps, Testimonial } from './templates/TestimonialsSlider';

export { ProductDetailPage } from './templates/ProductDetailPage';
export type {
  ProductDetailPageProps,
  ProductVariant,
  ProductTab,
  RelatedProduct,
} from './templates/ProductDetailPage';

export { CheckoutStepper } from './templates/CheckoutStepper';
export type { CheckoutStepperProps, CheckoutStep } from './templates/CheckoutStepper';

export { EmptyStates } from './templates/EmptyStates';
export type { EmptyStatesProps, EmptyStateVariant, EmptyStateAction } from './templates/EmptyStates';
