import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildShell, shellMarkup } from '../core/shell.js';
import { MODULES } from '../modules.js';

const root = new URL('../', import.meta.url);

/** Every id core/viewer.js looks up with getElementById. */
function viewerIds() {
  const code = readFileSync(new URL('core/viewer.js', root), 'utf8');
  return [...new Set([...code.matchAll(/getElementById\('([^']+)'\)/g)].map((m) => m[1]))];
}

const sample = { id: 'demo', title: 'Lines & Planes Lab', subtitle: 'A <b> test', questions: [{}, {}, {}] };

test('shell markup provides every id the viewer looks up, exactly once', () => {
  const ids = viewerIds();
  assert.ok(ids.length >= 30, `expected the viewer's DOM lookups, found ${ids.length}`);
  const html = shellMarkup(sample);
  for (const id of ids) {
    const count = html.split(`id="${id}"`).length - 1;
    assert.equal(count, 1, `#${id} appears ${count} times in the shell`);
  }
});

test('shell takes title, subtitle and question count from module data, escaped', () => {
  const html = shellMarkup(sample);
  assert.match(html, /id="brand-title" class="brand-title">Lines &amp; Planes Lab</);
  assert.match(html, /id="brand-sub" class="brand-sub">A &lt;b&gt; test</);
  assert.match(html, /id="progress-text">0 \/ 3</);
});

test('shell has no inline style attributes', () => {
  assert.doesNotMatch(shellMarkup(sample), /\sstyle="/);
});

test('buildShell fills #app in a minimal DOM stub and marks it as the app shell', () => {
  const classes = new Set();
  const app = { innerHTML: '', classList: { add: (c) => classes.add(c) } };
  const doc = { getElementById: (id) => (id === 'app' ? app : null) };
  assert.equal(buildShell(sample, doc), app);
  assert.ok(classes.has('app-shell'));
  assert.match(app.innerHTML, /id="scene3d"/);
});

test('buildShell leaves pages without #app untouched', () => {
  assert.equal(buildShell(sample, { getElementById: () => null }), null);
});

test('every module page is a thin #app placeholder that keeps the early-theme script', () => {
  for (const { id } of MODULES) {
    const html = readFileSync(new URL(`maths/${id}/index.html`, root), 'utf8');
    assert.match(html, /<div id="app"/, `${id}: missing #app placeholder`);
    assert.match(html, /<noscript>/, `${id}: missing <noscript>`);
    assert.match(html, /localStorage\.getItem\('qcepta-theme'\)/, `${id}: missing early-theme script`);
    assert.doesNotMatch(html, /id="nav-list"/, `${id}: still ships its own shell markup`);
  }
});
