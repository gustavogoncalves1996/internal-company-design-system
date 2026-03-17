/**
 * @fileoverview Switch — accessible toggle (on/off) component.
 *
 * @example
 * ```tsx
 * <Switch label="Notificações" checked={on} onChange={setOn} />
 * <Switch size="lg" disabled />
 * ```
 */

import React, { forwardRef, useId } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Switch.module.css';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  size?: SwitchSize;
  disabled?: boolean;
  name?: string;
  className?: string;
  id?: string;
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked: controlledChecked,
      defaultChecked = false,
      onChange,
      label,
      size = 'md',
      disabled = false,
      name,
      className,
      id: propId,
    },
    ref
  ) => {
    const autoId = useId();
    const id = propId || autoId;
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked);
    const isChecked = controlledChecked !== undefined ? controlledChecked : internalChecked;

    const toggle = () => {
      if (disabled) return;
      const next = !isChecked;
      setInternalChecked(next);
      onChange?.(next);
    };

    return (
      <div className={cn(styles.wrapper, className)}>
        <button
          ref={ref}
          id={id}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-label={label || undefined}
          disabled={disabled}
          className={cn(
            styles.track,
            styles[`size-${size}`],
            isChecked && styles.checked,
            disabled && styles.disabled
          )}
          onClick={toggle}
        >
          <span className={styles.thumb} />
        </button>
        {/* Hidden input for form submission */}
        {name && <input type="hidden" name={name} value={isChecked ? 'on' : 'off'} />}
        {label && (
          <label htmlFor={id} className={styles.label}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
