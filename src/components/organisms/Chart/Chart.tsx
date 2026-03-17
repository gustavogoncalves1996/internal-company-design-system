import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Chart.module.css';

/* ─── Types ─── */

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface BarChartProps {
  data: ChartDataPoint[];
  height?: number;
  horizontal?: boolean;
  showValues?: boolean;
  showLabels?: boolean;
  animate?: boolean;
  barRadius?: number;
  className?: string;
}

export interface LineChartProps {
  data: ChartDataPoint[];
  height?: number;
  strokeWidth?: number;
  showDots?: boolean;
  showArea?: boolean;
  color?: string;
  animate?: boolean;
  className?: string;
}

export interface PieChartProps {
  data: ChartDataPoint[];
  size?: number;
  donut?: boolean;
  showLabels?: boolean;
  showLegend?: boolean;
  animate?: boolean;
  className?: string;
}

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  chart?: React.ReactNode;
  loading?: boolean;
  className?: string;
}

/* ─── Bar Chart (CSS-only) ─── */

const defaultColors = [
  'var(--ds-color-primary, #6366F1)',
  'var(--ds-color-secondary, #14B8A6)',
  'var(--ds-color-accent, #F97316)',
  'var(--ds-color-info, #2563eb)',
  'var(--ds-color-success, #16a34a)',
  'var(--ds-color-warning, #d97706)',
  'var(--ds-color-error, #dc2626)',
  '#8b5cf6', '#ec4899', '#06b6d4',
];

