'use client';

import { useAuth } from '@/lib/AuthContext';
import Sidebar from '@/components/Sidebar';
import { useState } from 'react';
import { RATE, EFFECTIVE, PRICE_SOURCE, RULES_SOURCE, retailReferencePostage, breakEvenSlotsFromCents, parseNonnegativeInput, parseWholeInput, currencyCents, netSlotChargeCents, sharedRetailCostCents, formatCurrencyCents } from '@/lib/eddmRetailReference';

type CardSize = '4x6' | '6x9' | '6x11' | '9x12' | '8.5x11';
type MailType = 'eddm-retail' | 'eddm-bmeu' | 'eddm-dscf' | 'eddm-nonprofit' | 'first-class-letter' | 'first-class-postcard' | 'marketing-mail';
type ServiceType = 'eddm' | 'coop' | 'solo';

interface CardSizeInfo {
  name: string;
  dimensions: string;
  eddmEligible: boolean;
  printCost: { min: number; max: number };
  description: string;
}

const cardSizes: Record<CardSize, CardSizeInfo> = {
  '4x6': {
    name: '4x6 Postcard',
    dimensions: '4" x 6"',
    eddmEligible: false,
    printCost: { min: 0.05, max: 0.10 },
    description: 'Standard postcard size. Not EDDM eligible (too small).',
  },
  '6x9': {
    name: '6x9 Postcard',
    dimensions: '6" x 9"',
    eddmEligible: false,
    printCost: { min: 0.07, max: 0.12 },
    description: 'Popular size for targeted mailings. Not EDDM eligible.',
  },
  '6x11': {
    name: '6x11 Postcard',
    dimensions: '6" x 11"',
    eddmEligible: true,
    printCost: { min: 0.08, max: 0.14 },
    description: 'Meets a size threshold; check actual postal eligibility.',
  },
  '9x12': {
    name: '9x12 Postcard',
    dimensions: '9" x 12"',
    eddmEligible: true,
    printCost: { min: 0.10, max: 0.18 },
    description: 'Premium EDDM size. Best for co-op with 10-16 advertisers.',
  },
  '8.5x11': {
    name: '8.5x11 Letter',
    dimensions: '8.5" x 11"',
    eddmEligible: true,
    printCost: { min: 0.12, max: 0.20 },
    description: 'Letter format. EDDM eligible in flat configuration.',
  },
};

const postageRates: Record<MailType, { name: string; rate: number | null; description: string }> = {
  'eddm-retail': {
    name: 'EDDM Retail',
    rate: RATE,
    description: 'Retail estimate; generally 200 to 5,000 pieces/day per ZIP.',
  },
  'eddm-bmeu': {
    name: 'EDDM BMEU (DDU)',
    rate: null,
    description: 'Current commercial quote required.',
  },
  'eddm-dscf': {
    name: 'EDDM BMEU (DSCF)',
    rate: null,
    description: 'Current commercial quote required.',
  },
  'eddm-nonprofit': {
    name: 'EDDM Nonprofit',
    rate: null,
    description: 'Commercial nonprofit quotes require eligibility. EDDM Retail is not eligible for nonprofit prices.',
  },
  'first-class-letter': {
    name: 'First Class Letter',
    rate: 0.78,
    description: 'Fastest delivery. Requires mailing list. (Forever stamp rate)',
  },
  'first-class-postcard': {
    name: 'First Class Postcard',
    rate: 0.61,
    description: 'Standard postcard rate. Requires mailing list.',
  },
  'marketing-mail': {
    name: 'Marketing Mail',
    rate: 0.355,
    description: 'Bulk rate with mailing list. Min 200 pieces.',
  },
};

const coopPricing = {
  rural: { min: 199, max: 299, income: 'Under $55K', label: 'Rural' },
  suburban: { min: 300, max: 500, income: '$55K - $100K', label: 'Suburban' },
  premium: { min: 500, max: 800, income: 'Over $100K', label: 'Premium/Affluent' },
};

