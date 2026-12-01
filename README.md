# Loan EMI Calculator

A small React + TypeScript app with a reusable `<EmiCalculator />` component. Enter loan amount, annual interest rate, and tenure to see monthly EMI, total interest, total payable, and a principal-vs-interest breakdown — amounts formatted in Indian rupees (`en-IN`).

Built as a take-home exercise for Credit Samadhaan (Senior Mobile App Developer).

**Live demo:** https://sagardhandhalya.github.io/emi-calculator/

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit + component tests
npm run lint
npm run build
```

## Design decisions

- **Pure calculation module** (`src/lib/emi.ts`) — no React dependencies; easy to unit test and reuse (e.g. in React Native later).
- **Validation separate from UI** (`src/lib/validation.ts`) — field rules and ranges live in one place; the component only renders errors.
- **Live updates** — results recompute on every valid keystroke via `useMemo`; invalid input shows inline errors and a single placeholder instead of stale numbers.
- **CSS Modules** — scoped styles, no UI framework; responsive layout and focus rings for keyboard users.
- **Accessibility** — labels, `aria-invalid`, `aria-describedby` on errors, `aria-live` on results, toggle buttons with `aria-pressed`.

## Formula

Monthly rate \(r = \frac{\text{annual \%}}{12 \times 100}\), tenure \(n\) in months:

\[
\text{EMI} = \frac{P \cdot r \cdot (1+r)^n}{(1+r)^n - 1}
\]

When annual rate is **0%**: \(\text{EMI} = P / n\).

**Assumptions (documented, not hidden):**

- Reducing-balance loan with fixed monthly EMI
- Rate is nominal annual %; no fees, GST, or prepayment
- Rounding is for display only (`Intl.NumberFormat`); internal math uses IEEE doubles

## What I'd add next

- Amortisation schedule (month-by-month principal/interest)
- Prepayment / partial-prepayment simulation
- Persist last inputs in `localStorage`
- Shareable URL with query params
- React Native port using the same `emi` + `validation` modules

## License

MIT