export const BarChart: React.FC<BarChartProps> = ({
  data,
  height = 200,
  horizontal = false,
  showValues = true,
  showLabels = true,
  animate = true,
  barRadius = 4,
  className,
}) => {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className={cn(styles.chartContainer, className)} role="img" aria-label="Gráfico de barras">
      <div
        className={cn(styles.barChart, horizontal && styles.barHorizontal)}
        style={{ height: horizontal ? 'auto' : height }}
      >
        {data.map((item, i) => {
          const pct = (item.value / maxValue) * 100;
          const color = item.color || defaultColors[i % defaultColors.length];
          return (
            <div key={i} className={styles.barGroup} title={`${item.label}: ${item.value}`}>
              <div className={styles.barTrack}>
                <div
                  className={cn(styles.bar, animate && styles.barAnimate)}
                  style={{
                    [horizontal ? 'width' : 'height']: `${pct}%`,
                    background: color,
                    borderRadius: barRadius,
                    animationDelay: `${i * 60}ms`,
                  }}
                />
              </div>
              {showValues && <span className={styles.barValue}>{item.value}</span>}
              {showLabels && <span className={styles.barLabel}>{item.label}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

BarChart.displayName = 'BarChart';

/* ─── Line Chart (SVG) ─── */

export const LineChart: React.FC<LineChartProps> = ({
  data,
  height = 200,
  strokeWidth = 2,
  showDots = true,
  showArea = false,
  color = 'var(--ds-color-primary, #6366F1)',
  animate = true,
  className,
}) => {
  const width = 400;
  const padding = 20;
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  const points = data.map((d, i) => ({
    x: padding + (i / Math.max(data.length - 1, 1)) * (width - 2 * padding),
    y: height - padding - (d.value / maxVal) * (height - 2 * padding),
  }));

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaD = `${pathD} L${points[points.length - 1]?.x || 0},${height - padding} L${padding},${height - padding} Z`;

  return (
    <div className={cn(styles.chartContainer, className)} role="img" aria-label="Gráfico de linhas">
      <svg viewBox={`0 0 ${width} ${height}`} className={styles.lineSvg} preserveAspectRatio="none">
        {showArea && (
          <path d={areaD} fill={color} opacity={0.1} />
        )}
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animate ? styles.lineAnimate : undefined}
        />
        {showDots &&
          points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={4}
              fill="var(--ds-color-bg, #fff)"
              stroke={color}
              strokeWidth={2}
            >
              <title>{`${data[i].label}: ${data[i].value}`}</title>
            </circle>
          ))}
      </svg>
    </div>
  );
};

LineChart.displayName = 'LineChart';

/* ─── Pie/Donut Chart (SVG) ─── */

export const PieChart: React.FC<PieChartProps> = ({
  data,
  size = 200,
  donut = false,
  showLabels = false,
  showLegend = true,
  animate = true,
  className,
}) => {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size / 2 - 4;
  const innerR = donut ? outerR * 0.55 : 0;

  let cumAngle = -90;

  const slices = data.map((d, i) => {
    const angle = (d.value / total) * 360;
    const startAngle = cumAngle;
    const endAngle = cumAngle + angle;
    cumAngle = endAngle;

    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const x1 = cx + outerR * Math.cos(toRad(startAngle));
    const y1 = cy + outerR * Math.sin(toRad(startAngle));
    const x2 = cx + outerR * Math.cos(toRad(endAngle));
    const y2 = cy + outerR * Math.sin(toRad(endAngle));
    const largeArc = angle > 180 ? 1 : 0;

    let pathD: string;
    if (donut) {
      const ix1 = cx + innerR * Math.cos(toRad(startAngle));
      const iy1 = cy + innerR * Math.sin(toRad(startAngle));
      const ix2 = cx + innerR * Math.cos(toRad(endAngle));
      const iy2 = cy + innerR * Math.sin(toRad(endAngle));
      pathD = `M${x1},${y1} A${outerR},${outerR} 0 ${largeArc} 1 ${x2},${y2} L${ix2},${iy2} A${innerR},${innerR} 0 ${largeArc} 0 ${ix1},${iy1} Z`;
    } else {
      pathD = `M${cx},${cy} L${x1},${y1} A${outerR},${outerR} 0 ${largeArc} 1 ${x2},${y2} Z`;
    }

    return {
      d: pathD,
      color: d.color || defaultColors[i % defaultColors.length],
      label: d.label,
      value: d.value,
      pct: Math.round((d.value / total) * 100),
    };
  });

  return (
    <div className={cn(styles.chartContainer, styles.pieContainer, className)} role="img" aria-label="Gráfico de pizza">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {slices.map((s, i) => (
          <path
            key={i}
            d={s.d}
            fill={s.color}
            className={animate ? styles.pieAnimate : undefined}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <title>{`${s.label}: ${s.value} (${s.pct}%)`}</title>
          </path>
        ))}
        {donut && (
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" className={styles.donutCenter}>
            {total}
          </text>
        )}
      </svg>
      {showLegend && (
        <ul className={styles.legend}>
          {slices.map((s, i) => (
            <li key={i} className={styles.legendItem}>
              <span className={styles.legendDot} style={{ background: s.color }} />
              <span className={styles.legendLabel}>{s.label}</span>
              {showLabels && <span className={styles.legendValue}>{s.pct}%</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

PieChart.displayName = 'PieChart';

/* ─── Stat Card ─── */

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeLabel,
  icon,
  chart,
  loading = false,
  className,
}) => {
  if (loading) {
    return (
      <div className={cn(styles.statCard, styles.statSkeleton, className)} aria-busy="true">
        <div className={cn(styles.skelLine, styles.shimmer)} style={{ width: '50%', height: 12 }} />
        <div className={cn(styles.skelLine, styles.shimmer)} style={{ width: '40%', height: 28 }} />
        <div className={cn(styles.skelLine, styles.shimmer)} style={{ width: '60%', height: 12 }} />
      </div>
    );
  }

  return (
    <div className={cn(styles.statCard, className)}>
      <div className={styles.statHeader}>
        <span className={styles.statTitle}>{title}</span>
        {icon && <span className={styles.statIcon}>{icon}</span>}
      </div>
      <span className={styles.statValue}>{value}</span>
      {change !== undefined && (
        <span className={cn(styles.statChange, change >= 0 ? styles.statUp : styles.statDown)}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
          {changeLabel && <span className={styles.changeLabel}> {changeLabel}</span>}
        </span>
      )}
      {chart && <div className={styles.statChart}>{chart}</div>}
    </div>
  );
};

StatCard.displayName = 'StatCard';
