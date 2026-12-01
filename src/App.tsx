import { EmiCalculator } from './components/EmiCalculator';
import { useTheme } from './hooks/useTheme';
import styles from './App.module.css';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <p className={styles.eyebrow}>EMI planner</p>
          <button type="button" className={styles.themeToggle} onClick={toggleTheme}>
            {theme === 'light' ? 'Dark theme' : 'Light theme'}
          </button>
        </div>
        <h1 className={styles.heading}>Loan EMI Calculator</h1>
        <p className={styles.lead}>
          Slide, tap a preset, or type amounts in lakhs and crores — see EMI, totals, and a yearly
          breakdown.
        </p>
      </header>
      <main className={styles.main}>
        <EmiCalculator />
      </main>
    </div>
  );
}