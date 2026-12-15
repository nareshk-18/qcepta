import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULE_DATA, INPUTS } from '../maths/product-of-vectors/data.js';
import { checkQuizAnswer } from '../core/quiz.js';

/**
 * Independent checks of the Product of Vectors module: every numeric answer, every MCQ
 * (including that the distractors are wrong), the scene geometry, and the general identities
 * at random vectors.
 */

const q = (id) => MODULE_DATA.questions.find((x) => x.id === id);
const sub = (a, b) => a.map((x, i) => x - b[i]);
const add = (a, b) => a.map((x, i) => x + b[i]);
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const scale = (k, a) => a.map((x) => k * x);
const len = (a) => Math.hypot(...a);
const box = (a, b, c) => dot(a, cross(b, c));
const close = (x, y, eps = 1e-9) => Math.abs(x - y) <= eps * Math.max(1, Math.abs(x), Math.abs(y));
const closeVec = (u, v) => u.every((x, i) => close(x, v[i]));

/** Shortest distance between r = a + t b and r = c + s d. */
const skewDistance = (a, b, c, d) => Math.abs(dot(sub(c, a), cross(b, d))) / len(cross(b, d));

test('PDF inputs are transcribed correctly', () => {
  assert.deepEqual(INPUTS.Q1A, { a: [6, 2, 2], b: [1, -2, 2], c: [-4, 0, -1], d: [3, -2, -2] });
  assert.deepEqual([INPUTS.PA, INPUTS.PB, INPUTS.PC, INPUTS.PD], [[1, -2, -1], [4, 0, -3], [1, 2, -1], [2, -4, -5]]);
  assert.deepEqual(INPUTS.V6, { a: [1, -2, 3], b: [2, 1, 1], c: [1, 1, 2] });
  assert.deepEqual(INPUTS.V7, { a: [1, -2, 1], b: [2, 1, 1], c: [1, 2, -1] });
  assert.deepEqual(INPUTS.V8, { a: [2, 1, -3], b: [1, -2, 1], c: [-1, 1, -4], d: [1, 1, 1] });
});

test('Q1 (i) and (ii): shortest distances and common-perpendicular feet', () => {
  const { a, b, c, d } = INPUTS.Q1A;
  assert.ok(close(skewDistance(a, b, c, d), 9));
  assert.ok(checkQuizAnswer(q(1).quiz, '9'));

  const { PA, PB, PC, PD } = INPUTS;
  const sd = skewDistance(PA, sub(PB, PA), PC, sub(PD, PC));
  assert.ok(close(sd, 4 / 3));
  assert.ok(checkQuizAnswer(q(2).quiz, '4/3'));

  // The rose segments drawn in the scenes are perpendicular to both lines and have the right length
  const seg = (id) => q(id).scene.extraLines.find((l) => l.toggleId === 'perp');
  const s1 = seg(1);
  const v1 = sub(s1.to, s1.from);
  assert.ok(close(dot(v1, b), 0) && close(dot(v1, d), 0) && close(len(v1), 9));
  const s2 = seg(2);
  const v2 = sub(s2.to, s2.from);
  assert.ok(close(dot(v2, sub(PB, PA)), 0, 1e-6) && close(dot(v2, sub(PD, PC)), 0, 1e-6) && close(len(v2), 4 / 3, 1e-6));
});

/** Parse "3x − 9y + 4z + 25 = 0" into [a, b, c, d] for ax + by + cz + d = 0. */
function parsePlane(str) {
  const s = str.replace(/−/g, '-').replace(/\s+/g, '').replace(/=0$/, '');
  const coef = { x: 0, y: 0, z: 0, k: 0 };
  for (const m of s.matchAll(/([+-]?\d*)([xyz]?)/g)) {
    if (!m[0]) continue;
    const v = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
    coef[m[2] || 'k'] += m[2] ? v : Number(m[1]);
  }
  return [coef.x, coef.y, coef.z, coef.k];
}

test('Q3: the plane passes through A, B, C and every distractor misses at least one', () => {
  const pts = [[2, 3, -1], [4, 5, 2], [3, 6, 5]];
  const on = ([a, b, c, d]) => pts.every(([x, y, z]) => close(a * x + b * y + c * z + d, 0));
  const { options, correct } = q(5).quiz;
  options.forEach((opt, i) => assert.equal(on(parsePlane(opt)), i === correct, opt));
  assert.ok(closeVec(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), [3, -9, 4]));
  // Scene normal arrow is along (3, −9, 4) and starts on the plane
  const arrow = q(5).scene.vectors[0];
  const dir = sub(arrow.to, arrow.from);
  assert.ok(close(len(cross(dir, [3, -9, 4])), 0, 1e-9));
  assert.ok(close(dot([3, -9, 4], arrow.from) + 25, 0, 1e-9));
});

test('Q4: the drawn altitudes are perpendicular to the opposite sides and meet at O', () => {
  const [A, B, C] = q(6).scene.triangle.vertices;
  const O = q(6).scene.points[0].point;
  const alts = q(6).scene.extraLines;
  const opposite = [[B, C], [C, A], [A, B]];
  alts.forEach((l, i) => {
    const dir = sub(l.to, l.from);
    const side = sub(opposite[i][1], opposite[i][0]);
    assert.ok(close(dot(dir, side), 0, 1e-9), `altitude ${i} ⟂ side`);
    assert.ok(close(len(cross(sub(O, l.from), dir)), 0, 1e-9), `altitude ${i} passes through O`);
  });
});

