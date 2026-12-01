import { EmiCalculator } from './components/EmiCalculator';
import { useTheme } from './hooks/useTheme';
import styles from './App.module.css';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerRow}>
          <p className={styles.eyebrow}>EMI</p>
          <button type="button" className={styles.themeToggle} onClick={toggleTheme}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
        <h1 className={styles.heading}>Know your repayment.</h1>
        <p className={styles.lead}>
          Sliders, presets, and lakh or crore shorthand. EMI, totals, and a yearly schedule — live.
        </p>
      </header>
      <main className={styles.main}>
        <EmiCalculator />
      </main>
    </div>
  );
}
