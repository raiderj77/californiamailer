import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const code = ts.transpileModule(read('../src/lib/eddmRetailReference.ts'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { RATE, EFFECTIVE, retailReferencePostage, breakEvenSlots } =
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
  assert.match(pricing, /breakEvenSlots\(coopTotalCost, coopPricePerSpot, coopDiscount, coopSpots\)/);
  assert.match(pricing, /eddmValid &&/);
  assert.match(pricing, /coopValid &&/);
  assert.match(pricing, /soloValid &&/);
  assert.match(lookup, /Verified route lookup is currently unavailable/);
  assert.match(read('../src/app/api/eddm-lookup/route.ts'), /ROUTE_DATA_UNAVAILABLE/);
});
