import { describe, expect, it } from 'vitest';
import { calculateEmi, tenureToMonths } from './emi';

describe('tenureToMonths', () => {
  it('converts years to months', () => {
    expect(tenureToMonths(5, 'years')).toBe(60);
  });

  it('keeps months as-is', () => {
    expect(tenureToMonths(18, 'months')).toBe(18);
  });
});

describe('calculateEmi', () => {
  it('uses P/n when annual rate is 0%', () => {
    const result = calculateEmi({
      principal: 120_000,
      annualRatePercent: 0,
      tenureValue: 12,
      tenureUnit: 'months',
    });

    expect(result.monthlyEmi).toBe(10_000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalPayable).toBe(120_000);
    expect(result.tenureMonths).toBe(12);
  });

  it('computes EMI with standard reducing-balance formula', () => {
    const result = calculateEmi({
      principal: 1_000_000,
      annualRatePercent: 10,
      tenureValue: 1,
      tenureUnit: 'years',
    });

    expect(result.tenureMonths).toBe(12);
    expect(result.monthlyEmi).toBeCloseTo(87_915.89, 1);
    expect(result.totalPayable).toBeCloseTo(result.monthlyEmi * 12, 2);
    expect(result.totalInterest).toBeCloseTo(result.totalPayable - 1_000_000, 2);
  });

  it('accepts tenure in months', () => {
    const yearly = calculateEmi({
      principal: 500_000,
      annualRatePercent: 8.5,
      tenureValue: 2,
      tenureUnit: 'years',
    });
    const monthly = calculateEmi({
      principal: 500_000,
      annualRatePercent: 8.5,
      tenureValue: 24,
      tenureUnit: 'months',
    });

    expect(monthly.monthlyEmi).toBeCloseTo(yearly.monthlyEmi, 10);
    expect(monthly.totalInterest).toBeCloseTo(yearly.totalInterest, 6);
  });
});
