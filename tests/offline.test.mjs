import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { MODULES } from '../modules.js';

const root = new URL('../', import.meta.url);

function loadServiceWorkerLists() {
  const code = readFileSync(new URL('sw.js', root), 'utf8');
  const ctx = { self: { addEventListener() {}, location: { origin: 'http://x' } } };
  vm.createContext(ctx);
  vm.runInContext(`${code}\n;globalThis.__lists = { PRECACHE, MODULE_DIRS };`, ctx);
  return ctx.__lists;
}

test('every precached path exists on disk', () => {
  const { PRECACHE } = loadServiceWorkerLists();
  for (const entry of PRECACHE) {
    const rel = entry.replace(/^\.\//, '');
    const file = rel === '' || rel.endsWith('/') ? `${rel}index.html` : rel;
    assert.ok(existsSync(new URL(file, root)), `sw.js precaches missing file: ${entry}`);
  }
});

test('every module and every core script is precached', () => {
  const { PRECACHE, MODULE_DIRS } = loadServiceWorkerLists();
  assert.deepEqual([...MODULE_DIRS].sort(), MODULES.map((m) => m.id).sort());
  const coreFiles = readdirSync(new URL('core/', root)).filter((f) => /\.(js|css)$/.test(f));
  for (const f of coreFiles) {
    assert.ok(PRECACHE.includes(`./core/${f}`), `core/${f} is not in sw.js PRECACHE`);
  }
});
