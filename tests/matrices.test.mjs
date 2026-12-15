import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULE_DATA, SYSTEMS } from '../maths/matrices/data.js';
import {
  rat, ratValue, det3, adjugate3, applyRowOp, augment, reduceStages, rowOpTex, matrixTex
} from '../core/matrix.js';

/**
 * Independent checks of the Matrices module: every determinant identity at random points,
 * every quiz value, every linear-system answer, and every Gauss–Jordan sequence.
 */

const q = (id) => MODULE_DATA.questions.find((x) => x.id === id);
const detN = (m) => (
  m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
  m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
  m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
);
const close = (x, y) => Math.abs(x - y) <= 1e-6 * Math.max(1, Math.abs(x), Math.abs(y));

/** [question id, left-hand matrix, right-hand value] as functions of (a, b, c). */
const IDENTITIES = [
  [2, (a, b, c) => [[b + c, c + a, a + b], [c + a, a + b, b + c], [a + b, b + c, c + a]],
    (a, b, c) => 2 * detN([[a, b, c], [b, c, a], [c, a, b]])],
  [4, (a, b, c) => [[2 * b * c - a * a, c * c, b * b], [c * c, 2 * a * c - b * b, a * a], [b * b, a * a, 2 * a * b - c * c]],
    (a, b, c) => (a ** 3 + b ** 3 + c ** 3 - 3 * a * b * c) ** 2],
  [5, (a, b, c) => [[1, a * a, a ** 3], [1, b * b, b ** 3], [1, c * c, c ** 3]],
    (a, b, c) => (a - b) * (b - c) * (c - a) * (a * b + b * c + c * a)],
  [6, (a, b, c) => [[a - b - c, 2 * a, 2 * a], [2 * b, b - c - a, 2 * b], [2 * c, 2 * c, c - a - b]],
    (a, b, c) => (a + b + c) ** 3],
  [7, (a, b, c) => [[a + b + 2 * c, a, b], [c, b + c + 2 * a, b], [c, a, c + a + 2 * b]],
    (a, b, c) => 2 * (a + b + c) ** 3],
  [8, (a, b, c) => [[b + c, c + a, a + b], [a + b, b + c, c + a], [a, b, c]],
    (a, b, c) => a ** 3 + b ** 3 + c ** 3 - 3 * a * b * c],
  [9, (a, b, c) => [[a, b, c], [a * a, b * b, c * c], [a ** 3, b ** 3, c ** 3]],
    (a, b, c) => a * b * c * (a - b) * (b - c) * (c - a)]
];

test('determinant identities Q2, Q4–Q9 hold at random points', () => {
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 6 - 3; };
  for (const [id, lhs, rhs] of IDENTITIES) {
    for (let k = 0; k < 25; k++) {
      const [a, b, c] = [rnd(), rnd(), rnd()];
      assert.ok(close(detN(lhs(a, b, c)), rhs(a, b, c)), `Q${id} fails at (${a}, ${b}, ${c})`);
    }
  }
  // Q4 middle determinant equals the square of the cyclic one
  const [a, b, c] = [1.3, -0.7, 2.1];
  assert.ok(close(detN(IDENTITIES[1][1](a, b, c)), detN([[a, b, c], [b, c, a], [c, a, b]]) ** 2));
});

test('substitution quizzes (a, b, c) = (1, 2, 3) match the actual determinants', () => {
  for (const [id, lhs] of IDENTITIES) {
    const quiz = q(id).quiz;
    assert.equal(quiz.type, 'numeric', `Q${id}`);
    assert.ok(close(detN(lhs(1, 2, 3)), quiz.correct), `Q${id}: quiz says ${quiz.correct}, determinant is ${detN(lhs(1, 2, 3))}`);
  }
});

test('Q3: (1 + abc)·Δ identity, so abc = −1 makes the first determinant vanish', () => {
  for (const [a, b] of [[2, 0.5], [-3, 1.7], [0.4, 4]]) {
    const c = -1 / (a * b);
    assert.ok(Math.abs(detN([[a, a * a, 1 + a ** 3], [b, b * b, 1 + b ** 3], [c, c * c, 1 + c ** 3]])) < 1e-9);
    assert.ok(Math.abs(detN([[a, a * a, 1], [b, b * b, 1], [c, c * c, 1]])) > 1e-6, 'second determinant non-zero');
  }
  assert.equal(q(3).quiz.correct, -1);
});

test('Q10 systems: solution satisfies AX = B and is quiz option 0', () => {
  const romans = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];
  romans.forEach((r, idx) => {
    const { A, b, sol, options } = SYSTEMS[r];
    const x = sol.replace(/[()\s]/g, '').replace(/−/g, '-').split(',').map(Number);
    A.forEach((row, i) => assert.equal(row.reduce((s, v, j) => s + v * x[j], 0), b[i], `(${r}) equation ${i + 1}`));
    assert.notEqual(det3(A), 0, `(${r}) must have a unique solution`);
    const question = q(10 + idx);
    assert.equal(question.ref, `Q10 (${r})`);
    assert.deepEqual(question.quiz.options, options);
    assert.equal(question.quiz.options[question.quiz.correct], sol);
    // Wrong options really are wrong
    options.slice(1).forEach((opt) => {
      const y = opt.replace(/[()\s]/g, '').replace(/−/g, '-').split(',').map(Number);
      assert.ok(A.some((row, i) => row.reduce((s, v, j) => s + v * y[j], 0) !== b[i]), `(${r}) distractor ${opt} also solves the system`);
    });
  });
});

