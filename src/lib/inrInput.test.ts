import { describe, expect, it } from 'vitest';
import { formatIndianAmountCompact, parseIndianAmount } from './inrInput';

describe('parseIndianAmount', () => {
  it('parses plain numbers and commas', () => {
    expect(parseIndianAmount('500000')).toBe(500_000);
    expect(parseIndianAmount('5,00,000')).toBe(500_000);
    expect(parseIndianAmount('₹ 12,34,567')).toBe(1_234_567);
  });

  it('parses lakh and crore suffixes', () => {
    expect(parseIndianAmount('5L')).toBe(500_000);
    expect(parseIndianAmount('5 lac')).toBe(500_000);
    expect(parseIndianAmount('1.5 crore')).toBe(15_000_000);
    expect(parseIndianAmount('2cr')).toBe(20_000_000);
  });

  it('returns null for empty or invalid', () => {
    expect(parseIndianAmount('')).toBeNull();
    expect(parseIndianAmount('abc')).toBeNull();
  });
});

describe('formatIndianAmountCompact', () => {
  it('formats lakhs and crores', () => {
    expect(formatIndianAmountCompact(500_000)).toBe('₹5L');
    expect(formatIndianAmountCompact(10_000_000)).toBe('₹1Cr');
  });
});
