// North Salinas shared card: the one live pilot. These facts are the single
// source for the spot map, the category check, and the advertiser terms, so
// every surface quotes the same numbers for the same card.
export const NORTH_SALINAS_CARD = {
  name: "North Salinas",
  pricePerAdvertiser: 199,
  deposit: 50,
  cardSize: "6 × 11",
  totalSpots: 16,
  spotsPerSide: 8,
  approxHomes: "2,443",
  mailTriggerPaidSpots: 8,
  freeHoldHours: 48,
  balanceDueDaysAfterTrigger: 3,
  dropDeadDaysAfterFirstDeposit: 90,
  dropOffBusinessDaysAfterTrigger: 10,
  evidenceBusinessDaysAfterDrop: 5,
  refundBusinessDays: 5,
  proofReplyDays: 3,
  foundingLockCards: 2,
} as const;

// Categories already claimed on the current card. Empty today: no spot on
// the North Salinas pilot has been sold or reserved yet. Update this list by
// hand, in the same change that records the sale or the confirmed hold, and
// nowhere else; the spot map and the category check read only this list.
export const TAKEN_CATEGORIES: readonly string[] = [];

export function normalizeCategory(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function categoryStatus(category: string): "open" | "taken" {
  const wanted = normalizeCategory(category);
  if (!wanted) return "open";
  return TAKEN_CATEGORIES.some(
    (taken) => normalizeCategory(taken) === wanted,
  )
    ? "taken"
    : "open";
}

// Quick picks for the category checker. Listing a category here is a typing
// shortcut only; it does not reserve or claim anything.
export const COMMON_CATEGORIES: readonly string[] = [
  "Auto repair",
  "Bakery",
  "Barber shop",
  "Coffee shop",
  "Dental",
  "Electrician",
  "Fitness",
  "Florist",
  "Hair salon",
  "House cleaning",
  "HVAC",
  "Insurance",
  "Landscaping",
  "Painting",
  "Pet care",
  "Plumbing",
  "Real estate",
  "Restaurant",
  "Roofing",
  "Taqueria",
  "Tax preparation",
  "Tire shop",
];

// Fictional example ads for the labeled sample card. These businesses do not
// exist; the sample shows layout only and never counts as a booking.
export const PILOT_SAMPLE_ADS: readonly (readonly [string, string])[] = [
  ["CAFE · EXAMPLE", "A good morning starts nearby"],
  ["PLUMBING · EXAMPLE", "Help for the unexpected"],
  ["PET CARE · EXAMPLE", "For their favorite companion"],
  ["LANDSCAPING · EXAMPLE", "Make room for outdoor living"],
  ["AUTO CARE · EXAMPLE", "Keep the week moving"],
  ["FITNESS · EXAMPLE", "Start a new local routine"],
  ["HOUSE CLEANING · EXAMPLE", "Come home to a fresh start"],
  ["BAKERY · EXAMPLE", "Something worth sharing"],
  ["ELECTRICAL · EXAMPLE", "A brighter idea for home"],
  ["FLORIST · EXAMPLE", "Make an ordinary day special"],
  ["PAINTING · EXAMPLE", "Give your space a fresh look"],
  ["BIKE SHOP · EXAMPLE", "Ready for the next ride"],
  ["WINDOW CARE · EXAMPLE", "Let the light back in"],
  ["BOOKSHOP · EXAMPLE", "Find your next favorite"],
  ["APPLIANCE REPAIR · EXAMPLE", "Get back to your routine"],
  ["GARDEN SHOP · EXAMPLE", "Grow something you love"],
];
