<p align="center">
  <img src="https://img.shields.io/badge/React-%3E%3D18-61DAFB?style=for-the-badge&logo=react" alt="React >=18" />
  <img src="https://img.shields.io/badge/TypeScript-%5E5.3-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript ^5.3" />
  <img src="https://img.shields.io/badge/Storybook-%5E8-FF4785?style=for-the-badge&logo=storybook" alt="Storybook ^8" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" />
</p>

# @company/design-system

> Enterprise-grade, multi-tenant React design system built with **Atomic Design**, **TypeScript**, **CSS Modules**, and **WAI-ARIA** accessibility — featuring **10 visual theme styles** out of the box.

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Theme System](#theme-system)
  - [Multi-Tenant Engine](#multi-tenant-engine)
  - [10 Visual Theme Styles](#10-visual-theme-styles)
  - [Creating Custom Themes](#creating-custom-themes)
  - [Dark Mode](#dark-mode)
- [Component Catalog](#component-catalog)
  - [Atoms](#atoms)
  - [Molecules](#molecules)
  - [Organisms](#organisms)
  - [Templates](#templates)
- [Hooks](#hooks)
- [Design Tokens](#design-tokens)
- [Utilities](#utilities)
- [Scripts](#scripts)
- [Accessibility](#accessibility)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

`@company/design-system` is a production-ready component library designed for **multi-brand enterprise products**. It provides a cohesive set of UI primitives, compound components, page templates, and a powerful CSS-variable–based theme engine that adapts every component to any brand identity at runtime — with zero bundle duplication.

### Key Features

| Feature | Description |
|---|---|
| 🏗️ **Atomic Design** | Components organized as Atoms → Molecules → Organisms → Templates |
| 🎨 **10 Visual Themes** | Minimalista, Brutalista, Parallax/Motion, Neomorfismo, Tipográfico, Dark Premium, Hand-drawn, Retro Synthwave, 3D Imersivo, Editorial |
| 🏢 **Multi-Tenant** | Runtime brand switching via CSS custom properties — no rebuild required |
| 🌙 **Dark Mode** | WCAG-compliant auto dark mode with per-tenant palette overrides |
| ♿ **Accessible** | WAI-ARIA patterns, keyboard navigation, focus management |
| 📦 **Tree-shakeable** | ESM + CJS dual output via Rollup |
| 🎭 **CSS Modules** | Scoped styles with zero specificity conflicts |
| 📖 **Storybook 8** | Interactive docs for every component |
| 🎞️ **Animations** | Framer Motion integration for fluid micro-interactions |

---

## Architecture

```
src/
├── tokens/                     # Design tokens (colors, spacing, typography, etc.)
│   ├── colors.ts               # Palette, semantic & surface colors
│   ├── spacing.ts              # 4px-based spacing scale
│   ├── typography.ts           # Font stacks, type scale, weights
│   ├── radius.ts               # Border-radius tokens
│   ├── shadows.ts              # Box-shadow + elevation tokens
│   ├── breakpoints.ts          # Responsive breakpoints
│   ├── zIndex.ts               # Z-index layers
│   ├── transitions.ts          # Timing functions & durations
│   └── index.ts                # Barrel export
│
├── theme/
│   ├── ThemeProvider.tsx        # Base light/dark theme provider
│   ├── MultiTenantProvider.tsx  # CSS-variable engine (palettes, radius, shadows, fonts)
│   ├── themeConfig.ts           # 10 visual theme definitions
│   └── index.ts                 # Barrel export
│
├── components/
│   ├── atoms/                   # Indivisible UI primitives
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Badge/
│   │   ├── Heading/
│   │   ├── Text/
│   │   ├── Textarea/
│   │   ├── Switch/
│   │   ├── RadioGroup/
│   │   ├── Label/
│   │   ├── Avatar/
│   │   ├── Divider/
│   │   ├── Spinner/
│   │   ├── Kbd/
│   │   ├── Icon/
│   │   ├── FileUploaderButton/
│   │   └── VisuallyHidden/
│   │
│   ├── molecules/               # Composed from atoms
│   │   ├── Card/
│   │   ├── Modal/
│   │   ├── Dropdown/
│   │   ├── Tabs/
│   │   ├── Accordion/
│   │   ├── Pagination/
│   │   ├── Breadcrumbs/
│   │   ├── Steps/
│   │   ├── FormControl/
│   │   ├── SearchInput/
│   │   ├── Alert/
│   │   ├── Popover/
│   │   ├── Statistic/
│   │   └── VideoPlayer/
│   │
│   ├── organisms/               # Complex, self-contained sections
│   │   ├── Header/
│   │   ├── ProductCard/
│   │   ├── FilterSidebar/
│   │   └── CartSummary/
│   │
│   └── templates/               # Full-page layouts
│       ├── MarketplaceTemplate/
│       ├── ProductDetailsTemplate/
│       ├── SearchListingTemplate/
│       └── CheckoutTemplate/
│
├── hooks/                       # Custom React hooks
│   ├── useMediaQuery.ts
│   ├── useCart.ts
│   ├── useMarketplaceFilters.ts
│   └── useCurrency.ts
│
├── utils/                       # Shared utilities
│   ├── cn.ts                    # Class-name combiner
│   └── currency.ts              # Price formatting
│
└── index.ts                     # Public API barrel
```

### Build Output

| Output | Path | Format |
|---|---|---|
| CommonJS | `dist/cjs/index.js` | CJS |
| ES Modules | `dist/esm/index.js` | ESM |
| Type Declarations | `dist/index.d.ts` | `.d.ts` |

---

## Installation

```bash
# npm
npm install @company/design-system

# yarn
yarn add @company/design-system

# pnpm
pnpm add @company/design-system
```

### Peer Dependencies

The library requires the following peer dependencies:

```json
{
  "react": ">=18.0.0",
  "react-dom": ">=18.0.0",
  "framer-motion": ">=10.0.0"
}
```

---

## Quick Start

```tsx
import {
  MultiTenantProvider,
  ThemeProvider,
  Button,
  Input,
  Card,
  themeMinimalista,
} from '@company/design-system';

function App() {
  return (
    <MultiTenantProvider initialTenant={themeMinimalista}>
      <ThemeProvider>
        <Card variant="elevated" hoverable>
          <Card.Header title="Welcome" subtitle="Get started in seconds" />
          <Card.Body>
            <Input label="Email" placeholder="you@example.com" />
            <Button variant="primary" size="md">
              Sign Up
            </Button>
          </Card.Body>
        </Card>
      </ThemeProvider>
    </MultiTenantProvider>
  );
}
```

---

## Theme System

### Multi-Tenant Engine

The theme engine is powered by `MultiTenantProvider`, which injects **40+ CSS custom properties** (`--ds-*`) onto the DOM at runtime. Every component reads these variables via `var()` with safe fallbacks, enabling **instant brand switching** without re-rendering the component tree.

```tsx
import { MultiTenantProvider, useMultiTenant, visualThemes } from '@company/design-system';

function App() {
  return (
    <MultiTenantProvider initialTenant={visualThemes.minimalista}>
      <BrandSwitcher />
      {/* All child components automatically respond to the active theme */}
    </MultiTenantProvider>
  );
}

function BrandSwitcher() {
  const { setTenant } = useMultiTenant();

  return (
    <select onChange={(e) => setTenant(visualThemes[e.target.value])}>
      {Object.entries(visualThemes).map(([id, theme]) => (
        <option key={id} value={id}>{theme.name}</option>
      ))}
    </select>
  );
}
```

#### CSS Variables Injected

| Variable | Description |
|---|---|
| `--ds-color-primary` | Primary brand color |
| `--ds-color-primary-dark` | Darker primary shade |
| `--ds-color-primary-light` | Lighter primary shade |
| `--ds-color-primary-contrast` | Text on primary surfaces |
| `--ds-color-secondary[-dark\|-light\|-contrast]` | Secondary palette |
| `--ds-color-accent[-dark\|-light\|-contrast]` | Accent palette |
| `--ds-color-bg` | Page background |
| `--ds-color-bg-subtle` | Subtle background |
| `--ds-color-bg-muted` | Muted background |
| `--ds-color-text` | Primary text |
| `--ds-color-text-secondary` | Secondary text |
| `--ds-color-text-muted` | Muted/placeholder text |
| `--ds-color-border` | Default border |
| `--ds-color-border-strong` | Emphasized border |
| `--ds-color-success[-bg]` | Success status |
| `--ds-color-warning[-bg]` | Warning status |
| `--ds-color-error[-bg]` | Error status |
| `--ds-color-info[-bg]` | Info status |
| `--ds-font-family` | Body font stack |
| `--ds-font-family-heading` | Heading font stack |
| `--ds-font-family-mono` | Monospace font stack |
| `--ds-radius-[sm\|md\|lg\|xl\|full]` | Border-radius scale |
| `--ds-shadow-[sm\|md\|lg\|xl]` | Box-shadow scale |

Custom variables defined in a theme's `custom` field are also injected with the `--ds-` prefix automatically.

---

### 10 Visual Theme Styles

Every theme is a fully typed `TenantTheme` object with palette, typography, radius, shadows, and custom style-specific tokens.

| # | Theme | ID | Aesthetic |
|---|---|---|---|
| 1 | **Minimalista** | `minimalista` | Clean whitespace, muted zinc palette, sharp geometry, subtle shadows |
| 2 | **Brutalista** | `brutalista` | Zero radius, thick 3px borders, monospace type, offset shadows, uppercase headings |
| 3 | **Parallax & Motion** | `parallax-motion` | Purple-cyan gradients, generous radius, spring-curve transitions, depth shadows |
| 4 | **Neomorfismo** | `neomorfismo` | Soft-extruded UI, dual light/dark shadows, large radius, no visible borders |
| 5 | **Tipográfico** | `tipografico` | Serif stacks (Playfair + Lora), warm cream background, drop-cap tokens, editorial line-height |
| 6 | **Dark Mode Premium** | `dark-premium` | Deep dark surfaces, luminous violet/cyan/pink accents, glow effects, glassmorphism tokens |
| 7 | **Hand-drawn** | `hand-drawn` | Cursive fonts (Patrick Hand + Caveat), sketch-like rotation, playful earth palette |
| 8 | **Retro Synthwave** | `retro-synthwave` | Neon pink/cyan on dark indigo, Orbitron headings, glow shadows, scanline tokens |
| 9 | **3D Imersivo** | `3d-imersivo` | Perspective depth tokens, bouncy easing, multi-layer shadows, card tilt effects |
| 10 | **Editorial** | `editorial` | Magazine feel, serif stacks, sharp geometry, red accent, column gap tokens |

#### Usage

```tsx
import {
  themeMinimalista,
  themeBrutalista,
  themeParallaxMotion,
  themeNeomorfismo,
  themeTipografico,
  themeDarkPremium,
  themeHandDrawn,
  themeRetroSynthwave,
  theme3DImersivo,
  themeEditorial,
  visualThemes,      // Record<string, TenantTheme>
  visualThemeList,    // TenantTheme[] (ordered)
} from '@company/design-system';
```

---

### Creating Custom Themes

Create your own theme by implementing the `TenantTheme` interface:

```tsx
import type { TenantTheme } from '@company/design-system';

const myBrand: TenantTheme = {
  id: 'my-brand',
  name: 'My Brand',
  palette: {
    primary: '#FF6B35',
    primaryDark: '#E55A2B',
    primaryLight: '#FF8F66',
    primaryContrast: '#FFFFFF',
    secondary: '#004E98',
    secondaryDark: '#003D7A',
    secondaryLight: '#3375B3',
    secondaryContrast: '#FFFFFF',
    accent: '#1A936F',
    accentDark: '#147A5C',
    accentLight: '#4DB896',
    accentContrast: '#FFFFFF',
  },
  // Optional overrides for dark mode
  paletteDark: {
    primary: '#FF8F66',
    primaryContrast: '#1A0A00',
  },
  // Optional: custom font stacks
  typography: {
    fontFamily: '"Poppins", sans-serif',
    fontFamilyHeading: '"Montserrat", sans-serif',
  },
  // Optional: border radius scale
  radius: { sm: '4px', md: '8px', lg: '12px', xl: '16px', full: '9999px' },
  // Optional: shadow scale
  shadows: {
    sm: '0 1px 3px rgba(0,0,0,0.1)',
    md: '0 4px 12px rgba(0,0,0,0.15)',
    lg: '0 8px 24px rgba(0,0,0,0.2)',
    xl: '0 16px 48px rgba(0,0,0,0.25)',
  },
  // Optional: any arbitrary CSS variables (auto-prefixed with --ds-)
  custom: {
    'border-width': '2px',
    'transition-speed': '250ms',
    'focus-ring-color': 'rgba(255,107,53,0.4)',
  },
};

<MultiTenantProvider initialTenant={myBrand}>
  <App />
</MultiTenantProvider>
```

---

### Dark Mode

Dark mode is built into the engine. Toggle it programmatically:

```tsx
function DarkModeToggle() {
  const { isDark, toggleDark } = useMultiTenant();

  return (
    <button onClick={toggleDark}>
      {isDark ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
}
```

- The provider sets `data-theme="dark"` on the root element
- Components use `[data-theme="dark"]` CSS selectors for overrides
- Per-tenant `paletteDark` overrides are merged automatically
- Surface colors (bg, text, border) auto-switch with WCAG-compliant contrast

---

## Component Catalog

### Atoms

| Component | Description | Key Props |
|---|---|---|
| `Button` | Multi-variant button | `variant`, `size`, `loading`, `leftIcon`, `rightIcon` |
| `Input` | Text input with label/error | `size`, `error`, `helperText`, `leftIcon`, `rightIcon` |
| `Badge` | Status/tag badges | `variant`, `size`, `pill`, `dot` |
| `Heading` | Semantic heading (h1–h6) | `level`, `size`, `weight` |
| `Text` | Body text element | `size`, `weight`, `color`, `as` |
| `Textarea` | Multiline text input | `rows`, `resize`, `maxLength` |
| `Switch` | Toggle switch | `checked`, `onChange`, `disabled` |
| `RadioGroup` | Radio button group | `options`, `value`, `onChange` |
| `Label` | Form label | `htmlFor`, `required` |
| `Avatar` | User avatar | `src`, `name`, `size`, `fallback` |
| `AvatarGroup` | Stacked avatars | `max`, `size` |
| `Divider` | Visual separator | `orientation`, `variant` |
| `Spinner` | Loading indicator | `size`, `color` |
| `Kbd` | Keyboard shortcut | `children` |
| `Icon` | SVG icon wrapper | `name`, `size`, `color` |
| `FileUploaderButton` | File upload trigger | `accept`, `multiple`, `onChange` |
| `VisuallyHidden` | Screen-reader-only content | `children` |

### Molecules

| Component | Description | Key Props |
|---|---|---|
| `Card` | Compound card (Header/Body/Footer) | `variant`, `hoverable`, `fullWidth` |
| `Card.Blog` | Blog post card | `category`, `title`, `excerpt`, `author` |
| `Card.Product` | Product card | `title`, `price`, `rating`, `badge` |
| `Card.Info` | Feature/info card | `icon`, `title`, `description`, `link` |
| `Modal` | Dialog/modal overlay | `isOpen`, `onClose`, `size`, `title` |
| `Dropdown` | Accessible dropdown menu | `trigger`, `items`, `onSelect` |
| `Tabs` | Tabbed interface | `tabs`, `activeTab`, `onChange` |
| `Accordion` | Expandable sections | `items`, `multiple`, `defaultOpen` |
| `Pagination` | Page navigation | `total`, `page`, `onChange`, `pageSize` |
| `Breadcrumbs` | Navigation breadcrumbs | `items`, `separator` |
| `Steps` | Step indicator | `steps`, `current`, `orientation` |
| `FormControl` | Form field wrapper | `label`, `error`, `helperText`, `required` |
| `SearchInput` | Search with clear button | `value`, `onChange`, `onClear`, `size` |
| `Alert` | Status alert banner | `variant`, `title`, `closable` |
| `Popover` | Floating content panel | `trigger`, `content`, `placement` |
| `Statistic` | Numeric display | `label`, `value`, `prefix`, `suffix`, `trend` |
| `VideoPlayer` | Responsive video embed | `src`, `poster`, `controls` |

### Organisms

| Component | Description |
|---|---|
| `Header` | App header with nav, search, cart |
| `ProductCard` | Full product card with add-to-cart |
| `FilterSidebar` | Multi-facet filter panel |
| `CartSummary` | Shopping cart overview |

### Templates

| Template | Description |
|---|---|
| `MarketplaceTemplate` | Product grid with filters and sorting |
| `ProductDetailsTemplate` | Single product with gallery, variants, reviews |
| `SearchListingTemplate` | Search results with faceted navigation |
| `CheckoutTemplate` | Multi-step checkout flow |

---

## Hooks

| Hook | Description | Returns |
|---|---|---|
| `useMediaQuery(query)` | Matches CSS media queries | `boolean` |
| `useBreakpoint()` | Current responsive breakpoint | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` |
| `useCart(options)` | Shopping cart state management | `{ items, addItem, removeItem, total, count, ... }` |
| `useMarketplaceFilters(options)` | Filter/sort state for product listings | `{ activeFilters, setFilter, clearFilters, ... }` |
| `useCurrency(options)` | Price formatting and currency conversion | `{ format, convert, currency, setCurrency }` |

### Example: useCart

```tsx
import { useCart } from '@company/design-system';

function MyShop() {
  const { items, addItem, removeItem, total, itemCount } = useCart({
    storageKey: 'my-cart',
    taxRate: 0.23,
  });

  return (
    <div>
      <p>Items: {itemCount} | Total: €{total.toFixed(2)}</p>
      <button onClick={() => addItem({ id: '1', name: 'Widget', price: 9.99 })}>
        Add Widget
      </button>
    </div>
  );
}
```

---

## Design Tokens

All tokens are exported as typed constants:

```tsx
import {
  colors,       // Full color palette
  spacing,      // 4px-based spacing scale
  typography,   // Font families, sizes, weights
  radius,       // Border-radius scale
  shadows,      // Box-shadow scale
  breakpoints,  // Responsive breakpoints
  zIndex,       // Z-index layers
  transitions,  // Timing functions & durations
  elevation,    // Elevation levels
  semanticFeedback, // Success/warning/error/info tokens
  typeScale,    // Modular type scale (xs–4xl)
} from '@company/design-system';
```

### Token Categories

| Token | Values |
|---|---|
| **Colors** | `primary`, `secondary`, `accent`, `neutral`, `semantic` + dark variants |
| **Spacing** | `0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64` (×4px) |
| **Typography** | `fontFamily`, `fontFamilyMono`, `fontSizeBase`, `lineHeightBase`, `fontWeight{Light\|Regular\|Medium\|SemiBold\|Bold}` |
| **Type Scale** | `xs(0.75rem)` → `4xl(2.25rem)` with corresponding line-heights |
| **Radius** | `sm(4px)`, `md(8px)`, `lg(12px)`, `xl(16px)`, `full(9999px)` |
| **Shadows** | `sm`, `md`, `lg`, `xl` (progressive depth) |
| **Elevation** | `none`, `raised`, `floating`, `overlay`, `modal` |
| **Breakpoints** | `xs(0)`, `sm(640px)`, `md(768px)`, `lg(1024px)`, `xl(1280px)` |

---

## Utilities

### `cn(...classes)`

Combines class names, filtering falsy values:

```tsx
import { cn } from '@company/design-system';

<div className={cn(styles.card, isActive && styles.active, className)} />
```

### `formatPrice(amount, options)`

Formats numbers as localized currency strings:

```tsx
import { formatPrice } from '@company/design-system';

formatPrice(29.99, { currency: 'EUR', locale: 'pt-PT' });
// → "29,99 €"
```

---

## Scripts

| Script | Command | Description |
|---|---|---|
| **Build** | `npm run build` | Rollup build → `dist/` (CJS + ESM + types) |
| **Build Types** | `npm run build:types` | Generate TypeScript declarations only |
| **Dev** | `npm run dev` | Rollup watch mode for development |
| **Storybook** | `npm run storybook` | Launch Storybook dev server |
| **Build Storybook** | `npm run build-storybook` | Static Storybook build |
| **Lint** | `npm run lint` | ESLint check |
| **Lint Fix** | `npm run lint:fix` | ESLint auto-fix |
| **Format** | `npm run format` | Prettier formatting |
| **Test** | `npm run test` | Run test suite |
| **Test Watch** | `npm run test:watch` | Run tests in watch mode |

---

## Accessibility

The design system follows **WAI-ARIA** authoring practices:

- ✅ All interactive components have proper ARIA roles & attributes
- ✅ Full keyboard navigation (Tab, Enter, Space, Escape, Arrow keys)
- ✅ Focus management for modals, dropdowns, popovers
- ✅ `VisuallyHidden` component for screen-reader-only content
- ✅ Color contrast meets WCAG 2.1 AA standards
- ✅ `prefers-reduced-motion` respected for animations
- ✅ Form components include `aria-invalid`, `aria-describedby` for errors
- ✅ Accordion & Dropdown use `aria-expanded`, `aria-controls` patterns

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Follow the existing component pattern: `Component.tsx` + `Component.module.css` + `index.ts`
4. Use CSS variables (`var(--ds-*)`) instead of hardcoded colors
5. Add Storybook stories for visual testing
6. Ensure all components are accessible
7. Run `npm run lint && npm run build` before committing
8. Open a Pull Request

---

## License

[MIT](LICENSE) © Company Design System Team
