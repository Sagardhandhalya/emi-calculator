export interface YearlyAmortizationRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  closingBalance: number;
}

export interface AmortizationInput {
  principal: number;
  annualRatePercent: number;
  tenureMonths: number;
  monthlyEmi: number;
}

/**
 * Month-by-month reducing balance, aggregated by calendar year (1 … n).
 */
export function buildYearlyAmortizationSchedule(input: AmortizationInput): YearlyAmortizationRow[] {
  const { principal, annualRatePercent, tenureMonths, monthlyEmi } = input;
  if (tenureMonths < 1 || principal <= 0) return [];

  const r = annualRatePercent / 12 / 100;
  let balance = principal;

  const yearMap = new Map<
    number,
    { principalPaid: number; interestPaid: number; closingBalance: number }
  >();

  for (let month = 1; month <= tenureMonths; month++) {
    const year = Math.ceil(month / 12);
    const interest = annualRatePercent === 0 ? 0 : balance * r;
    let principalComponent = monthlyEmi - interest;

    if (month === tenureMonths) {
      principalComponent = balance;
    }

    balance = Math.max(0, balance - principalComponent);

    const bucket = yearMap.get(year) ?? {
      principalPaid: 0,
      interestPaid: 0,
      closingBalance: balance,
    };
    bucket.principalPaid += principalComponent;
    bucket.interestPaid += interest;
    bucket.closingBalance = balance;
    yearMap.set(year, bucket);
  }

  return [...yearMap.entries()]
    .sort(([a], [b]) => a - b)
    .map(([year, data]) => ({
      year,
      principalPaid: data.principalPaid,
      interestPaid: data.interestPaid,
      totalPaid: data.principalPaid + data.interestPaid,
      closingBalance: data.closingBalance,
    }));
}
