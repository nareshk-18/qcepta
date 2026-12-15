import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULES } from '../modules.js';
import { getModuleFormulas } from '../core/formulas.js';

test('every module in MODULES has curated formula groups', () => {
  for (const m of MODULES) {
    const groups = getModuleFormulas(m.id);
    assert.ok(Array.isArray(groups) && groups.length > 0, `Missing formulas for ${m.id}`);
    for (const g of groups) {
      assert.equal(typeof g.title, 'string');
      assert.ok(Array.isArray(g.items) && g.items.length > 0);
    }
  }
});
