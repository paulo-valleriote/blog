import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assertParity } from './parity.ts';

const post = (id: string, draft = false) => ({ id, data: { date: new Date('2026-01-01'), type: 'note', draft } });

test('accepts a post present in both languages', () => {
  assert.doesNotThrow(() => assertParity([post('en/a'), post('pt-br/a')]));
});
test('rejects a post missing a language and names the file', () => {
  assert.throws(() => assertParity([post('en/a')]), /src\/content\/posts\/pt-br\/a\.md/);
});
test('rejects versions that disagree on draft', () => {
  assert.throws(() => assertParity([post('en/a'), post('pt-br/a', true)]), /different/);
});
