/**
 * @fileoverview Button component — the foundational interactive element.
 *
 * @description
 * A fully accessible button with multiple variants, sizes, and states.
 * Supports icons, loading state, and renders as `<a>` when `href` is provided.
 *
 * @props
 * | Prop       | Type                                                  | Default   | Description                    |
 * |------------|-------------------------------------------------------|-----------|--------------------------------|
 * | variant    | 'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger' \| 'link' | 'primary' | Visual style variant           |
 * | size       | 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'                 | 'md'      | Button size                    |
 * | isLoading  | boolean                                               | false     | Show loading spinner           |
 * | isDisabled | boolean                                               | false     | Disable interaction            |
 * | fullWidth  | boolean                                               | false     | Expand to fill container       |
 * | leftIcon   | ReactNode                                             | —         | Icon before label              |
 * | rightIcon  | ReactNode                                             | —         | Icon after label               |
 * | href       | string                                                | —         | Renders as <a> element         |
 *
 * @example
 * ```tsx
 * <Button variant="primary" size="lg" onClick={handleClick}>
 *   Get Started
 * </Button>
 *
 * <Button variant="outline" isLoading>
 *   Saving...
 * </Button>
 *
 * <Button variant="ghost" leftIcon={<IconPlus />}>
 *   Add Item
 * </Button>
 * ```
 */

import React, { forwardRef } from 'react';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  isDisabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children?: ReactNode;
}

export type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: never;
  };

export type ButtonAsLink = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function isLinkProps(props: ButtonProps): props is ButtonAsLink {
  return 'href' in props && props.href !== undefined;
}

const Spinner = () => (
  <svg
    className={styles.spinner}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="31.416"
      strokeDashoffset="10"
    />
  </svg>
);

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      isDisabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      className,
      ...rest
    } = props;

    const classes = cn(
      styles.button,
      styles[`variant-${variant}`],
      styles[`size-${size}`],
      fullWidth && styles.fullWidth,
      isLoading && styles.loading,
      isDisabled && styles.disabled,
      className
    );

    const content = (
      <>
        {isLoading && <Spinner />}
        {!isLoading && leftIcon && <span className={styles.icon}>{leftIcon}</span>}
        {children && <span className={styles.label}>{children}</span>}
        {!isLoading && rightIcon && <span className={styles.icon}>{rightIcon}</span>}
      </>
    );

    if (isLinkProps(props)) {
      const { href, ...linkRest } = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps>;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          aria-disabled={isDisabled || undefined}
          {...linkRest}
        >
          {content}
        </a>
      );
    }

    const buttonRest = rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        disabled={isDisabled || isLoading}
        aria-busy={isLoading || undefined}
        {...buttonRest}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
