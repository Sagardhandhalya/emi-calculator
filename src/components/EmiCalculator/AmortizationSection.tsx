import { useId } from 'react';
import type { YearlyAmortizationRow } from '../../lib/amortization';
import { formatInr } from '../../lib/format';
import styles from './EmiCalculator.module.css';

interface AmortizationSectionProps {
  rows: YearlyAmortizationRow[];
}

export function AmortizationSection({ rows }: AmortizationSectionProps) {
  const headingId = useId();
  if (rows.length === 0) return null;

  return (
    <details className={styles.amortization}>
      <summary className={styles.amortizationSummary} aria-describedby={headingId}>
        <span aria-hidden="true">📅</span> Year-by-year breakdown
      </summary>
      <p id={headingId} className={styles.srOnly}>
        Principal and interest paid each year of the loan
      </p>
      <div className={styles.tableScroll}>
        <table className={styles.amortTable}>
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Principal</th>
              <th scope="col">Interest</th>
              <th scope="col">Total paid</th>
              <th scope="col">Balance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.year}>
                <th scope="row">{row.year}</th>
                <td>{formatInr(row.principalPaid)}</td>
                <td>{formatInr(row.interestPaid)}</td>
                <td>{formatInr(row.totalPaid)}</td>
                <td>{formatInr(row.closingBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}