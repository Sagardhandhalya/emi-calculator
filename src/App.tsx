import { EmiCalculator } from './components/EmiCalculator';
import { useTheme } from './hooks/useTheme';
import styles from './App.module.css';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true">
              ✨
            </span>{' '}
            EMI playground
          </p>
          <button type="button" className={styles.themeToggle} onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
          </button>
        </div>
        <h1 className={styles.heading}>Your loan, made crystal clear</h1>
        <p className={styles.lead}>
          Slide, tap a preset, or type in lakhs & crores — watch your EMI bounce into view with
          totals and a yearly peek-a-boo.
        </p>
      </header>
      <main className={styles.main}>
        <EmiCalculator />
      </main>
    </div>
  );
}