import { useId, useMemo, useState } from 'react';
import { calculateEmi, type TenureUnit } from '../../lib/emi';
import { formatInr } from '../../lib/format';
import {
  formValuesToEmiInput,
  isFormValid,
  validateEmiForm,
  type EmiFormValues,
} from '../../lib/validation';
import styles from './EmiCalculator.module.css';

const defaultValues: EmiFormValues = {
  amount: '500000',
  rate: '8.5',
  tenure: '20',
  tenureUnit: 'years',
};

export function EmiCalculator() {
  const baseId = useId();
  const [values, setValues] = useState<EmiFormValues>(defaultValues);

  const errors = useMemo(() => validateEmiForm(values), [values]);
  const valid = isFormValid(errors);

  const result = useMemo(() => {
    if (!valid) return null;
    return calculateEmi(formValuesToEmiInput(values));
  }, [valid, values]);

  const principal = valid ? Number(values.amount) : 0;
  const principalPercent =
    result && result.totalPayable > 0 ? (principal / result.totalPayable) * 100 : 0;
  const interestPercent = result ? 100 - principalPercent : 0;

  const updateField = (field: keyof EmiFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const setTenureUnit = (unit: TenureUnit) => {
    setValues((prev) => ({ ...prev, tenureUnit: unit }));
  };

  const fieldIds = {
    amount: `${baseId}-amount`,
    rate: `${baseId}-rate`,
    tenure: `${baseId}-tenure`,
    amountError: `${baseId}-amount-error`,
    rateError: `${baseId}-rate-error`,
    tenureError: `${baseId}-tenure-error`,
  };

  return (
    <section className={styles.root} aria-labelledby={`${baseId}-heading`}>
      <h2 id={`${baseId}-heading`} className={styles.title}>
        EMI Calculator
      </h2>

      <form className={styles.form} noValidate onSubmit={(e) => e.preventDefault()}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={fieldIds.amount}>
            Loan amount (INR)
          </label>
          <input
            id={fieldIds.amount}
            className={styles.input}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={values.amount}
            aria-invalid={errors.amount ? true : undefined}
            aria-describedby={errors.amount ? fieldIds.amountError : undefined}
            onChange={(e) => updateField('amount', e.target.value)}
          />
          {errors.amount ? (
            <p id={fieldIds.amountError} className={styles.error} role="alert">
              {errors.amount}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={fieldIds.rate}>
            Annual interest rate (%)
          </label>
          <input
            id={fieldIds.rate}
            className={styles.input}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={values.rate}
            aria-invalid={errors.rate ? true : undefined}
            aria-describedby={errors.rate ? fieldIds.rateError : undefined}
            onChange={(e) => updateField('rate', e.target.value)}
          />
          {errors.rate ? (
            <p id={fieldIds.rateError} className={styles.error} role="alert">
              {errors.rate}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={fieldIds.tenure}>
            Loan tenure
          </label>
          <div className={styles.inputRow}>
            <input
              id={fieldIds.tenure}
              className={styles.input}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={values.tenure}
              aria-invalid={errors.tenure ? true : undefined}
              aria-describedby={errors.tenure ? fieldIds.tenureError : undefined}
              onChange={(e) => updateField('tenure', e.target.value)}
            />
            <div className={styles.toggleGroup} role="group" aria-label="Tenure unit">
              <button
                type="button"
                className={`${styles.toggleButton} ${values.tenureUnit === 'years' ? styles.toggleButtonActive : ''}`}
                aria-pressed={values.tenureUnit === 'years'}
                onClick={() => setTenureUnit('years')}
              >
                Years
              </button>
              <button
                type="button"
                className={`${styles.toggleButton} ${values.tenureUnit === 'months' ? styles.toggleButtonActive : ''}`}
                aria-pressed={values.tenureUnit === 'months'}
                onClick={() => setTenureUnit('months')}
              >
                Months
              </button>
            </div>
          </div>
          {errors.tenure ? (
            <p id={fieldIds.tenureError} className={styles.error} role="alert">
              {errors.tenure}
            </p>
          ) : null}
        </div>
      </form>

      <div className={styles.results} aria-live="polite" aria-atomic="true">
        {!valid || !result ? (
          <p className={styles.resultsPlaceholder}>Enter valid loan details to see your EMI.</p>
        ) : (
          <>
            <div className={styles.resultGrid}>
              <ResultRow label="Monthly EMI" value={formatInr(result.monthlyEmi)} highlight />
              <ResultRow label="Total interest" value={formatInr(result.totalInterest)} />
              <ResultRow label="Total payable" value={formatInr(result.totalPayable)} />
            </div>
            <BreakdownBar principalPercent={principalPercent} interestPercent={interestPercent} />
          </>
        )}
      </div>
    </section>
  );
}

function ResultRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className={styles.resultItem}>
      <span className={styles.resultLabel}>{label}</span>
      <span className={`${styles.resultValue} ${highlight ? styles.resultValueEmi : ''}`}>
        {value}
      </span>
    </div>
  );
}

function BreakdownBar({
  principalPercent,
  interestPercent,
}: {
  principalPercent: number;
  interestPercent: number;
}) {
  return (
    <div className={styles.breakdown}>
      <p className={styles.breakdownLabel}>Principal vs interest (of total payable)</p>
      <div
        className={styles.breakdownBar}
        role="img"
        aria-label={`Principal ${principalPercent.toFixed(1)} percent, interest ${interestPercent.toFixed(1)} percent`}
      >
        <div className={styles.breakdownPrincipal} style={{ width: `${principalPercent}%` }} />
        <div className={styles.breakdownInterest} style={{ width: `${interestPercent}%` }} />
      </div>
      <div className={styles.breakdownLegend}>
        <span>
          <span className={`${styles.legendDot} ${styles.legendPrincipal}`} aria-hidden />
          Principal {principalPercent.toFixed(1)}%
        </span>
        <span>
          <span className={`${styles.legendDot} ${styles.legendInterest}`} aria-hidden />
          Interest {interestPercent.toFixed(1)}%
        </span>
      </div>
    </div>
  );
}
