import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { EmiCalculator } from './EmiCalculator';

describe('EmiCalculator', () => {
  it('shows EMI hero for default valid values', () => {
    render(<EmiCalculator />);
    expect(screen.getByText('Your monthly EMI')).toBeInTheDocument();
    expect(screen.queryByText(/Tweak the sliders/)).not.toBeInTheDocument();
    expect(screen.getByText('Total interest')).toBeInTheDocument();
  });

  it('shows validation error and placeholder for out-of-range amount', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const amountInput = screen.getByRole('textbox', { name: 'How much do you need?' });
    await user.clear(amountInput);
    await user.type(amountInput, '100');

    expect(screen.getByRole('alert')).toHaveTextContent(/amount/i);
    expect(screen.getByText(/Tweak the sliders/)).toBeInTheDocument();
  });

  it('parses lakh shorthand in amount field', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const amountInput = screen.getByRole('textbox', { name: 'How much do you need?' });
    await user.clear(amountInput);
    await user.type(amountInput, '10L');
    await user.tab();

    expect(screen.getByRole('button', { name: '₹10L' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('updates total interest when rate is 0%', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const rateInput = screen.getByRole('textbox', { name: "What's the interest rate?" });
    await user.clear(rateInput);
    await user.type(rateInput, '0');

    const interestRow = screen.getByText('Total interest').closest('li');
    expect(interestRow).toBeTruthy();
    expect(within(interestRow!).getByText(/₹0\.00/)).toBeInTheDocument();
  });

  it('links invalid amount to error for accessibility', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const amountInput = screen.getByRole('textbox', { name: 'How much do you need?' });
    await user.clear(amountInput);

    expect(amountInput).toHaveAttribute('aria-invalid', 'true');
    const errorId = amountInput.getAttribute('aria-describedby');
    expect(errorId).toBeTruthy();
    const errorNode = document.getElementById(errorId!.split(' ')[0]);
    expect(errorNode).toHaveAttribute('role', 'alert');
  });

  it('switches tenure unit', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    await user.click(screen.getByRole('button', { name: 'Months' }));
    expect(screen.getByRole('button', { name: 'Months' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('applies tenure preset chip', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    await user.click(screen.getByRole('button', { name: '10 yrs' }));
    expect(screen.getByRole('button', { name: '10 yrs' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('reveals yearly amortization table when expanded', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const summary = screen.getByText(/Year-by-year breakdown/);
    await user.click(summary);
    expect(screen.getByRole('columnheader', { name: 'Year' })).toBeInTheDocument();
    expect(screen.getByRole('rowheader', { name: '1' })).toBeInTheDocument();
  });
});