import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="IE"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msStampVal"/);
  assert.match(html, /id="msHtbVal"/);
  assert.match(html, /id="msCashVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: VAT-exclusive default on Cases 1-5, €500k HTB cliff, and 70% LTV floor', () => {
  const c1 = calc.computeIeStampHtb({ ...BASE_DEFAULTS, propertyPriceEur: '400000.00', incomeTaxDirt4YrEur: '35000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(c1.ok, true);
  assert.equal(c1.stampDutyEur, 400000, 'Case 1: €400k VAT-excl. must yield €4,000.00 Stamp Duty (not €3,524.23)');
  assert.equal(c1.htbGrantEur, 3000000, 'Case 1: HTB must be €30,000.00');

  const c2 = calc.computeIeStampHtb({ ...BASE_DEFAULTS, propertyPriceEur: '250000.00', incomeTaxDirt4YrEur: '30000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(c2.ok, true);
  assert.equal(c2.stampDutyEur, 250000, 'Case 2: €250k VAT-excl. must yield €2,500.00 Stamp Duty');
  assert.equal(c2.htbGrantEur, 2500000, 'Case 2: HTB must be €25,000.00 (10%)');

  const c3 = calc.computeIeStampHtb({ ...BASE_DEFAULTS, propertyPriceEur: '550000.00', incomeTaxDirt4YrEur: '40000.00' }, { evaluationDate: '2026-06-01' });
  assert.equal(c3.ok, true);
  assert.equal(c3.stampDutyEur, 550000, 'Case 3: €550k VAT-excl. must yield €5,500.00 Stamp Duty');
  assert.equal(c3.htbGrantEur, 0, 'Case 3: > €500k must yield €0 HTB');

  const lowLtv = calc.computeIeStampHtb({ ...BASE_DEFAULTS, buyerProfile: 'ftb_low_ltv' }, { evaluationDate: '2026-06-01' });
  assert.equal(lowLtv.ok, true);
  assert.equal(lowLtv.htbEligible, false);
  assert.equal(lowLtv.htbGrantEur, 0, 'Below 70% LTV floor must yield €0 HTB');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeIeStampHtb AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeIeStampHtb(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal EUR, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, propertyPriceEur: '0.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceEur: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceEur: '50000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceEur: '400,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, propertyPriceEur: '400000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, incomeTaxDirt4YrEur: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, incomeTaxDirt4YrEur: '5000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, incomeTaxDirt4YrEur: '35,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, buyerProfile: 'investor' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, priceVatBasis: 'vat_23' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, htbCapMode: 'cap_40k' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, stampDutyRegime: 'commercial' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeIeStampHtb(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('ie-stamp-htb', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/ie-stamp-htb/');
  assert.equal(shell.getCleanShareUrl('ie-stamp-htb', { protocol: 'https:', origin: 'https://example.test', pathname: '/ie-stamp-htb/' }), 'https://example.test/ie-stamp-htb/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, buyerProfile: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeIeStampHtb(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
