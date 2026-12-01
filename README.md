# Loan EMI Calculator

A playful, production-minded React + TypeScript EMI calculator with sliders, Indian amount shorthand (lakhs/crores), yearly amortisation, and a reusable `<EmiCalculator />` component. Built for the Credit Samadhaan senior mobile take-home.

**Live demo:** https://sagardhandhalya.github.io/emi-calculator/

![Playful EMI calculator UI](./docs/screenshot.png)

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit + component tests
npm run lint
npm run build
```

## Design (PLAYFUL)

- **Pastel fintech palette** — lavender, mint, peach, and sky gradients with vivid purple primary (WCAG AA text contrast).
- **Typography** — Nunito for headings/UI; Inter tabular figures for money.
- **Interaction** — synced sliders + inputs, preset chips, EMI count-up, donut breakdown, expandable yearly table, light sparkle burst on first valid result / presets (`prefers-reduced-motion` respected).
- **Themes** — light and dark playful variants via CSS variables (`data-theme`).

## Architecture

- **Pure calculation module** (`src/lib/emi.ts`) — standard EMI formula, 0% → `P/n`.
- **Amortisation** (`src/lib/amortization.ts`) — reducing-balance, aggregated by year.
- **INR input** (`src/lib/inrInput.ts`) — parse `5L`, `1.2Cr`, grouped digits.
- **Validation** (`src/lib/validation.ts`) — shared rules; friendly inline errors.
- **Accessibility** — labelled fields, `aria-invalid`, `aria-describedby`, `aria-live` EMI, keyboard-friendly chips/toggles.

## Formula

Monthly rate \(r = \frac{\text{annual \%}}{12 \times 100}\), tenure \(n\) in months:

\[
\text{EMI} = \frac{P \cdot r \cdot (1+r)^n}{(1+r)^n - 1}
\]

When annual rate is **0%**: \(\text{EMI} = P / n\).

**Assumptions:** fixed monthly EMI, reducing balance, nominal annual rate, no fees/GST/prepayment; display rounding via `Intl.NumberFormat` only.

## What I'd add next

- Month-by-month amortisation + export (CSV/PDF)
- Prepayment simulation
- Shareable URL query params
- React Native shell reusing `emi`, `validation`, and `amortization` modules

## License

MIT