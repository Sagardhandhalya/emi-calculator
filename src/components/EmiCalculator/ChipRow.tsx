import styles from './EmiCalculator.module.css';

export interface ChipOption {
  label: string;
  value: number;
}

interface ChipRowProps {
  label: string;
  options: readonly ChipOption[];
  selectedValue: number;
  onSelect: (value: number) => void;
}

export function ChipRow({ label, options, selectedValue, onSelect }: ChipRowProps) {
  return (
    <div className={styles.chipRow} role="group" aria-label={label}>
      {options.map((opt) => {
        const pressed = opt.value === selectedValue;
        return (
          <button
            key={opt.label}
            type="button"
            className={`${styles.chip} ${pressed ? styles.chipActive : ''}`}
            aria-pressed={pressed}
            onClick={() => onSelect(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
