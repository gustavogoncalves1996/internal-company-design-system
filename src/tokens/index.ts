/**
 * @fileoverview Token barrel export.
 * Re-exports all design tokens for convenient consumption.
 */

export type {
  DesignTokens,
  ColorTokens,
  SemanticColors,
  SurfaceColors,
  ColorScale,
  TypographyTokens,
  SpacingTokens,
  RadiusTokens,
  ShadowTokens,
  BreakpointTokens,
  ZIndexTokens,
  TransitionTokens,
} from './types';

export { lightColors } from './colors-light';
export { darkColors } from './colors-dark';
export {
  spacing,
  radius,
  shadows,
  breakpoints,
  zIndex,
  transitions,
  typography,
} from './base';

export { elevation, semanticFeedback, typeScale } from './elevation';
export type {
  ElevationTokens,
  SemanticFeedbackTokens,
  SemanticFeedbackPalette,
  TypeScale,
  TypeScaleEntry,
} from './elevation';
