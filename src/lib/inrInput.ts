const LAKH = 100_000;
const CRORE = 10_000_000;

/**
 * Parse free-form Indian currency text: commas, ₹, 5L, 1.2Cr, 10 lakh, etc.
 * Returns null when the string has no parseable number.
 */
export function parseIndianAmount(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const normalized = trimmed
    .replace(/₹|rs\.?|inr/gi, '')
    .replace(/,/g, '')
    .replace(/\s+/g, '')
    .toLowerCase();

  if (!normalized) return null;

  const croreMatch = normalized.match(/^(\d+(?:\.\d+)?)(?:cr(?:ore)?s?)$/);
  if (croreMatch) return Number(croreMatch[1]) * CRORE;

  const lakhMatch = normalized.match(/^(\d+(?:\.\d+)?)(?:l(?:ac|akh)?s?)$/);
  if (lakhMatch) return Number(lakhMatch[1]) * LAKH;

  const kMatch = normalized.match(/^(\d+(?:\.\d+)?)k$/);
  if (kMatch) return Number(kMatch[1]) * 1_000;

  const plain = Number(normalized);
  return Number.isFinite(plain) ? plain : null;
}

/** Compact Indian labels for chips and blur formatting (e.g. ₹5L, ₹1.2Cr). */
export function formatIndianAmountCompact(amount: number): string {
  if (amount >= CRORE) {
    const crores = amount / CRORE;
    const text = crores % 1 === 0 ? String(crores) : crores.toFixed(2).replace(/\.?0+$/, '');
    return `₹${text}Cr`;
  }
  if (amount >= LAKH) {
    const lakhs = amount / LAKH;
    const text = lakhs % 1 === 0 ? String(lakhs) : lakhs.toFixed(2).replace(/\.?0+$/, '');
    return `₹${text}L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatIndianAmountGrouped(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
