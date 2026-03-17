/**
 * @fileoverview RadioGroup & RadioButton — accessible single-selection radios.
 *
 * @description
 * `RadioGroup` manages selection state; `RadioButton` renders individual options.
 * Full keyboard navigation (arrows), WCAG roles (`radiogroup`, `radio`),
 * and `aria-checked`.
 *
 * @example
 * ```tsx
 * <RadioGroup name="size" label="Tamanho" value={size} onChange={setSize}>
 *   <RadioButton value="sm" label="Pequeno" />
 *   <RadioButton value="md" label="Médio" />
 *   <RadioButton value="lg" label="Grande" />
 * </RadioGroup>
 * ```
 */

import React, { createContext, useContext, useCallback, useRef, useId } from 'react';
import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './RadioGroup.module.css';

/* ── Context ─── */

interface RadioGroupContextValue {
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  size: RadioSize;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/* ── Types ─── */

export type RadioSize = 'sm' | 'md' | 'lg';

export interface RadioGroupProps {
  name: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  disabled?: boolean;
  size?: RadioSize;
  /** Layout direction */
  direction?: 'horizontal' | 'vertical';
  children: ReactNode;
  className?: string;
}

export interface RadioButtonProps {
  value: string;
  label: string;
  disabled?: boolean;
  description?: string;
  className?: string;
}

/* ── RadioGroup ─── */

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  value: controlledValue,
  defaultValue = '',
  onChange,
  label,
  disabled = false,
  size = 'md',
  direction = 'vertical',
  children,
  className,
}) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChange = useCallback(
    (val: string) => {
      setInternalValue(val);
      onChange?.(val);
    },
    [onChange]
  );

  return (
    <RadioGroupContext.Provider value={{ name, value, onChange: handleChange, disabled, size }}>
      <fieldset
        className={cn(styles.group, styles[direction], className)}
        role="radiogroup"
        aria-label={label}
        aria-disabled={disabled || undefined}
      >
        {label && <legend className={styles.legend}>{label}</legend>}
        {children}
      </fieldset>
    </RadioGroupContext.Provider>
  );
};

RadioGroup.displayName = 'RadioGroup';

/* ── RadioButton ─── */

export const RadioButton: React.FC<RadioButtonProps> = ({
  value,
  label,
  disabled: ownDisabled = false,
  description,
  className,
}) => {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) throw new Error('RadioButton must be used within <RadioGroup>');

  const id = useId();
  const isChecked = ctx.value === value;
  const isDisabled = ctx.disabled || ownDisabled;

  return (
    <label
      className={cn(
        styles.radio,
        styles[`size-${ctx.size}`],
        isChecked && styles.checked,
        isDisabled && styles.disabled,
        className
      )}
      htmlFor={id}
    >
      <input
        id={id}
        type="radio"
        name={ctx.name}
        value={value}
        checked={isChecked}
        disabled={isDisabled}
        onChange={() => ctx.onChange(value)}
        className={styles.input}
        aria-describedby={description ? `${id}-desc` : undefined}
      />
      <span className={styles.indicator} aria-hidden />
      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        {description && (
          <span id={`${id}-desc`} className={styles.description}>
            {description}
          </span>
        )}
      </div>
    </label>
  );
};

RadioButton.displayName = 'RadioButton';