test('Q10 Gauss–Jordan stages end at [I | X]', () => {
  for (const [r, { A, b, sol, stages }] of Object.entries(SYSTEMS)) {
    const x = sol.replace(/[()\s]/g, '').replace(/−/g, '-').split(',').map(Number);
    const final = reduceStages(augment(A, b), stages.map((s) => s.ops)).at(-1).matrix;
    final.forEach((row, i) => {
      row.slice(0, 3).forEach((v, j) => assert.equal(ratValue(v), i === j ? 1 : 0, `(${r}) entry ${i},${j}`));
      assert.equal(ratValue(row[3]), x[i], `(${r}) x${i + 1}`);
    });
  }
});

test('adjugate satisfies A · adj A = det A · I for every Q10 system', () => {
  for (const { A } of Object.values(SYSTEMS)) {
    const adj = adjugate3(A);
    const d = det3(A);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const v = A[i].reduce((s, a, k) => s + a * adj[k][j], 0);
        assert.equal(v, i === j ? d : 0);
      }
    }
  }
});

/** Rank of a matrix of numbers by floating-point elimination. */
function rank(M) {
  const m = M.map((r) => r.slice());
  let rk = 0;
  for (let c = 0; c < m[0].length && rk < m.length; c++) {
    const p = m.findIndex((row, i) => i >= rk && Math.abs(row[c]) > 1e-9);
    if (p < 0) continue;
    [m[rk], m[p]] = [m[p], m[rk]];
    for (let i = 0; i < m.length; i++) {
      if (i === rk) continue;
      const f = m[i][c] / m[rk][c];
      m[i] = m[i].map((v, k) => v - f * m[rk][k]);
    }
    rk++;
  }
  return rk;
}

test('Q11 and Q12 consistency claims match the ranks', () => {
  const cases = [
    { id: 16, A: [[2, 4, -1], [1, 2, 2], [3, 6, -7]], b: [0, 5, 2], expect: 'none' },
    { id: 17, A: [[2, 6, 0], [6, 20, -6], [0, 6, -18]], b: [-11, -3, -1], expect: 'none' },
    { id: 18, A: [[1, 1, 1], [2, 2, -1], [1, 1, -1]], b: [3, 3, 1], expect: 'infinite' },
    { id: 19, A: SYSTEMS.vi.A, b: SYSTEMS.vi.b, expect: 'unique' }
  ];
  for (const { id, A, b, expect } of cases) {
    const rA = rank(A);
    const rAug = rank(A.map((row, i) => [...row, b[i]]));
    const kind = rA !== rAug ? 'none' : rA === 3 ? 'unique' : 'infinite';
    assert.equal(kind, expect, `Q${id}`);
    assert.equal(q(id).quiz.correct, 0, `Q${id} quiz`);
  }
  // Q12 (ii): the stated family x = 2 − k, y = k, z = 1 solves the system for every k
  for (const k of [-2, 0, 1.5, 7]) {
    const x = [2 - k, k, 1];
    cases[2].A.forEach((row, i) => assert.ok(close(row.reduce((s, v, j) => s + v * x[j], 0), cases[2].b[i])));
  }
});

test('matrix helpers: rationals, row operations and LaTeX', () => {
  assert.deepEqual(rat(6, -4), { n: -3, d: 2 });
  assert.deepEqual(rat('-2/6'), { n: -1, d: 3 });
  const M = augment([[2, 4], [1, 3]], [6, 5]).map((r) => r.slice(0, 2));
  assert.deepEqual(applyRowOp(M, { row: 1, scale: '1/2' })[0].map(ratValue), [1, 2]);
  assert.deepEqual(applyRowOp(M, { row: 2, self: 2, add: [-1, 1] })[1].map(ratValue), [0, 2]);
  assert.deepEqual(applyRowOp(M, { swap: [1, 2] })[0].map(ratValue), [1, 3]);
  assert.equal(rowOpTex({ row: 2, add: [-2, 1] }), 'R_{2} \\to R_{2} - 2R_{1}');
  assert.equal(rowOpTex({ row: 3, self: 11, add: [-27, 2] }), 'R_{3} \\to 11R_{3} - 27R_{2}');
  assert.equal(rowOpTex({ row: 1, scale: '-1/136' }), 'R_{1} \\to -\\tfrac{1}{136}R_{1}');
  assert.equal(rowOpTex({ swap: [1, 2] }), 'R_{1} \\leftrightarrow R_{2}');
  assert.match(matrixTex([[1, rat(1, 3)]], { bar: 1 }), /\{r\|r\}.*1 & \\tfrac\{1\}\{3\}/);
});
