export type TenureUnit = 'years' | 'months';

export interface EmiInput {
  principal: number;
  annualRatePercent: number;
  tenureValue: number;
  tenureUnit: TenureUnit;
}

export interface EmiResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
  tenureMonths: number;
}

export function tenureToMonths(value: number, unit: TenureUnit): number {
  return unit === 'years' ? value * 12 : value;
}

/**
 * EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 * where r is monthly interest rate (annual % / 12 / 100).
 * For 0% annual rate: EMI = P / n.
 */
export function calculateEmi(input: EmiInput): EmiResult {
  const { principal, annualRatePercent, tenureValue, tenureUnit } = input;
  const n = tenureToMonths(tenureValue, tenureUnit);

  let monthlyEmi: number;

  if (annualRatePercent === 0) {
    monthlyEmi = principal / n;
  } else {
    const r = annualRatePercent / 12 / 100;
    const factor = Math.pow(1 + r, n);
    monthlyEmi = (principal * r * factor) / (factor - 1);
  }

  const totalPayable = monthlyEmi * n;
  const totalInterest = totalPayable - principal;

  return {
    monthlyEmi,
    totalInterest,
    totalPayable,
    tenureMonths: n,
  };
}
