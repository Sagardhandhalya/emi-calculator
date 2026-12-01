import { describe, expect, it } from 'vitest';
import { buildYearlyAmortizationSchedule } from './amortization';
import { calculateEmi } from './emi';

describe('buildYearlyAmortizationSchedule', () => {
  it('returns empty for invalid tenure', () => {
    expect(
      buildYearlyAmortizationSchedule({
        principal: 100_000,
        annualRatePercent: 10,
        tenureMonths: 0,
        monthlyEmi: 1000,
      }),
    ).toEqual([]);
  });

  it('allocates all principal with zero interest at 0% rate', () => {
    const principal = 120_000;
    const tenureMonths = 12;
    const monthlyEmi = principal / tenureMonths;
    const rows = buildYearlyAmortizationSchedule({
      principal,
      annualRatePercent: 0,
      tenureMonths,
      monthlyEmi,
    });

    expect(rows).toHaveLength(1);
    expect(rows[0].year).toBe(1);
    expect(rows[0].interestPaid).toBeCloseTo(0, 6);
    expect(rows[0].principalPaid).toBeCloseTo(principal, 6);
    expect(rows[0].closingBalance).toBeCloseTo(0, 6);
  });

  it('sums yearly principal and interest to match loan totals', () => {
    const principal = 1_000_000;
    const tenureValue = 2;
    const annualRatePercent = 9;
    const { monthlyEmi, tenureMonths, totalInterest, totalPayable } = calculateEmi({
      principal,
      annualRatePercent,
      tenureValue,
      tenureUnit: 'years',
    });

    const rows = buildYearlyAmortizationSchedule({
      principal,
      annualRatePercent,
      tenureMonths,
      monthlyEmi,
    });

    expect(rows).toHaveLength(2);
    const sumPrincipal = rows.reduce((s, r) => s + r.principalPaid, 0);
    const sumInterest = rows.reduce((s, r) => s + r.interestPaid, 0);
    expect(sumPrincipal).toBeCloseTo(principal, 0);
    expect(sumInterest).toBeCloseTo(totalInterest, 0);
    expect(sumPrincipal + sumInterest).toBeCloseTo(totalPayable, 0);
    expect(rows[rows.length - 1].closingBalance).toBeCloseTo(0, 0);
  });

  it('creates one row per year for long tenures', () => {
    const { monthlyEmi, tenureMonths } = calculateEmi({
      principal: 500_000,
      annualRatePercent: 8.5,
      tenureValue: 5,
      tenureUnit: 'years',
    });
    const rows = buildYearlyAmortizationSchedule({
      principal: 500_000,
      annualRatePercent: 8.5,
      tenureMonths,
      monthlyEmi,
    });
    expect(rows).toHaveLength(5);
    expect(rows.map((r) => r.year)).toEqual([1, 2, 3, 4, 5]);
  });
});
