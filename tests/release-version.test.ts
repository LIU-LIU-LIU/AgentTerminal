import { test } from 'node:test';
import assert from 'node:assert/strict';
// @ts-ignore release automation is a standalone Node script
import { nextVersion } from '../scripts/prepare-release.mjs';

test('automatic release versions add 0.1 per release, respect manual bumps and ignore prereleases', () => {
  assert.equal(nextVersion('0.1.1', []), '0.1.1');
  assert.equal(nextVersion('0.1.2', ['v0.1.1', 'v0.1.2']), '0.2.0');
  assert.equal(nextVersion('0.2.0', ['v0.1.2']), '0.2.0');
  assert.equal(nextVersion('0.2.0', ['v0.2.0']), '0.3.0');
  assert.equal(nextVersion('0.1.1', ['v0.1.1', 'v0.1.9', 'v0.1.10', 'v9.0.0-beta.1']), '0.2.0');
  assert.equal(nextVersion('0.1.0', ['v1.2.3', 'unrelated']), '1.3.0');
  assert.equal(nextVersion('0.9.0', ['v0.9.0']), '0.10.0');
  assert.throws(() => nextVersion('invalid', []));
});
