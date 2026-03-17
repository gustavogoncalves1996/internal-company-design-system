import React, { useCallback, useRef } from 'react';
import styles from './RangeSlider.module.css';
import { cn } from '../../../utils/cn';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface RangeSliderProps {
  /** Minimum value */
  min: number;
  /** Maximum value */
  max: number;
  /** Current lower bound */
  valueLow: number;
  /** Current upper bound */
  valueHigh: number;
  /** Step increment @default 1 */
  step?: number;
  /** Callback when either thumb changes */
  onChange: (low: number, high: number) => void;
  /** Format function for displayed values (e.g. currency) */
  formatValue?: (value: number) => string;
  /** Label above the slider */
  label?: string;
  /** Extra className */
  className?: string;
  /** Disabled state */
  disabled?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

/**
 * `RangeSlider` – Dual-thumb range input for price/number filtering.
 *
 * Uses two native `<input type="range">` elements stacked for
 * accessibility and keyboard support.
 *
 * @example
 * ```tsx
 * const [low, setLow] = useState(0);
 * const [high, setHigh] = useState(500);
 *
 * <RangeSlider
 *   min={0} max={1000}
 *   valueLow={low} valueHigh={high}
 *   onChange={(l, h) => { setLow(l); setHigh(h); }}
 *   formatValue={(v) => formatPrice(v * 100)}
 *   label="Faixa de preço"
 * />
 * ```
 */
export const RangeSlider: React.FC<RangeSliderProps> = ({
  min,
  max,
  valueLow,
  valueHigh,
  step = 1,
  onChange,
  formatValue = String,
  label,
  className,
  disabled = false,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const lowPercent = ((valueLow - min) / (max - min)) * 100;
  const highPercent = ((valueHigh - min) / (max - min)) * 100;

  const handleLow = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Math.min(Number(e.target.value), valueHigh - step);
      onChange(val, valueHigh);
    },
    [valueHigh, step, onChange],
  );

  const handleHigh = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = Math.max(Number(e.target.value), valueLow + step);
      onChange(valueLow, val);
    },
    [valueLow, step, onChange],
  );

  return (
    <div className={cn(styles.wrapper, disabled && styles.disabled, className)}>
      {label && <span className={styles.label}>{label}</span>}

      <div className={styles.values}>
        <span className={styles.valueTag}>{formatValue(valueLow)}</span>
        <span className={styles.valueSep}>–</span>
        <span className={styles.valueTag}>{formatValue(valueHigh)}</span>
      </div>

      <div className={styles.sliderWrap} ref={trackRef}>
        {/* Track background */}
        <div className={styles.track} />
        {/* Active range highlight */}
        <div
          className={styles.trackFill}
          style={{ left: `${lowPercent}%`, width: `${highPercent - lowPercent}%` }}
        />

        <input
          type="range"
          className={cn(styles.thumb, styles.thumbLow)}
          min={min}
          max={max}
          step={step}
          value={valueLow}
          onChange={handleLow}
          disabled={disabled}
          aria-label={label ? `${label} minimum` : 'Minimum value'}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={valueLow}
          aria-valuetext={formatValue(valueLow)}
        />
        <input
          type="range"
          className={cn(styles.thumb, styles.thumbHigh)}
          min={min}
          max={max}
          step={step}
          value={valueHigh}
          onChange={handleHigh}
          disabled={disabled}
          aria-label={label ? `${label} maximum` : 'Maximum value'}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={valueHigh}
          aria-valuetext={formatValue(valueHigh)}
        />
      </div>
    </div>
  );
};
