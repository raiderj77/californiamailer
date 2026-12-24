// USPS Notice 123 effective Oct 4, 2026: EDDM Retail flats up to 3.3 oz.
export const RATE = 0.260;
export const EFFECTIVE = '2026-10-04';
export const PRICE_SOURCE = 'https://pe.usps.com/text/DMM300/Notice123.htm';
export const RULES_SOURCE = 'https://pe.usps.com/text/dmm300/143.htm';
export const ROUTE_TOOL = 'https://eddm.usps.com/eddm/select-routes.htm';

export function retailReferencePostage(quantity: number): number | null {
  // Amount only; route/day plan and eligibility require separate verification.
  return Number.isSafeInteger(quantity) && quantity > 0 && Number.isSafeInteger(quantity * 26) ? quantity * 26 / 100 : null;
}

export function currencyCents(value: number): number | null {
  if (!Number.isFinite(value) || value < 0) return null;
  const cents = Math.round(value * 100);
  return Number.isSafeInteger(cents) ? cents : null;
}

export function netSlotChargeCents(spotPrice: number, discount: number): number | null {
  const priceCents = currencyCents(spotPrice);
  if (priceCents === null || !Number.isFinite(discount) || discount < 0 || discount > 100) return null;
  return Math.round(priceCents * (1 - discount / 100));
}

export function breakEvenSlots(cost: number, spotPrice: number, discount: number, capacity: number): number | null {
  const costCents = currencyCents(cost);
  const netCents = netSlotChargeCents(spotPrice, discount);
  if (costCents === null || netCents === null || netCents <= 0 ||
      !Number.isSafeInteger(capacity) || capacity <= 0) return null;
  const count = Math.ceil(costCents / netCents);
  return count <= capacity ? count : null;
}

// Keep raw number-input strings in the UI; invalid or blank values must not
// silently turn into free costs, rounded quantities, or valid estimates.
export function parseNonnegativeInput(raw: string): number {
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)) return NaN;
  const value = Number(raw);
  if (!Number.isFinite(value) || (value === 0 && /[1-9]/.test(raw))) return NaN;
  return value;
}

export function parseWholeInput(raw: string, allowZero = false): number {
  if (!/^\d+$/.test(raw)) return NaN;
  const value = Number(raw);
  return Number.isSafeInteger(value) && (allowZero ? value >= 0 : value > 0) ? value : NaN;
}
