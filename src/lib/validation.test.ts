import { describe, expect, it } from 'vitest';
import { isFormValid, validateEmiForm } from './validation';

const validForm = {
  amount: '500000',
  rate: '8.5',
  tenure: '20',
  tenureUnit: 'years' as const,
};

describe('validateEmiForm', () => {
  it('returns no errors for valid input', () => {
    expect(validateEmiForm(validForm)).toEqual({});
    expect(isFormValid(validateEmiForm(validForm))).toBe(true);
  });

  it('requires loan amount', () => {
    const errors = validateEmiForm({ ...validForm, amount: '' });
    expect(errors.amount).toMatch(/please enter/i);
  });

  it('rejects non-numeric amount', () => {
    const errors = validateEmiForm({ ...validForm, amount: 'abc' });
    expect(errors.amount).toMatch(/number/i);
  });

  it('enforces loan amount range', () => {
    expect(validateEmiForm({ ...validForm, amount: '500' }).amount).toBeDefined();
    expect(validateEmiForm({ ...validForm, amount: '100000001' }).amount).toBeDefined();
  });

  it('enforces interest rate range', () => {
    expect(validateEmiForm({ ...validForm, rate: '-1' }).rate).toBeDefined();
    expect(validateEmiForm({ ...validForm, rate: '55' }).rate).toBeDefined();
  });

  it('allows 0% interest', () => {
    expect(validateEmiForm({ ...validForm, rate: '0' })).toEqual({});
  });

  it('rejects fractional tenure', () => {
    const errors = validateEmiForm({ ...validForm, tenure: '2.5' });
    expect(errors.tenure).toMatch(/whole number/i);
  });

  it('validates tenure in months', () => {
    const errors = validateEmiForm({
      ...validForm,
      tenure: '400',
      tenureUnit: 'months',
    });
    expect(errors.tenure).toBeDefined();
  });

  it('validates tenure in years', () => {
    const errors = validateEmiForm({
      ...validForm,
      tenure: '31',
      tenureUnit: 'years',
    });
    expect(errors.tenure).toBeDefined();
  });
});
