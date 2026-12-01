import { useId, type ChangeEvent, type ReactNode } from 'react';
import styles from './EmiCalculator.module.css';

interface SliderFieldProps {
  /** Plain-text name for inputs and slider (accessibility). */
  labelText: string;
  label: ReactNode;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  formatSliderLabel?: (value: number) => string;
  textValue: string;
  onTextChange: (raw: string) => void;
  onTextBlur?: () => void;
  inputMode?: 'decimal' | 'numeric';
  error?: string;
  describedBy?: string;
}

export function SliderField({
  labelText,
  label,
  value,
  onChange,
  min,
  max,
  step,
  formatSliderLabel,
  textValue,
  onTextChange,
  onTextBlur,
  inputMode = 'decimal',
  error,
  describedBy,
}: SliderFieldProps) {
  const id = useId();
  const inputId = `${id}-input`;
  const sliderId = `${id}-slider`;
  const errorId = `${id}-error`;
  const hint = formatSliderLabel?.(value);

  return (
    <div className={styles.field}>
      <div className={styles.fieldHeader}>
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
        {hint ? <span className={styles.fieldHint}>{hint}</span> : null}
      </div>

      <input
        id={sliderId}
        className={styles.slider}
        type="range"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : min}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-label={`${labelText}, slider`}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value))}
      />

      <input
        id={inputId}
        className={styles.textInput}
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        value={textValue}
        aria-label={labelText}
        aria-invalid={error ? true : undefined}
        aria-describedby={[error ? errorId : undefined, describedBy].filter(Boolean).join(' ') || undefined}
        onChange={(e) => onTextChange(e.target.value)}
        onBlur={onTextBlur}
      />

      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}