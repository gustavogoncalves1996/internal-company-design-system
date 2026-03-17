import React from 'react';
import styles from './Icon.module.css';
import { cn } from '../../../utils/cn';

export interface IconProps {
  /** Pass an SVG as children or use `svg` prop */
  children?: React.ReactNode;
  svg?: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  label?: string;
  className?: string;
  onClick?: () => void;
}

export const Icon: React.FC<IconProps> = ({
  children,
  svg,
  size = 'md',
  color,
  label,
  className,
  onClick,
}) => {
  const content = svg ?? children;
  const isInteractive = !!onClick;

  return (
    <span
      role={label ? 'img' : 'presentation'}
      aria-label={label}
      aria-hidden={!label}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={isInteractive ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.(); } } : undefined}
      className={cn(styles.icon, styles[`size-${size}`], isInteractive && styles.interactive, className)}
      style={color ? { color } : undefined}
    >
      {content}
    </span>
  );
};
