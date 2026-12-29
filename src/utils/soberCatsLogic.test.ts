import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canAdvanceCheckinStep,
  filterStockists,
  findComplianceViolations,
  getCheckinRewardCode,
  stepScenario,
  toggleDrinkSelection,
  validateWholesaleForm,
} from './soberCatsLogic';
import {
  CHECKIN_DRINK_OPTIONS,
  CHECKIN_MOOD_LABELS,
  CHECKIN_TIMING_OPTIONS,
  FAQ_ITEMS,
  INGREDIENTS,
  NIGHT_OUT_SCENARIOS,
  NUTRITION_ROWS,
  STOCKISTS,
  UI_COPY,
  WHAT_DO_FEATURES,
} from '../data/content';

test('filterStockists filters accurately by Hong Kong region', () => {
  assert.equal(filterStockists(STOCKISTS, 'all').length, STOCKISTS.length);
  const hkIsland = filterStockists(STOCKISTS, 'hk-island');
  assert.ok(hkIsland.length >= 2);
  assert.ok(hkIsland.every((s) => s.region === 'hk-island'));

  const kowloon = filterStockists(STOCKISTS, 'kowloon');
  assert.ok(kowloon.length >= 2);
  assert.ok(kowloon.every((s) => s.region === 'kowloon'));

  const nt = filterStockists(STOCKISTS, 'new-territories');
  assert.ok(nt.length >= 2);
  assert.ok(nt.every((s) => s.region === 'new-territories'));
});

test('stepScenario cycles cleanly forward and backward through 3 night-out cards', () => {
  assert.equal(stepScenario('pregame', 1), 'latenight');
  assert.equal(stepScenario('latenight', 1), 'daily');
  assert.equal(stepScenario('daily', 1), 'pregame');
  assert.equal(stepScenario('pregame', -1), 'daily');
});

test('toggleDrinkSelection adds and removes drinks idempotently', () => {
  const step1 = toggleDrinkSelection([], 'wine');
  assert.deepEqual(step1, ['wine']);
  const step2 = toggleDrinkSelection(step1, 'cocktails');
  assert.deepEqual(step2, ['wine', 'cocktails']);
  const step3 = toggleDrinkSelection(step2, 'wine');
  assert.deepEqual(step3, ['cocktails']);
});

test('canAdvanceCheckinStep enforces required input for each step', () => {
  assert.equal(
    canAdvanceCheckinStep({ step: 1, drinks: [], timing: null, rating: null, note: '' }),
    false
  );
  assert.equal(
    canAdvanceCheckinStep({ step: 1, drinks: ['wine'], timing: null, rating: null, note: '' }),
    true
  );
  assert.equal(
    canAdvanceCheckinStep({ step: 2, drinks: ['wine'], timing: null, rating: null, note: '' }),
    false
  );
  assert.equal(
    canAdvanceCheckinStep({ step: 2, drinks: ['wine'], timing: 'before', rating: null, note: '' }),
    true
  );
  assert.equal(
    canAdvanceCheckinStep({ step: 3, drinks: ['wine'], timing: 'before', rating: null, note: '' }),
    false
  );
  assert.equal(
    canAdvanceCheckinStep({ step: 3, drinks: ['wine'], timing: 'before', rating: 5, note: '' }),
    true
  );
  assert.equal(getCheckinRewardCode(), 'MEOW10');
});

test('validateWholesaleForm catches empty or malformed fields and passes valid data', () => {
  const emptyErrors = validateWholesaleForm(
    {
      businessName: '  ',
      businessType: 'wine-shop',
      contactName: '',
      contactInfo: '',
      launchNote: '',
    },
    'en'
  );
  assert.ok(emptyErrors.businessName);
  assert.ok(emptyErrors.contactName);
  assert.ok(emptyErrors.contactInfo);

  const badContact = validateWholesaleForm(
    {
      businessName: 'Harbour Wine Co.',
      businessType: 'wine-shop',
      contactName: 'Alex',
      contactInfo: 'abc',
      launchNote: '',
    },
    'zh'
  );
  assert.equal(badContact.businessName, undefined);
  assert.equal(badContact.contactName, undefined);
  assert.ok(badContact.contactInfo);

  const validWithEmail = validateWholesaleForm(
    {
      businessName: 'Harbour Wine Co.',
      businessType: 'bar',
      contactName: 'Alex',
      contactInfo: 'alex@harbourwine.hk',
      launchNote: 'Next month',
    },
    'en'
  );
  assert.deepEqual(validWithEmail, {});
});

test('all V2 bilingual copy obeys zero medical claims and zero wholesale price disclosure rules', () => {
  const serializedCopy = JSON.stringify({
    UI_COPY,
    WHAT_DO_FEATURES,
    NIGHT_OUT_SCENARIOS,
    INGREDIENTS,
    STOCKISTS,
    CHECKIN_DRINK_OPTIONS,
    CHECKIN_TIMING_OPTIONS,
    CHECKIN_MOOD_LABELS,
    NUTRITION_ROWS,
    FAQ_ITEMS,
  });

  const violations = findComplianceViolations(serializedCopy);
  assert.deepEqual(violations, []);
});
