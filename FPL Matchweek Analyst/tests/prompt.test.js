import test from 'node:test';
import assert from 'node:assert/strict';
import { validateOutput, repairOutput } from '../worker/utils/prompt.js';

test('rejects an absent output and an incomplete object', () => {
  assert.equal(validateOutput(null).valid, false);
  assert.equal(validateOutput({}).valid, false);
});

test('repair provides a valid empty structured fallback', () => {
  const repaired = repairOutput(null);
  assert.equal(validateOutput(repaired).valid, true);
  assert.equal(repaired.schema_version, '1.0.0');
  assert.deepEqual(repaired.transfer_recommendations.holds, []);
});

test('checks an explicitly malformed transfer section', () => {
  const fixture = repairOutput(null);
  fixture.transfer_recommendations.transfers_in = 'invalid';
  assert.equal(validateOutput(fixture).valid, false);
});

test('retains a synthetic captain verdict during repair', () => {
  const result = repairOutput({ gameweek_review: { captain_verdict: 'Synthetic fixture' } });
  assert.equal(result.gameweek_review.captain_verdict, 'Synthetic fixture');
  assert.equal(validateOutput(result).valid, true);
});
