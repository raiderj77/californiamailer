import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const code = ts.transpileModule(read('../src/lib/eddmRetailReference.ts'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { RATE, EFFECTIVE, retailReferencePostage, breakEvenSlots, parseNonnegativeInput, parseWholeInput, netSlotChargeCents, currencyCents, sharedRetailCostCents, breakEvenSlotsFromCents, formatCurrencyCents } =
  await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));

test('dated Retail postage reference, not route eligibility', () => {
  assert.equal(RATE, .26);
  assert.equal(EFFECTIVE, '2026-10-04');
  assert.equal(retailReferencePostage(2443), 635.18);
  assert.equal(retailReferencePostage(5000), 1300);
  assert.equal(retailReferencePostage(10000), 2600);
  for (const n of [0, -1, 2.5, NaN, Infinity, Number.MAX_SAFE_INTEGER]) assert.equal(retailReferencePostage(n), null);
});

test('break-even respects discount and capacity', () => {
  assert.equal(breakEvenSlots(1500, 199, 0, 16), 8);
  assert.equal(breakEvenSlots(1500, 199, 10, 16), 9);
  assert.equal(breakEvenSlots(1500, 199, 10, 8), null);
  assert.equal(breakEvenSlots(1500, 199, 100, 16), null);
  assert.equal(breakEvenSlots(1500, 0, 10, 16), null);
  assert.equal(breakEvenSlots(1500, 199, -1, 16), null);
  assert.equal(netSlotChargeCents(199, 10), 17910);
  assert.equal(breakEvenSlots(1253.70, 199, 10, 7), 7);
  assert.equal(breakEvenSlots(1253.71, 199, 10, 7), null);
  assert.equal(breakEvenSlots(1701.45, 199, 5, 9), 9);
  assert.equal(breakEvenSlots(1701.46, 199, 5, 9), null);
  assert.equal(netSlotChargeCents(30.01, 10), 2701);
});

test('both dashboards use one reference and route API stays fail-closed', () => {
  const pricing = read('../src/app/(dashboard)/pricing/page.tsx');
  const lookup = read('../src/app/(dashboard)/eddm/page.tsx');
  for (const source of [pricing, lookup]) {
    assert.match(source, /retailReferencePostage/);
    assert.doesNotMatch(source, /0\.(223|247)/);
    assert.match(source, /10\.5&quot; OR height &gt;6\.125&quot; OR thickness &gt;0\.25&quot;/);
  }
  assert.match(pricing, /name: '6x11 Postcard'/);
  assert.match(pricing, /breakEvenSlotsFromCents\(coopCostCents, coopNetSpotCents, coopSpots\)/);
  assert.match(pricing, /eddmValid &&/);
  assert.match(pricing, /coopValid &&/);
  assert.match(pricing, /soloValid &&/);
  assert.match(lookup, /Verified route lookup is currently unavailable/);
  assert.match(read('../src/app/api/eddm-lookup/route.ts'), /ROUTE_DATA_UNAVAILABLE/);
});

test('raw input parsing rejects blank, fractional counts and nonfinite or malformed estimates', () => {
  for (const raw of ['', ' ', '2.5', '-1', '0', 'NaN', 'Infinity', '1e2', '12x', '9007199254740992']) {
    assert.ok(Number.isNaN(parseWholeInput(raw)), raw);
  }
  assert.equal(parseWholeInput('2443'), 2443);
  assert.equal(parseWholeInput('0', true), 0);
  assert.ok(Number.isNaN(parseWholeInput('', true)));
  for (const raw of ['', ' ', '-1', 'NaN', 'Infinity', '1e2', '12x', '.', '1..2', '9'.repeat(400)]) {
    assert.ok(Number.isNaN(parseNonnegativeInput(raw)), raw);
  }
  for (const [raw, n] of [['0', 0], ['0.00', 0], ['.12', .12], ['0.12', .12], ['2.5', 2.5]]) {
    assert.equal(parseNonnegativeInput(raw), n);
  }
  const pricing = read('../src/app/(dashboard)/pricing/page.tsx');
  assert.doesNotMatch(pricing, /parse(?:Int|Float)\(e\.target\.value\)/);
  assert.match(pricing, /parseWholeInput\(eddmQuantityInput\)/);
  assert.match(pricing, /parseNonnegativeInput\(eddmPrintCostInput\)/);
  assert.match(pricing, /parseWholeInput\(coopSoldSpotsInput, true\)/);
});

test('exact half-up decimal cents including fractional print costs and safe boundaries', () => {
  for (const [value, cents] of [[1.005, 101], ['1.005', 101], ['1.0049', 100], ['204.85', 20485], ['0', 0], ['.005', 1], ['90071992547409.91', Number.MAX_SAFE_INTEGER]]) {
    assert.equal(currencyCents(value), cents);
  }
  for (const invalid of ['', '-1', '1e2', Infinity, NaN, '90071992547409.92']) assert.equal(currencyCents(invalid), null);
  assert.equal(netSlotChargeCents(204.85, 30), 14340);
  assert.equal(netSlotChargeCents('204.85', '30'), 14340);
  assert.equal(netSlotChargeCents('204.85', '0'), 20485);
  assert.equal(netSlotChargeCents('204.85', '100'), 0);
  assert.equal(netSlotChargeCents('204.85', '100.01'), null);
  assert.equal(netSlotChargeCents('2.01', '50'), 101);
  assert.equal(netSlotChargeCents('4.99', '12.5'), 437);
  assert.equal(breakEvenSlots('1434', '204.85', '30', 10), 10);
  assert.equal(breakEvenSlots('1434.01', '204.85', '30', 10), null);
  assert.equal(breakEvenSlots('0', '204.85', '100', 10), null);
  assert.equal(breakEvenSlots('0', '204.85', '0', 10), 0);
  assert.equal(sharedRetailCostCents(1, '0.745', '0', '0'), 101);
  assert.equal(sharedRetailCostCents(2, '0.0025', '0', '0'), 53);
  assert.equal(sharedRetailCostCents(2443, '0', '0', '0'), 63518);
  assert.equal(sharedRetailCostCents(1, '', '0', '0'), null);
  assert.equal(sharedRetailCostCents(1, '0', '90071992547409.91', '0'), null);
  assert.equal(breakEvenSlotsFromCents(143400, 14340, 10), 10);
  assert.equal(breakEvenSlotsFromCents(143401, 14340, 10), null);
  assert.equal(formatCurrencyCents(143400), '$1,434.00');
  assert.equal(formatCurrencyCents(-1), '-$0.01');
  assert.equal(formatCurrencyCents(Number.MAX_SAFE_INTEGER), '$90,071,992,547,409.91');
});
