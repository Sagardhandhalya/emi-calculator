# Loan EMI Calculator

Monochrome, CRED-inspired EMI calculator built with React + TypeScript. Sliders, INR shorthand, yearly amortisation, and a reusable `<EmiCalculator />` component — for the Credit Samadhaan senior mobile take-home.

**Live demo:** https://sagardhandhalya.github.io/emi-calculator/

![Bold monochrome EMI calculator](./docs/screenshot.png)

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit + component tests
npm run lint
npm run build
```

## Design

- **Bold & modern** — dark-first black/white palette, hairline borders, Space Grotesk display type, Inter tabular figures
- **Light mode** — inverted white/black via theme toggle
- **Motion** — subtle fade/slide, crisp EMI count-up, donut draw; respects `prefers-reduced-motion`
- **No colour accents** — principal vs interest shown as white vs grey only

## Architecture

- **EMI** (`src/lib/emi.ts`) — standard formula; 0% → `P/n`
- **Amortisation** (`src/lib/amortization.ts`) — reducing balance by year
- **INR input** (`src/lib/inrInput.ts`) — `5L`, `1.2Cr`, grouped digits
- **Validation** (`src/lib/validation.ts`) — shared rules, inline errors
- **A11y** — labelled fields, `aria-invalid`, `aria-describedby`, live EMI updates

## Formula

\[
\text{EMI} = \frac{P \cdot r \cdot (1+r)^n}{(1+r)^n - 1}
\]

Monthly \(r = \text{annual \%} / 12 / 100\). At **0%**: \(\text{EMI} = P/n\).

## License

MIT
