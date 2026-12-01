import { useCountUp } from '../../hooks/useCountUp';
import { formatInr } from '../../lib/format';
import styles from './EmiCalculator.module.css';

interface EmiHeroProps {
  monthlyEmi: number;
}

export function EmiHero({ monthlyEmi }: EmiHeroProps) {
  const animated = useCountUp(monthlyEmi);

  return (
    <div className={styles.hero}>
      <p className={styles.heroLabel}>
        <span aria-hidden="true">🎉</span> Your monthly EMI
      </p>
      <p className={styles.heroValue} aria-live="polite">
        <span className={styles.heroAmount}>{formatInr(animated)}</span>
        <span className={styles.srOnly}> per month</span>
      </p>
    </div>
  );
}