test('Q5: required plane contains (1,1,1) and the line of intersection; distractors fail', () => {
  // Points on both given planes: x + y + z = 6 and 2x + 3y + 4z = −5
  const L0 = [23, -17, 0];
  const dir = cross([1, 1, 1], [2, 3, 4]);
  const L1 = add(L0, dir);
  for (const P of [L0, L1]) {
    assert.ok(close(dot(P, [1, 1, 1]), 6) && close(dot(P, [2, 3, 4]), -5));
  }
  const parse = (s) => {
    const m = s.replace(/−/g, '-').match(/\((\-?\d*)i \+ (\-?\d*)j \+ (\-?\d*)k\) = (-?\d+)/);
    const n = m.slice(1, 4).map((x) => (x === '' ? 1 : Number(x)));
    return { n, d: Number(m[4]) };
  };
  const ok = ({ n, d }) => [[1, 1, 1], L0, L1].every((P) => close(dot(n, P), d));
  const { options, correct } = q(7).quiz;
  options.forEach((opt, i) => assert.equal(ok(parse(opt)), i === correct, opt));
  // Scene: the drawn line lies on both given planes and the answer plane's origin is on it
  const line = q(7).scene.extraLines[0];
  for (const P of [line.from, line.to]) {
    assert.ok(close(dot(P, [1, 1, 1]), 6) && close(dot(P, [2, 3, 4]), -5));
  }
  assert.ok(close(dot(q(7).scene.planes[2].origin, [20, 23, 26]), 69));
});

test('Q6–Q8: numeric answers', () => {
  const { V6, V7, V8 } = INPUTS;
  assert.ok(close(len(cross(cross(V6.a, V6.b), V6.c)), 5 * Math.sqrt(14)));
  assert.ok(close(len(cross(V6.a, cross(V6.b, V6.c))), 3 * Math.sqrt(6)));
  assert.ok(checkQuizAnswer(q(8).quiz, '18.71'));

  assert.ok(closeVec(cross(V7.a, cross(V7.b, V7.c)), [-9, -6, -3]));
  assert.ok(close(len(cross(cross(V7.a, V7.b), V7.c)), Math.sqrt(174)));
  assert.ok(checkQuizAnswer(q(9).quiz, '13.19'));

  const r = cross(cross(V8.a, V8.b), cross(V8.c, V8.d));
  assert.ok(closeVec(r, [-5, -35, 40]));
  assert.ok(close(len(r), 5 * Math.sqrt(114)));
  assert.ok(checkQuizAnswer(q(10).quiz, '53.39'));
  assert.equal(box(V8.a, V8.c, V8.d), 13);
  assert.equal(box(V8.b, V8.c, V8.d), 9);
  assert.equal(q(13).quiz.correct, 13);
});

test('Q6/Q7 scenes: the scaled result really lies in the drawn plane', () => {
  const inPlane = (id) => {
    const { a, b } = q(id).scene.parallelogram;
    const res = q(id).scene.vectors.find((v) => v.toggleId === 'res').to;
    return close(dot(res, cross(a, b)), 0, 1e-9);
  };
  assert.ok(inPlane(8), 'Q6 result in a–b plane');
  assert.ok(inPlane(9), 'Q7 result in b–c plane');
});

test('Q9 scene: the four points lie on the drawn plane', () => {
  const { normal, origin } = q(11).scene.planes[0];
  for (const v of q(11).scene.vectors) assert.ok(close(dot(normal, sub(v.to, origin)), 0, 1e-9), v.label);
});

test('Q2, Q9, Q10, Q11 identities hold for random vectors', () => {
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 4 - 2; };
  const rv = () => [rnd(), rnd(), rnd()];
  for (let k = 0; k < 20; k++) {
    const [a, b, c, d] = [rv(), rv(), rv(), rv()];
    // Q2 (i), (ii)
    assert.ok(closeVec(cross(cross(a, b), c), sub(scale(dot(a, c), b), scale(dot(b, c), a))));
    assert.ok(closeVec(cross(a, cross(b, c)), sub(scale(dot(a, c), b), scale(dot(a, b), c))));
    // Q9: [b−a c−a d−a] = [b c d] + [c a d] + [a b d] − [a b c]
    assert.ok(close(box(sub(b, a), sub(c, a), sub(d, a)), box(b, c, d) + box(c, a, d) + box(a, b, d) - box(a, b, c), 1e-9));
    // Q11 both forms
    const lhs = cross(cross(a, b), cross(c, d));
    assert.ok(closeVec(lhs, sub(scale(box(a, c, d), b), scale(box(b, c, d), a))));
    assert.ok(closeVec(lhs, sub(scale(box(a, b, d), c), scale(box(a, b, c), d))));
  }
  // Q10: unit cube edges give 1/6
  assert.ok(close(Math.abs(box([1, 0, 0], [0, 1, 0], [0, 0, 1])) / 6, q(12).quiz.correct));
});

test('all 13 PDF parts are present in order', () => {
  assert.deepEqual(
    MODULE_DATA.questions.map((x) => x.ref),
    ['Q1 (i)', 'Q1 (ii)', 'Q2 (i)', 'Q2 (ii)', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Q11']
  );
});
