import test from 'node:test';
import assert from 'node:assert/strict';
import { safeGet, safeSet, readIdList } from '../core/storage.js';

function installStorage(initial = {}) {
  const data = { ...initial };
  globalThis.localStorage = {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); }
  };
  return data;
}

test('readIdList returns [] for missing, corrupt, or non-array values', () => {
  installStorage({ bad: '{not json', obj: '{"a":1}', ok: '[1,3]' });
  assert.deepEqual(readIdList('missing'), []);
  assert.deepEqual(readIdList('bad'), []);
  assert.deepEqual(readIdList('obj'), []);
  assert.deepEqual(readIdList('ok'), [1, 3]);
});

test('safeGet/safeSet round-trip and never throw when storage is blocked', () => {
  const data = installStorage();
  safeSet('k', 'v');
  assert.equal(data.k, 'v');
  assert.equal(safeGet('k'), 'v');

  globalThis.localStorage = {
    getItem: () => { throw new Error('SecurityError'); },
    setItem: () => { throw new Error('QuotaExceededError'); }
  };
  assert.equal(safeGet('k'), null);
  assert.doesNotThrow(() => safeSet('k', 'v'));
  assert.deepEqual(readIdList('k'), []);

  delete globalThis.localStorage;
  assert.equal(safeGet('k'), null);
});
