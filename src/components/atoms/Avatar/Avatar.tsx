/**
 * @fileoverview Avatar — profile image with initials fallback.
 * @example
 * ```tsx
 * <Avatar src="/photo.jpg" name="Gustavo Gonçalves" size="lg" />
 * <Avatar name="Ana Silva" shape="square" />
 * ```
 */
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Avatar.module.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'round' | 'square';

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  alt?: string;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

const bgColors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ef4444'];
function nameToColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return bgColors[Math.abs(hash) % bgColors.length];
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = '',
  size = 'md',
  shape = 'round',
  alt,
  className,
}) => {
  const [imgError, setImgError] = React.useState(false);
  const showImage = src && !imgError;

  return (
    <span
      className={cn(styles.avatar, styles[`size-${size}`], styles[shape], className)}
      role="img"
      aria-label={alt || name || 'Avatar'}
      style={!showImage ? { background: nameToColor(name) } : undefined}
    >
      {showImage ? (
        <img src={src} alt={alt || name} className={styles.img} onError={() => setImgError(true)} />
      ) : (
        <span className={styles.initials}>{getInitials(name) || '?'}</span>
      )}
    </span>
  );
};

Avatar.displayName = 'Avatar';

/* ── AvatarGroup ─── */

export interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: AvatarSize;
  className?: string;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  children,
  max = 5,
  size = 'md',
  className,
}) => {
  const childArray = React.Children.toArray(children);
  const visible = childArray.slice(0, max);
  const overflow = childArray.length - max;

  return (
    <div className={cn(styles.group, className)}>
      {visible.map((child, i) =>
        React.isValidElement(child)
          ? React.cloneElement(child as React.ReactElement<AvatarProps>, { size })
          : child
      )}
      {overflow > 0 && (
        <span className={cn(styles.avatar, styles[`size-${size}`], styles.round, styles.overflow)}>
          <span className={styles.initials}>+{overflow}</span>
        </span>
      )}
    </div>
  );
};

AvatarGroup.displayName = 'AvatarGroup';
