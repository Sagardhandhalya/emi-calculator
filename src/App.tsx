import { EmiCalculator } from './components/EmiCalculator';
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Loan tools</p>
        <h1 className={styles.heading}>Plan your repayment</h1>
        <p className={styles.lead}>
          Estimate monthly EMI, total interest, and repayment breakdown for Indian rupee loans.
        </p>
      </header>
      <main className={styles.main}>
        <EmiCalculator />
      </main>
    </div>
  );
}
