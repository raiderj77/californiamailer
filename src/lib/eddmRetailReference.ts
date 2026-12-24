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

// Use decimal digits and rational integer arithmetic, not binary floating-point
// multiplication at a half-cent boundary. BigInt() (rather than bigint
// literals) is intentional for the existing ES2017 TypeScript target.
type DecimalRatio = { numerator: bigint; denominator: bigint };
const ZERO = BigInt(0);
const ONE = BigInt(1);
const TWO = BigInt(2);
const TEN = BigInt(10);
const HUNDRED = BigInt(100);
const MAX_SAFE_CENTS = BigInt(Number.MAX_SAFE_INTEGER);

function decimalRatio(value: number | string): DecimalRatio | null {
  if (typeof value === 'number' && (!Number.isFinite(value) || value < 0)) return null;
  const text = String(value);
  if (text.length > 350) return null;
  const match = /^(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(text);
  // Scientific notation is only for Number's canonical representation, not raw inputs.
  if (!match || (typeof value === 'string' && match[4] !== undefined)) return null;
  const whole = match[1] ?? '0';
  const fraction = match[2] ?? match[3] ?? '';
  const exponent = Number(match[4] ?? 0);
  const scale = fraction.length - exponent;
  if (!Number.isSafeInteger(scale) || Math.abs(scale) > 700) return null;
  const digits = BigInt(whole + fraction);
  return scale >= 0
    ? { numerator: digits, denominator: TEN ** BigInt(scale) }
    : { numerator: digits * TEN ** BigInt(-scale), denominator: ONE };
}

function roundHalfUp(numerator: bigint, denominator: bigint): bigint {
  return (numerator * TWO + denominator) / (denominator * TWO);
}

function asSafeCents(value: bigint): number | null {
  return value >= ZERO && value <= MAX_SAFE_CENTS ? Number(value) : null;
}

export function currencyCents(value: number | string): number | null {
  const ratio = decimalRatio(value);
  return ratio === null ? null : asSafeCents(roundHalfUp(ratio.numerator * HUNDRED, ratio.denominator));
}

export function netSlotChargeCents(spotPrice: number | string, discount: number | string): number | null {
  const priceCents = currencyCents(spotPrice);
  const percent = decimalRatio(discount);
  if (priceCents === null || percent === null || percent.numerator > HUNDRED * percent.denominator) return null;
  const denominator = HUNDRED * percent.denominator;
  return asSafeCents(roundHalfUp(BigInt(priceCents) * (denominator - percent.numerator), denominator));
}

// Exact aggregate retail-reference cost from the raw inputs. Printing per
// piece can have fractions of a cent; round only the total, not each piece.
export function sharedRetailCostCents(quantity: number, printPerPiece: string, design: string, shipping: string): number | null {
  if (retailReferencePostage(quantity) === null) return null;
  const print = decimalRatio(printPerPiece);
  const designCost = decimalRatio(design);
  const shippingCost = decimalRatio(shipping);
  if (print === null || designCost === null || shippingCost === null) return null;
  const denominator = [print.denominator, designCost.denominator, shippingCost.denominator]
    .reduce((largest, item) => item > largest ? item : largest, ONE);
  const pieces = BigInt(quantity);
  const centsNumerator =
    pieces * (BigInt(26) * denominator + print.numerator * HUNDRED * (denominator / print.denominator)) +
    designCost.numerator * HUNDRED * (denominator / designCost.denominator) +
    shippingCost.numerator * HUNDRED * (denominator / shippingCost.denominator);
  return asSafeCents(roundHalfUp(centsNumerator, denominator));
}

export function breakEvenSlotsFromCents(costCents: number | null, netCents: number | null, capacity: number): number | null {
  if (costCents === null || netCents === null || !Number.isSafeInteger(costCents) || costCents < 0 ||
      !Number.isSafeInteger(netCents) || netCents <= 0 ||
      !Number.isSafeInteger(capacity) || capacity <= 0) return null;
  const net = BigInt(netCents);
  const count = (BigInt(costCents) + net - ONE) / net;
  return count <= BigInt(capacity) ? Number(count) : null;
}

export function breakEvenSlots(cost: number | string, spotPrice: number | string, discount: number | string, capacity: number): number | null {
  return breakEvenSlotsFromCents(currencyCents(cost), netSlotChargeCents(spotPrice, discount), capacity);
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

// Format exact integer cents without converting a large safe amount into a
// floating dollar value that cannot represent every cent.
export function formatCurrencyCents(cents: number): string {
  if (!Number.isSafeInteger(cents)) return 'Unavailable';
  const absolute = Math.abs(cents);
  const whole = Math.floor(absolute / 100);
  const fraction = String(absolute % 100).padStart(2, '0');
  return (cents < 0 ? '-$' : '$') + whole.toLocaleString('en-US') + '.' + fraction;
}