export default function PricingPage() {
  const { user, loading, logout } = useAuth();
  
  // EDDM Calculator State
  const [eddmQuantityInput, setEddmQuantity] = useState('5000');
  const eddmQuantity = parseWholeInput(eddmQuantityInput);
  const [eddmCardSize, setEddmCardSize] = useState<CardSize>('9x12');
  const [eddmMailType, setEddmMailType] = useState<MailType>('eddm-retail');
  const [eddmPrintCostInput, setEddmPrintCost] = useState('0.12');
  const eddmPrintCost = parseNonnegativeInput(eddmPrintCostInput);
  const [eddmDesignCostInput, setEddmDesignCost] = useState('150');
  const eddmDesignCost = parseNonnegativeInput(eddmDesignCostInput);
  const [eddmShippingInput, setEddmShipping] = useState('0');
  const eddmShipping = parseNonnegativeInput(eddmShippingInput);
  const [eddmDiscountInput, setEddmDiscount] = useState('0');
  const eddmDiscount = parseNonnegativeInput(eddmDiscountInput);

  // Co-op Calculator State
  const [coopQuantityInput, setCoopQuantity] = useState('10000');
  const coopQuantity = parseWholeInput(coopQuantityInput);
  const [coopCardSize, setCoopCardSize] = useState<CardSize>('9x12');
  const [coopSpotsInput, setCoopSpots] = useState('10');
  const coopSpots = parseWholeInput(coopSpotsInput);
  const [coopPricePerSpotInput, setCoopPricePerSpot] = useState('450');
  const coopPricePerSpot = parseNonnegativeInput(coopPricePerSpotInput);
  const [coopPrintCostInput, setCoopPrintCost] = useState('0.12');
  const coopPrintCost = parseNonnegativeInput(coopPrintCostInput);
  const [coopDesignCostInput, setCoopDesignCost] = useState('250');
  const coopDesignCost = parseNonnegativeInput(coopDesignCostInput);
  const [coopShippingInput, setCoopShipping] = useState('75');
  const coopShipping = parseNonnegativeInput(coopShippingInput);
  const [coopDiscountInput, setCoopDiscount] = useState('0');
  const coopDiscount = parseNonnegativeInput(coopDiscountInput);
  const [coopSoldSpotsInput, setCoopSoldSpots] = useState('8');
  const coopSoldSpots = parseWholeInput(coopSoldSpotsInput, true);
  const [marketType, setMarketType] = useState<'rural' | 'suburban' | 'premium'>('suburban');

  // Solo Calculator State
  const [soloQuantityInput, setSoloQuantity] = useState('2500');
  const soloQuantity = parseWholeInput(soloQuantityInput);
  const [soloCardSize, setSoloCardSize] = useState<CardSize>('6x9');
  const [soloMailType, setSoloMailType] = useState<MailType>('marketing-mail');
  const [soloPrintCostInput, setSoloPrintCost] = useState('0.10');
  const soloPrintCost = parseNonnegativeInput(soloPrintCostInput);
  const [soloDesignCostInput, setSoloDesignCost] = useState('200');
  const soloDesignCost = parseNonnegativeInput(soloDesignCostInput);
  const [soloClientPriceInput, setSoloClientPrice] = useState('1500');
  const soloClientPrice = parseNonnegativeInput(soloClientPriceInput);

  // EDDM Calculations
  const eddmPostage = postageRates[eddmMailType].rate;
  const eddmTotalPrint = eddmQuantity * eddmPrintCost;
  const eddmReference = retailReferencePostage(eddmQuantity);
  
  const eddmTotalPostage = eddmReference ?? 0;
  const eddmSubtotal = eddmTotalPrint + eddmTotalPostage + eddmDesignCost + eddmShipping;
  const eddmDiscountAmount = eddmSubtotal * (eddmDiscount / 100);
  const eddmTotal = eddmSubtotal - eddmDiscountAmount;
  const eddmPerPiece = eddmTotal / eddmQuantity;
  const eddmValid = eddmPostage !== null && eddmReference !== null && [eddmPrintCost, eddmDesignCost, eddmShipping, eddmDiscount].every(n => Number.isFinite(n) && n >= 0) && eddmDiscount <= 100 && currencyCents(eddmSubtotal) !== null && currencyCents(eddmTotal) !== null && Number.isFinite(eddmPerPiece);

  // Co-op Calculations
  const coopSpotCents = currencyCents(coopPricePerSpotInput);
  const coopNetSpotCents = netSlotChargeCents(coopPricePerSpotInput, coopDiscountInput);
  const coopGrossRevenueCents = coopSoldSpots * (coopSpotCents ?? 0);
  const coopReference = retailReferencePostage(coopQuantity);
  
    const coopCostCents = sharedRetailCostCents(coopQuantity, coopPrintCostInput, coopDesignCostInput, coopShippingInput);
  const coopTotalCost = (coopCostCents ?? NaN) / 100;
  const coopNetRevenueCents = coopSoldSpots * (coopNetSpotCents ?? 0);
  const coopProfitCents = coopNetRevenueCents - (coopCostCents ?? NaN);
  const coopNetRevenue = coopNetRevenueCents / 100;
  const coopProfit = coopProfitCents / 100;
  const coopMargin = coopNetRevenue > 0 ? (coopProfit / coopNetRevenue) * 100 : 0;
  const coopFillRate = (coopSoldSpots / coopSpots) * 100;
  const coopBreakeven = breakEvenSlotsFromCents(coopCostCents, coopNetSpotCents, coopSpots);
  const coopValid = coopReference !== null && [coopPrintCost, coopDesignCost, coopShipping, coopDiscount, coopPricePerSpot].every(n => Number.isFinite(n) && n >= 0) && coopDiscount <= 100 && Number.isSafeInteger(coopSpots) && coopSpots > 0 && Number.isSafeInteger(coopSoldSpots) && coopSoldSpots >= 0 && coopSoldSpots <= coopSpots && coopSpotCents !== null && coopNetSpotCents !== null && coopCostCents !== null && Number.isSafeInteger(coopGrossRevenueCents) && Number.isSafeInteger(coopNetRevenueCents) && Number.isFinite(coopProfit) && Number.isFinite(coopMargin);

  // Solo Calculations
  const soloPostage = postageRates[soloMailType].rate;
  const soloTotalPrint = soloQuantity * soloPrintCost;
  
  const soloTotalPostage = soloQuantity * (soloPostage ?? 0);
  const soloTotalCost = soloTotalPrint + soloTotalPostage + soloDesignCost;
  const soloProfit = soloClientPrice - soloTotalCost;
  const soloMargin = soloClientPrice > 0 ? (soloProfit / soloClientPrice) * 100 : 0;
  const soloValid = soloPostage !== null && Number.isSafeInteger(soloQuantity) && soloQuantity > 0 && (!soloMailType.startsWith('eddm') || cardSizes[soloCardSize].eddmEligible) && [soloPrintCost, soloDesignCost, soloClientPrice].every(n => Number.isFinite(n) && n >= 0) && currencyCents(soloTotalCost) !== null && currencyCents(soloClientPrice) !== null && Number.isFinite(soloMargin);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div>;
  }

  if (!user) {
    // Public pricing view: a logged-out visitor sees the real current
    // prices here. The internal calculators below stay sign-in only.
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <p className="text-sm font-semibold tracking-wide text-blue-600">CALIFORNIAMAILER · PRICING</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Current pricing</h1>
          <p className="text-gray-600 mt-3">
            Questions first? Call{' '}
            <a className="text-blue-600 underline" href="tel:+18317896052">(831) 789-6052</a>{' '}
            or email{' '}
            <a className="text-blue-600 underline" href="mailto:hello@californiamailer.com">hello@californiamailer.com</a>.
          </p>

          <div className="bg-white rounded-lg shadow-sm border p-6 mt-8">
            <p className="text-xs font-semibold tracking-wide text-gray-500">SHARED · CURRENT CARD</p>
            <h2 className="text-xl font-bold text-gray-900 mt-1">North Salinas · about 2,443 homes</h2>
            <p className="text-3xl font-bold text-gray-900 mt-2">$199 <span className="text-base font-medium text-gray-500">per advertiser</span></p>
            <p className="text-gray-600 mt-2">
              One equal ad slot on the current 16-slot 6 × 11 co-op postcard.
              One advertiser per industry per card, subject to review. Basic ad
              design and offer help, one revision, and written proof approval
              are included.
            </p>
            <p className="mt-4">
              <a className="text-blue-600 underline" href="/plan">Plan your mailing</a>
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6 mt-6">
            <p className="text-xs font-semibold tracking-wide text-gray-500">SHARED · BIGGER MAILINGS · PLANNED</p>
            <h2 className="text-xl font-bold text-gray-900 mt-1">9 × 12 card · about 5,000 to 10,000 homes</h2>
            <p className="text-3xl font-bold text-gray-900 mt-2">$499–$799 <span className="text-base font-medium text-gray-500">per advertiser</span></p>
            <p className="text-gray-600 mt-2">
              Planned only. These are indicative planning prices for a later,
              bigger mailing, not prices you can buy today. Final routes,
              household counts, and total cost must be confirmed in writing
              before any purchase.
            </p>
          </div>

          <p className="text-sm text-gray-400 mt-8">
            Account holders: the pricing calculators appear here after you sign in.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1">
        <header className="bg-white shadow-sm">
          <div className="px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">CaliforniaMailer</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">{user.email}</span>
              <button onClick={logout} className="text-gray-500 hover:text-gray-700">Sign out</button>
            </div>
          </div>
        </header>
        <main className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Pricing Calculator</h2>
          <p className="text-gray-500 mb-6">Calculate costs and profits for EDDM, Co-op, and Solo campaigns</p>

          {/* Quick Reference Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {/* Card Sizes Reference */}
            <div className="bg-white rounded-lg shadow-sm border p-4">
              <h3 className="font-bold text-gray-900 mb-3">📐 Card Sizes</h3>
              <div className="space-y-2 text-sm">
                {Object.entries(cardSizes).map(([key, size]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className={size.eddmEligible ? 'text-green-700' : 'text-gray-600'}>
                      {size.eddmEligible ? '✓' : '✗'} {size.name}
                    </span>
                    <span className="text-gray-500">{size.dimensions}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">✓ = Meets size threshold; verify actual flat-mail eligibility.</p>
            </div>

            {/* Postage Rates Reference */}
            <div className="bg-white rounded-lg shadow-sm border p-4">
              <h3 className="font-bold text-gray-900 mb-3">📬 Postage Rates</h3>
              <div className="space-y-2 text-sm">
                {Object.entries(postageRates).map(([key, rate]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-gray-700">{rate.name}</span>
                    <span className="font-medium">{rate.rate === null ? 'Quote required' : '$' + rate.rate.toFixed(3)}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">Retail reference effective {EFFECTIVE}: <a href={PRICE_SOURCE} className="underline">USPS Notice 123</a>. Other numeric rates are unverified planning assumptions; obtain current quotes.</p>
            </div>

            {/* Co-op Pricing Reference */}
            <div className="bg-white rounded-lg shadow-sm border p-4">
              <h3 className="font-bold text-gray-900 mb-3">💰 Co-op Slot Pricing</h3>
              <div className="space-y-2 text-sm">
                {Object.entries(coopPricing).map(([key, pricing]) => (
                  <div key={key} className="flex justify-between items-center">
                    <div>
                      <span className="text-gray-700">{pricing.label}</span>
                      <span className="text-xs text-gray-400 ml-1">({pricing.income})</span>
                    </div>
                    <span className="font-medium">${pricing.min}-${pricing.max}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">Based on area median household income</p>
            </div>
          </div>

          {/* EDDM Calculator */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h3 className="text-lg font-bold text-blue-600 mb-4">📬 EDDM Calculator</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <input
                  type="number"
                  value={eddmQuantityInput}
                  onChange={(e) => setEddmQuantity(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  step="100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Card Size</label>
                <select
                  value={eddmCardSize}
                  onChange={(e) => {
                    const size = e.target.value as CardSize;
                    setEddmCardSize(size);
                    setEddmPrintCost(String((cardSizes[size].printCost.min + cardSizes[size].printCost.max) / 2));
                  }}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  {Object.entries(cardSizes).filter(([_, s]) => s.eddmEligible).map(([key, size]) => (
                    <option key={key} value={key}>{size.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mail Type</label>
                <select
                  value={eddmMailType}
                  onChange={(e) => setEddmMailType(e.target.value as MailType)}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="eddm-retail">EDDM Retail (${RATE.toFixed(3)})</option>
                  <option value="eddm-bmeu">EDDM BMEU (quote required)</option>
                  <option value="eddm-nonprofit">Commercial nonprofit (quote required)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Print Cost/Piece</label>
                <input
                  type="number"
                  value={eddmPrintCostInput}
                  onChange={(e) => setEddmPrintCost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Design Cost</label>
                <input
                  type="number"
                  value={eddmDesignCostInput}
                  onChange={(e) => setEddmDesignCost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Shipping</label>
                <input
                  type="number"
                  value={eddmShippingInput}
                  onChange={(e) => setEddmShipping(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Discount %</label>
                <input
                  type="number"
                  value={eddmDiscountInput}
                  onChange={(e) => setEddmDiscount(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">Retail postage reference only. Confirm route/day plan, postal eligibility and vendor costs. Over 5,000 pieces requires a compliant multi-day/multi-ZIP or commercial plan.</p>
            {!eddmValid && <p role="status" className="text-sm text-red-700">Valid quantity/costs or a current commercial quote required.</p>}
            {eddmValid && <div className="bg-blue-50 rounded-lg p-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div>
                  <div className="text-sm text-gray-500">Print</div>
                  <div className="text-lg font-bold">${eddmTotalPrint.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Postage</div>
                  <div className="text-lg font-bold">${eddmTotalPostage.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Design + Ship</div>
                  <div className="text-lg font-bold">${(eddmDesignCost + eddmShipping).toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Total Cost</div>
                  <div className="text-xl font-bold text-blue-600">${eddmTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Per Piece</div>
                  <div className="text-xl font-bold text-blue-600">${eddmPerPiece.toFixed(3)}</div>
                </div>
              </div>
            </div>
            }
          </div>

          {/* Co-op Calculator */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h3 className="text-lg font-bold text-purple-600 mb-4">🤝 Co-op Calculator</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <input
                  type="number"
                  value={coopQuantityInput}
                  onChange={(e) => setCoopQuantity(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  step="1000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Card Size</label>
                <select
                  value={coopCardSize}
                  onChange={(e) => {
                    const size = e.target.value as CardSize;
                    setCoopCardSize(size);
                    setCoopPrintCost(String((cardSizes[size].printCost.min + cardSizes[size].printCost.max) / 2));
                  }}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  {Object.entries(cardSizes).filter(([_, s]) => s.eddmEligible).map(([key, size]) => (
                    <option key={key} value={key}>{size.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Total Spots</label>
                <input
                  type="number"
                  value={coopSpotsInput}
                  onChange={(e) => setCoopSpots(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Market Type</label>
                <select
                  value={marketType}
                  onChange={(e) => {
                    const type = e.target.value as 'rural' | 'suburban' | 'premium';
                    setMarketType(type);
                    setCoopPricePerSpot(String((coopPricing[type].min + coopPricing[type].max) / 2));
                  }}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="rural">Rural ($199-$299)</option>
                  <option value="suburban">Suburban ($300-$500)</option>
                  <option value="premium">Premium ($500-$800)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price/Spot</label>
                <input
                  type="number"
                  value={coopPricePerSpotInput}
                  onChange={(e) => setCoopPricePerSpot(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Spots Sold</label>
                <input
                  type="number"
                  value={coopSoldSpotsInput}
                  onChange={(e) => setCoopSoldSpots(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  max={Number.isSafeInteger(coopSpots) && coopSpots > 0 ? coopSpots : undefined}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Print Cost/Piece</label>
                <input
                  type="number"
                  value={coopPrintCostInput}
                  onChange={(e) => setCoopPrintCost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Design Cost</label>
                <input
                  type="number"
                  value={coopDesignCostInput}
                  onChange={(e) => setCoopDesignCost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Shipping</label>
                <input
                  type="number"
                  value={coopShippingInput}
                  onChange={(e) => setCoopShipping(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Bundle Discount %</label>
                <input
                  type="number"
                  value={coopDiscountInput}
                  onChange={(e) => setCoopDiscount(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">Retail postage reference only, not a vendor quote or confirmed route/day plan. Include all actual costs before pricing.</p>
            {!coopValid && <p role="status" className="text-sm text-red-700">Check quantity, costs, discount and slot capacity.</p>}
            {coopValid && <>
            {/* Fill Rate Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Fill Rate: {coopSoldSpots}/{coopSpots} spots</span>
                <span className={coopFillRate >= 100 ? 'text-green-600' : coopFillRate >= 75 ? 'text-yellow-600' : 'text-red-600'}>
                  {coopFillRate.toFixed(0)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${coopFillRate >= 100 ? 'bg-green-500' : coopFillRate >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${Math.min(100, coopFillRate)}%` }}
                />
              </div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
                <div>
                  <div className="text-sm text-gray-500">Gross Revenue</div>
                  <div className="text-lg font-bold">{formatCurrencyCents(coopGrossRevenueCents)}</div>
                  <div className="text-sm text-gray-500 mt-1">Net after discount</div>
                  <div className="text-sm font-bold">{formatCurrencyCents(coopNetRevenueCents)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Total Cost</div>
                  <div className="text-lg font-bold">{formatCurrencyCents(coopCostCents ?? NaN)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Net Profit</div>
                  <div className={`text-xl font-bold ${coopProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrencyCents(coopProfitCents)}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Margin</div>
                  <div className={`text-xl font-bold ${coopMargin >= 25 ? 'text-green-600' : 'text-yellow-600'}`}>
                    {coopMargin.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Breakeven</div>
                  <div className="text-lg font-bold">{coopBreakeven === null ? 'Not feasible' : `${coopBreakeven} spots`}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Per Home</div>
                  <div className="text-lg font-bold">${(coopTotalCost / coopQuantity).toFixed(3)}</div>
                </div>
              </div>
            </div>
            </>}
          </div>

          {/* Solo Calculator */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <h3 className="text-lg font-bold text-orange-600 mb-4">🎯 Solo Mailer Calculator</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <input
                  type="number"
                  value={soloQuantityInput}
                  onChange={(e) => setSoloQuantity(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  step="500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Card Size</label>
                <select
                  value={soloCardSize}
                  onChange={(e) => {
                    const size = e.target.value as CardSize;
                    setSoloCardSize(size);
                    setSoloPrintCost(String((cardSizes[size].printCost.min + cardSizes[size].printCost.max) / 2));
                  }}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  {Object.entries(cardSizes).map(([key, size]) => (
                    <option key={key} value={key}>{size.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Mail Type</label>
                <select
                  value={soloMailType}
                  onChange={(e) => setSoloMailType(e.target.value as MailType)}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  {Object.entries(postageRates).map(([key, rate]) => (
                    <option key={key} value={key}>{rate.name} ({rate.rate === null ? 'quote required' : '$' + rate.rate})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Client Price</label>
                <input
                  type="number"
                  value={soloClientPriceInput}
                  onChange={(e) => setSoloClientPrice(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Print Cost/Piece</label>
                <input
                  type="number"
                  value={soloPrintCostInput}
                  onChange={(e) => setSoloPrintCost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Design Cost</label>
                <input
                  type="number"
                  value={soloDesignCostInput}
                  onChange={(e) => setSoloDesignCost(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">Planning only. Confirm mail class, actual piece, rates, vendor costs and routes before quoting.</p>
            {!soloValid && <p role="status" className="text-sm text-red-700">Valid inputs, eligible card and confirmed postage required.</p>}
            {soloValid && <div className="bg-orange-50 rounded-lg p-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div>
                  <div className="text-sm text-gray-500">Print Cost</div>
                  <div className="text-lg font-bold">${soloTotalPrint.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Postage</div>
                  <div className="text-lg font-bold">${soloTotalPostage.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Total Cost</div>
                  <div className="text-lg font-bold">${soloTotalCost.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Profit</div>
                  <div className={`text-xl font-bold ${soloProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${soloProfit.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Margin</div>
                  <div className={`text-xl font-bold ${soloMargin >= 25 ? 'text-green-600' : 'text-yellow-600'}`}>
                    {soloMargin.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
            }
          </div>

          {/* Reference Info */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-yellow-800 mb-2">📋 Quick Reference</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-yellow-700">
              <div>
                <strong>EDDM Requirements:</strong>
                <ul className="list-disc ml-4 mt-1">
                  <li>Length &gt;10.5&quot; OR height &gt;6.125&quot; OR thickness &gt;0.25&quot;; max 3.3 oz.</li>
                  <li>Complete general flats dimensions and eligibility: <a href={RULES_SOURCE} className="underline">USPS DMM 143</a>.</li>
                  <li>Generally 200 pieces minimum; USPS exceptions apply.</li>
                  <li>Max 5,000 pieces/day/ZIP (Retail)</li>
                </ul>
              </div>
              <div>
                <strong>Typical Print Costs:</strong>
                <ul className="list-disc ml-4 mt-1">
                  <li>6x11: $0.08-$0.14/pc (planning assumption only)</li>
                  <li>9x12: $0.10-$0.18/pc</li>
                  <li>Volume 10K+: Better rates</li>
                </ul>
              </div>
              <div>
                <strong>Target Margins:</strong>
                <ul className="list-disc ml-4 mt-1">
                  <li>Co-op: 25-40%</li>
                  <li>Solo: 30-50%</li>
                  <li>EDDM service: 20-30%</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
