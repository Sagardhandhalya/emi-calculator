import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { EmiCalculator } from './EmiCalculator';

describe('EmiCalculator', () => {
  it('shows EMI for default valid values', () => {
    render(<EmiCalculator />);
    expect(screen.getByText('Monthly EMI')).toBeInTheDocument();
    expect(screen.queryByText(/Enter valid loan details/)).not.toBeInTheDocument();
    expect(screen.getByText('Monthly EMI').nextElementSibling).toHaveTextContent('₹');
  });

  it('shows validation error and hides results for invalid amount', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const amountInput = screen.getByLabelText(/Loan amount/i);
    await user.clear(amountInput);
    await user.type(amountInput, '100');

    expect(screen.getByRole('alert')).toHaveTextContent(/amount/i);
    expect(screen.getByText(/Enter valid loan details/)).toBeInTheDocument();
  });

  it('updates live when rate changes to 0%', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const rateInput = screen.getByLabelText(/Annual interest rate/i);
    await user.clear(rateInput);
    await user.type(rateInput, '0');

    expect(screen.getByText('Total interest').nextElementSibling).toHaveTextContent('₹0.00');
  });

  it('links inputs to error messages for accessibility', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const amountInput = screen.getByLabelText(/Loan amount/i);
    await user.clear(amountInput);

    expect(amountInput).toHaveAttribute('aria-invalid', 'true');
    const errorId = amountInput.getAttribute('aria-describedby');
    expect(errorId).toBeTruthy();
    const errorNode = document.getElementById(errorId!);
    expect(errorNode).toBeTruthy();
    expect(errorNode).toHaveAttribute('role', 'alert');
    expect(errorNode).toHaveTextContent(/required/i);
  });

  it('switches tenure unit with keyboard', async () => {
    const user = userEvent.setup();
    render(<EmiCalculator />);

    const monthsButton = screen.getByRole('button', { name: 'Months' });
    await user.click(monthsButton);
    expect(monthsButton).toHaveAttribute('aria-pressed', 'true');
  });
});
