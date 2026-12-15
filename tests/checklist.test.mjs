import test from 'node:test';
import assert from 'node:assert/strict';
import { buildChecklist, isValidIsoDate, validateProfile } from '../src/domain/checklist.ts';

function profile(citizenship, stayLength, studyKind = 'DEGREE') {
  return { citizenship, stayLength, studyKind, arrivalDate: '2026-11-15' };
}

test('EU student sees tax code, but no non-EU right-to-stay steps', () => {
  assert.deepEqual(buildChecklist(profile('EU', 'LONG')).map(x => x.id), ['tax-code']);
});
test('non-EU long stay includes residence permit after tax code', () => {
  assert.deepEqual(buildChecklist(profile('NON_EU', 'LONG')).map(x => x.id), ['tax-code', 'residence-permit']);
});
test('non-EU short stay includes declaration of presence', () => {
  assert.deepEqual(buildChecklist(profile('NON_EU', 'SHORT')).map(x => x.id), ['tax-code', 'presence-declaration']);
});
test('exchange and degree profiles use the same initial draft eligibility logic', () => {
  for (const kind of ['DEGREE', 'EXCHANGE']) {
    assert.equal(buildChecklist(profile('NON_EU', 'LONG', kind)).length, 2);
  }
});
test('strict date validation rejects invalid calendar dates', () => {
  assert.equal(isValidIsoDate('2026-02-30'), false);
  assert.equal(isValidIsoDate('2026-11-15'), true);
});
test('missing information is rejected before checklist creation', () => {
  assert.ok(validateProfile({ citizenship: 'EU' }).length > 0);
  assert.throws(() => buildChecklist({ citizenship: 'EU', studyKind: 'DEGREE', stayLength: 'SHORT', arrivalDate: 'bad' }));
});
