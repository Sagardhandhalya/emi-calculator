import { LOAN_AMOUNT_MAX, LOAN_AMOUNT_MIN, TENURE_MONTHS_MAX } from '../../lib/constants';

export const AMOUNT_PRESETS = [
  { label: '₹5L', value: 500_000 },
  { label: '₹10L', value: 1_000_000 },
  { label: '₹25L', value: 2_500_000 },
  { label: '₹50L', value: 5_000_000 },
] as const;

export const TENURE_YEAR_PRESETS = [
  { label: '5 yrs', value: 5 },
  { label: '10 yrs', value: 10 },
  { label: '20 yrs', value: 20 },
] as const;

export const SLIDER = {
  amount: { min: LOAN_AMOUNT_MIN, max: LOAN_AMOUNT_MAX, step: 10_000 },
  rate: { min: 0, max: 50, step: 0.1 },
  tenureYears: { min: 1, max: TENURE_MONTHS_MAX / 12, step: 1 },
  tenureMonths: { min: 1, max: TENURE_MONTHS_MAX, step: 1 },
} as const;
