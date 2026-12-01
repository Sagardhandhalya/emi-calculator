import styles from './EmiCalculator.module.css';

interface DonutChartProps {
  principal: number;
  interest: number;
  label: string;
}

const SIZE = 120;
const STROKE = 14;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

export function DonutChart({ principal, interest, label }: DonutChartProps) {
  const total = principal + interest;
  if (total <= 0) return null;

  const principalFrac = principal / total;
  const principalLen = C * principalFrac;

  return (
    <figure className={styles.donutWrap} aria-label={label}>
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className={styles.donutSvg}>
        <circle
          className={styles.donutInterest}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={R}
          fill="none"
          strokeWidth={STROKE}
        />
        <circle
          className={styles.donutPrincipal}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={R}
          fill="none"
          strokeWidth={STROKE}
          strokeDasharray={`${principalLen} ${C - principalLen}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </svg>
      <figcaption className={styles.donutLegend}>
        <span>
          <span className={styles.swatchPrincipal} aria-hidden />
          Principal {(principalFrac * 100).toFixed(1)}%
        </span>
        <span>
          <span className={styles.swatchInterest} aria-hidden />
          Interest {((interest / total) * 100).toFixed(1)}%
        </span>
      </figcaption>
    </figure>
  );
}