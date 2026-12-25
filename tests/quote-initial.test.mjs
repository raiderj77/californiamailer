import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../src/app/(public)/quote/quote-initial.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { resolveQuoteInitial } = await import('data:text/javascript;base64,' + Buffer.from(compiled).toString('base64'));

test('quote queries select only known services and their expected quantities', () => {
  for (const service of ['eddm', 'design', 'solo']) {
    assert.deepEqual(resolveQuoteInitial({ service }), { serviceType: service, quantity: '2500', city: '', category: '' });
  }
  for (const service of [undefined, '', 'coop', 'unknown', 'EDDM', ['unknown', 'eddm']]) {
    assert.deepEqual(resolveQuoteInitial({ service }), { serviceType: 'coop', quantity: '1', city: '', category: '' });
  }
});

test('quote queries use the first repeated value and cap the target area', () => {
  const area = 'Monterey '.repeat(11);
  assert.deepEqual(resolveQuoteInitial({ service: ['design', 'eddm'], area: [area, 'Salinas'] }), {
    serviceType: 'design', quantity: '2500', city: area.slice(0, 80), category: '',
  });
  assert.deepEqual(resolveQuoteInitial({ service: 'solo', area: 'Seaside, 93955' }), {
    serviceType: 'solo', quantity: '2500', city: 'Seaside, 93955', category: '',
  });
});

test('quote queries carry a cleaned category from the spot map', () => {
  assert.deepEqual(resolveQuoteInitial({ service: 'coop', category: '  House   cleaning ' }), {
    serviceType: 'coop', quantity: '1', city: '', category: 'House cleaning',
  });
  assert.deepEqual(resolveQuoteInitial({ category: ['Plumbing', 'Roofing'] }), {
    serviceType: 'coop', quantity: '1', city: '', category: 'Plumbing',
  });
  const long = 'Category '.repeat(10);
  assert.equal(resolveQuoteInitial({ category: long }).category, long.trim().replace(/\s+/g, ' ').slice(0, 60));
  assert.equal(resolveQuoteInitial({ category: '' }).category, '');
});
