export { ThemeProvider, useTheme } from './ThemeProvider';
export type { ThemeProviderProps, ThemeContextValue, ThemeMode, ThemeOverride } from './ThemeProvider';

export { MultiTenantProvider, useMultiTenant, defaultTenant, tenantPresets } from './MultiTenantProvider';
export type {
  MultiTenantProviderProps,
  MultiTenantContextValue,
  TenantTheme,
  TenantPalette,
  TenantTypography,
  TenantRadius,
  TenantShadows,
} from './MultiTenantProvider';

// Visual Themes — 10 aesthetic styles
export {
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
  visualThemes,
  visualThemeList,
} from './themeConfig';
