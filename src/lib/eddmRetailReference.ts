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

export function breakEvenSlots(cost: number, spotPrice: number, discount: number, capacity: number): number | null {
  if (![cost, spotPrice, discount].every(Number.isFinite) || cost < 0 || spotPrice <= 0 ||
      discount < 0 || discount >= 100 || !Number.isSafeInteger(capacity) || capacity <= 0) return null;
  const count = Math.ceil(cost / (spotPrice * (1 - discount / 100)));
  return count <= capacity ? count : null;
}
