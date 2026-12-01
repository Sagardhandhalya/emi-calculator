import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { buildYearlyAmortizationSchedule } from '../../lib/amortization';
import { calculateEmi, type TenureUnit } from '../../lib/emi';
import { formatInr } from '../../lib/format';
import {
  formatIndianAmountCompact,
  formatIndianAmountGrouped,
  parseIndianAmount,
} from '../../lib/inrInput';
import {
  formValuesToEmiInput,
  isFormValid,
  validateEmiForm,
  type EmiFormValues,
} from '../../lib/validation';
import { AmortizationSection } from './AmortizationSection';
import { ChipRow } from './ChipRow';
import { DonutChart } from './DonutChart';
import { EmiHero } from './EmiHero';
import styles from './EmiCalculator.module.css';
import { AMOUNT_PRESETS, SLIDER, TENURE_YEAR_PRESETS } from './presets';
import { SliderField } from './SliderField';
import { SparkleBurst } from './SparkleBurst';

const defaultValues: EmiFormValues = {
  amount: '500000',
  rate: '8.5',
  tenure: '20',
  tenureUnit: 'years',
};

function toAmountString(n: number): string {
  return String(Math.round(n));
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function EmiCalculator() {
  const baseId = useId();
  const [values, setValues] = useState<EmiFormValues>(defaultValues);
  const [amountDraft, setAmountDraft] = useState<string | null>(null);
  const [rateDraft, setRateDraft] = useState<string | null>(null);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const wasValidRef = useRef(false);

  const errors = useMemo(() => validateEmiForm(values), [values]);
  const valid = isFormValid(errors);

  const result = useMemo(() => {
    if (!valid) return null;
    return calculateEmi(formValuesToEmiInput(values));
  }, [valid, values]);

  const amortizationRows = useMemo(() => {
    if (!result || !valid) return [];
    return buildYearlyAmortizationSchedule({
      principal: Number(values.amount),
      annualRatePercent: Number(values.rate),
      tenureMonths: result.tenureMonths,
      monthlyEmi: result.monthlyEmi,
    });
  }, [result, valid, values.amount, values.rate]);

  useEffect(() => {
    if (valid && result && !wasValidRef.current) {
      setCelebrateKey((k) => k + 1);
    }
    wasValidRef.current = valid;
  }, [valid, result]);

  const celebrate = () => setCelebrateKey((k) => k + 1);

  const amountNum = Number(values.amount);
  const rateNum = Number(values.rate);
  const tenureNum = Number(values.tenure);

  const tenureSlider = values.tenureUnit === 'years' ? SLIDER.tenureYears : SLIDER.tenureMonths;

  const amountDisplay =
    amountDraft ??
    (Number.isFinite(amountNum) && values.amount !== ''
      ? formatIndianAmountGrouped(amountNum)
      : '');

  const rateDisplay = rateDraft ?? values.rate;

  const setAmount = (n: number) => {
    const clamped = clamp(n, SLIDER.amount.min, SLIDER.amount.max);
    setValues((prev) => ({ ...prev, amount: toAmountString(clamped) }));
    setAmountDraft(null);
  };

  const setRate = (n: number) => {
    const clamped = clamp(n, SLIDER.rate.min, SLIDER.rate.max);
    const rounded = Math.round(clamped * 10) / 10;
    setValues((prev) => ({ ...prev, rate: String(rounded) }));
    setRateDraft(null);
  };

  const setTenure = (n: number) => {
    const clamped = clamp(n, tenureSlider.min, tenureSlider.max);
    setValues((prev) => ({ ...prev, tenure: String(Math.round(clamped)) }));
  };

  const setTenureUnit = (unit: TenureUnit) => {
    setValues((prev) => ({ ...prev, tenureUnit: unit }));
  };

  const fieldIds = {
    tenureToggle: `${baseId}-tenure-unit`,
  };

  const handleAmountPreset = (n: number) => {
    celebrate();
    setAmount(n);
  };

  const handleTenurePreset = (n: number) => {
    celebrate();
    setTenure(n);
  };

  return (
    <section className={styles.root} aria-labelledby={`${baseId}-heading`}>
      <h2 id={`${baseId}-heading`} className={styles.title}>
        <span className={styles.titleEmoji} aria-hidden="true">
          🧮
        </span>
        Let&apos;s crunch your EMI
      </h2>

      <form className={styles.form} noValidate onSubmit={(e) => e.preventDefault()}>
        <SliderField
          labelText="How much do you need?"
          label={
            <>
              <span className={styles.labelEmoji} aria-hidden="true">
                💰
              </span>
              How much do you need?
            </>
          }
          value={Number.isFinite(amountNum) ? amountNum : SLIDER.amount.min}
          onChange={setAmount}
          min={SLIDER.amount.min}
          max={SLIDER.amount.max}
          step={SLIDER.amount.step}
          formatSliderLabel={(n) => formatIndianAmountCompact(n)}
          textValue={amountDisplay}
          onTextChange={(raw) => {
            setAmountDraft(raw);
            const parsed = parseIndianAmount(raw);
            if (parsed != null) setValues((prev) => ({ ...prev, amount: toAmountString(parsed) }));
            if (raw.trim() === '') setValues((prev) => ({ ...prev, amount: '' }));
          }}
          onTextBlur={() => setAmountDraft(null)}
          error={errors.amount}
        />
        <ChipRow
          label="Quick loan amounts"
          options={AMOUNT_PRESETS}
          selectedValue={amountNum}
          onSelect={handleAmountPreset}
        />

        <SliderField
          labelText="What's the interest rate?"
          label={
            <>
              <span className={styles.labelEmoji} aria-hidden="true">
                📈
              </span>
              What&apos;s the interest rate?
            </>
          }
          value={Number.isFinite(rateNum) ? rateNum : 0}
          onChange={setRate}
          min={SLIDER.rate.min}
          max={SLIDER.rate.max}
          step={SLIDER.rate.step}
          formatSliderLabel={(n) => `${n.toFixed(1)}%`}
          textValue={rateDisplay}
          onTextChange={(raw) => {
            setRateDraft(raw);
            if (raw.trim() === '') {
              setValues((prev) => ({ ...prev, rate: '' }));
              return;
            }
            const parsed = Number(raw);
            if (Number.isFinite(parsed)) setValues((prev) => ({ ...prev, rate: raw }));
          }}
          onTextBlur={() => setRateDraft(null)}
          error={errors.rate}
        />

        <div className={styles.tenureBlock}>
          <SliderField
            labelText="How long will you borrow?"
            label={
              <>
                <span className={styles.labelEmoji} aria-hidden="true">
                  ⏳
                </span>
                How long will you borrow?
              </>
            }
            value={Number.isFinite(tenureNum) ? tenureNum : tenureSlider.min}
            onChange={setTenure}
            min={tenureSlider.min}
            max={tenureSlider.max}
            step={tenureSlider.step}
            formatSliderLabel={(n) =>
              values.tenureUnit === 'years' ? `${n} years` : `${n} months`
            }
            textValue={values.tenure}
            onTextChange={(raw) => setValues((prev) => ({ ...prev, tenure: raw }))}
            inputMode="numeric"
            error={errors.tenure}
            describedBy={fieldIds.tenureToggle}
          />
          <div
            id={fieldIds.tenureToggle}
            className={styles.toggleGroup}
            role="group"
            aria-label="Tenure unit"
          >
            <button
              type="button"
              className={`${styles.toggle} ${values.tenureUnit === 'years' ? styles.toggleOn : ''}`}
              aria-pressed={values.tenureUnit === 'years'}
              onClick={() => setTenureUnit('years')}
            >
              Years
            </button>
            <button
              type="button"
              className={`${styles.toggle} ${values.tenureUnit === 'months' ? styles.toggleOn : ''}`}
              aria-pressed={values.tenureUnit === 'months'}
              onClick={() => setTenureUnit('months')}
            >
              Months
            </button>
          </div>
          {values.tenureUnit === 'years' ? (
            <ChipRow
              label="Quick tenure"
              options={TENURE_YEAR_PRESETS}
              selectedValue={tenureNum}
              onSelect={handleTenurePreset}
            />
          ) : null}
        </div>
      </form>

      <div className={styles.results} aria-live="polite">
        <SparkleBurst trigger={celebrateKey} />
        {!valid || !result ? (
          <p className={styles.placeholder}>
            <span aria-hidden="true">👆</span> Tweak the sliders or fill in the details — your
            EMI will pop up here!
          </p>
        ) : (
          <ResultsLayout
            result={result}
            principal={Number(values.amount)}
            amortizationRows={amortizationRows}
          />
        )}
      </div>
    </section>
  );
}

function ResultsLayout({
  result,
  principal,
  amortizationRows,
}: {
  result: NonNullable<ReturnType<typeof calculateEmi>>;
  principal: number;
  amortizationRows: ReturnType<typeof buildYearlyAmortizationSchedule>;
}) {
  const chartKey = `${principal}-${result.totalInterest.toFixed(0)}`;

  return (
    <>
      <EmiHero monthlyEmi={result.monthlyEmi} />
      <div className={styles.summaryRow}>
        <DonutChart
          key={chartKey}
          principal={principal}
          interest={result.totalInterest}
          label={`Principal and interest breakdown: ${((principal / result.totalPayable) * 100).toFixed(1)} percent principal`}
        />
        <ul className={styles.statList}>
          <li>
            <span className={styles.statLabel}>Total interest</span>
            <span className={styles.statValue}>{formatInr(result.totalInterest)}</span>
          </li>
          <li>
            <span className={styles.statLabel}>Total payable</span>
            <span className={styles.statValue}>{formatInr(result.totalPayable)}</span>
          </li>
        </ul>
      </div>
      <AmortizationSection rows={amortizationRows} />
    </>
  );
}