import {
  ANNUAL_RATE_MAX,
  ANNUAL_RATE_MIN,
  LOAN_AMOUNT_MAX,
  LOAN_AMOUNT_MIN,
  TENURE_MONTHS_MAX,
  TENURE_MONTHS_MIN,
} from './constants';
import { tenureToMonths, type TenureUnit } from './emi';

export interface EmiFormValues {
  amount: string;
  rate: string;
  tenure: string;
  tenureUnit: TenureUnit;
}

export type EmiFormField = keyof Pick<EmiFormValues, 'amount' | 'rate' | 'tenure'>;

export type EmiFormErrors = Partial<Record<EmiFormField, string>>;

function parseRequiredNumber(raw: string, label: string): number | string {
  const trimmed = raw.trim();
  if (!trimmed) {
    return `Please enter ${label.toLowerCase()}`;
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return `${label} must be a number`;
  }
  return value;
}

export function validateEmiForm(values: EmiFormValues): EmiFormErrors {
  const errors: EmiFormErrors = {};

  const amountResult = parseRequiredNumber(values.amount, 'a loan amount');
  if (typeof amountResult === 'string') {
    errors.amount = amountResult;
  } else if (amountResult < LOAN_AMOUNT_MIN || amountResult > LOAN_AMOUNT_MAX) {
    errors.amount = `Enter an amount between ₹${LOAN_AMOUNT_MIN.toLocaleString('en-IN')} and ₹${LOAN_AMOUNT_MAX.toLocaleString('en-IN')}`;
  }

  const rateResult = parseRequiredNumber(values.rate, 'an interest rate');
  if (typeof rateResult === 'string') {
    errors.rate = rateResult;
  } else if (rateResult < ANNUAL_RATE_MIN || rateResult > ANNUAL_RATE_MAX) {
    errors.rate = `Rate must be between ${ANNUAL_RATE_MIN}% and ${ANNUAL_RATE_MAX}%`;
  }

  const tenureResult = parseRequiredNumber(values.tenure, 'a loan tenure');
  if (typeof tenureResult === 'string') {
    errors.tenure = tenureResult;
  } else if (tenureResult <= 0 || !Number.isInteger(tenureResult)) {
    errors.tenure = 'Tenure must be a positive whole number';
  } else {
    const months = tenureToMonths(tenureResult, values.tenureUnit);
    if (months < TENURE_MONTHS_MIN || months > TENURE_MONTHS_MAX) {
      const maxYears = TENURE_MONTHS_MAX / 12;
      errors.tenure =
        values.tenureUnit === 'years'
          ? `Tenure must be between 1 and ${maxYears} years`
          : `Tenure must be between ${TENURE_MONTHS_MIN} and ${TENURE_MONTHS_MAX} months`;
    }
  }

  return errors;
}

export function isFormValid(errors: EmiFormErrors): boolean {
  return Object.keys(errors).length === 0;
}

export function formValuesToEmiInput(values: EmiFormValues): {
  principal: number;
  annualRatePercent: number;
  tenureValue: number;
  tenureUnit: TenureUnit;
} {
  return {
    principal: Number(values.amount),
    annualRatePercent: Number(values.rate),
    tenureValue: Number(values.tenure),
    tenureUnit: values.tenureUnit,
  };
}
