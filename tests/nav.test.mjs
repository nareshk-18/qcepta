import test from 'node:test';
import assert from 'node:assert/strict';
import { navGroups, groupIndexOf, matchesFilter, FILTER_THRESHOLD } from '../core/nav.js';
import { shellMarkup } from '../core/shell.js';

const qs = [
  { id: 1, ref: 'Q1', shortTitle: 'Alpha', tag: 'Proof', section: 'A' },
  { id: 2, ref: 'Q2', shortTitle: 'Beta', tag: 'Numeric', section: 'A' },
  { id: 3, ref: 'Q10 (i)', shortTitle: 'Gamma', tag: 'Cramer', section: 'B' },
  { id: 4, ref: 'Q10 (ii)', shortTitle: 'Delta', tag: 'Inverse', section: 'B' },
  { id: 5, ref: 'Q11', shortTitle: 'Epsilon', tag: 'Rank', section: 'C' }
];

test('navGroups splits consecutive runs of the same section', () => {
  const g = navGroups(qs);
  assert.deepEqual(g.map((x) => x.title), ['A', 'B', 'C']);
  assert.deepEqual(g.map((x) => x.items.map((it) => it.idx)), [[0, 1], [2, 3], [4]]);
  assert.deepEqual(g.map((x) => x.key), [0, 1, 2]);
});

test('navGroups gives one untitled group when there are no sections', () => {
  const g = navGroups([{ id: 1 }, { id: 2 }]);
  assert.equal(g.length, 1);
  assert.equal(g[0].title, null);
  assert.equal(g[0].items.length, 2);
  assert.deepEqual(navGroups([]), []);
});

test('groupIndexOf finds the group holding a question index', () => {
  const g = navGroups(qs);
  assert.equal(groupIndexOf(g, 0), 0);
  assert.equal(groupIndexOf(g, 3), 1);
  assert.equal(groupIndexOf(g, 4), 2);
  assert.equal(groupIndexOf(g, 9), -1);
});

test('matchesFilter: case-insensitive, every word must match, covers ref/title/tag/section', () => {
  assert.ok(matchesFilter(qs[0], ''));
  assert.ok(matchesFilter(qs[0], '   '));
  assert.ok(matchesFilter(qs[2], 'gamma'));
  assert.ok(matchesFilter(qs[2], 'q10 cramer'));
  assert.ok(matchesFilter(qs[3], '(ii)'));
  assert.ok(matchesFilter(qs[4], 'c rank'));
  assert.ok(!matchesFilter(qs[2], 'gamma rank'));
  assert.ok(!matchesFilter(qs[0], 'zeta'));
  assert.ok(matchesFilter({ id: 7 }, '7'), 'works without optional fields');
});

test('shell shows the filter box only for long modules', () => {
  const make = (n) => shellMarkup({ title: 't', questions: Array.from({ length: n }, () => ({})) });
  assert.match(make(FILTER_THRESHOLD), /id="nav-filter"[^>]*hidden/);
  assert.doesNotMatch(make(FILTER_THRESHOLD + 1), /id="nav-filter"[^>]*hidden/);
});
