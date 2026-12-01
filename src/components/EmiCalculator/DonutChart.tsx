import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import styles from './EmiCalculator.module.css';

interface DonutChartProps {
  principal: number;
  interest: number;
  label: string;
}

const SIZE = 132;
const STROKE = 12;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

export function DonutChart({ principal, interest, label }: DonutChartProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [drawn, setDrawn] = useState(reducedMotion);

  const total = principal + interest;
  const principalFrac = total > 0 ? principal / total : 0;
  const principalLen = C * principalFrac;

  useEffect(() => {
    if (reducedMotion) return;
    setDrawn(false);
    const frame = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(frame);
  }, [principal, interest, reducedMotion]);

  if (total <= 0) return null;

  const displayLen = drawn ? principalLen : 0;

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
          strokeDasharray={`${displayLen} ${C - displayLen}`}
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
