import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULE_DATA } from '../maths/trigonometry-transformations/data.js';
import { checkQuizAnswer } from '../core/quiz.js';

/**
 * Independent checks of the Trigonometry module. Every identity is re-stated here from the PDF
 * and tested on random angle sets that satisfy its condition; every quiz answer is recomputed.
 */

const { sin, cos, tan, PI, sqrt } = Math;
const deg = (d) => (d * PI) / 180;
const cot = (x) => 1 / tan(x);
const byRef = (ref) => {
  const q = MODULE_DATA.questions.find((x) => x.ref === ref);
  assert.ok(q, `missing ${ref}`);
  return q;
};

let seed = 20261215;
const rnd = (lo, hi) => {
  seed = (seed * 16807) % 2147483647;
  return lo + ((seed - 1) / 2147483646) * (hi - lo);
};

/** Three angles with A + B + C = total, A and B drawn from [lo, hi]. */
const angles = (total, lo = 0.1, hi = 1.2) => {
  const A = rnd(lo, hi);
  const B = rnd(lo, hi);
  return [A, B, total - A - B];
};

const S = (A, B, C) => (A + B + C) / 2;

/** [ref, angle-sum constraint, lhs, rhs] for the three-angle conditional identities. */
const CONDITIONAL = [
  ['Q1', PI, (A, B, C) => cos(A) + cos(B) - cos(C), (A, B, C) => -1 + 4 * cos(A / 2) * cos(B / 2) * sin(C / 2)],
  ['Q2', PI, (A, B, C) => cos(A / 2) ** 2 + cos(B / 2) ** 2 + cos(C / 2) ** 2, (A, B, C) => 2 * (1 + sin(A / 2) * sin(B / 2) * sin(C / 2))],
  ['Q3', PI, (A, B, C) => cos(A) + cos(B) + cos(C), (A, B, C) => 1 + 4 * sin(A / 2) * sin(B / 2) * sin(C / 2)],
  ['Q4', PI, (A, B, C) => cos(A / 2) + cos(B / 2) - cos(C / 2), (A, B, C) => 4 * cos((PI + A) / 4) * cos((PI + B) / 4) * cos((PI - C) / 4)],
  ['Q5', 2.7, (A, B, C) => sin(S(A, B, C) - A) + sin(S(A, B, C) - B) + sin(C), (A, B, C) => 4 * cos((S(A, B, C) - A) / 2) * cos((S(A, B, C) - B) / 2) * sin(C / 2)],
  ['Q6', 2.7, (A, B, C) => cos(S(A, B, C) - A) + cos(S(A, B, C) - B) + cos(C), (A, B, C) => -1 + 4 * cos((S(A, B, C) - A) / 2) * cos((S(A, B, C) - B) / 2) * cos(C / 2)],
  ['Q7', (3 * PI) / 2, (A, B, C) => cos(2 * A) + cos(2 * B) + cos(2 * C), (A, B, C) => 1 - 4 * sin(A) * sin(B) * sin(C)],
  ['Q8', PI, (A, B, C) => sin(A / 2) + sin(B / 2) - sin(C / 2), (A, B, C) => -1 + 4 * cos((PI - A) / 4) * cos((PI - B) / 4) * sin((PI - C) / 4)],
  ['Q9', PI, (A, B, C) => sin(2 * A) - sin(2 * B) + sin(2 * C), (A, B, C) => 4 * cos(A) * sin(B) * cos(C)],
  ['Q10 (i)', PI / 2, (A, B, C) => sin(A) ** 2 + sin(B) ** 2 + sin(C) ** 2, (A, B, C) => 1 - 2 * sin(A) * sin(B) * sin(C)],
  ['Q10 (ii)', PI / 2, (A, B, C) => sin(2 * A) + sin(2 * B) + sin(2 * C), (A, B, C) => 4 * cos(A) * cos(B) * cos(C)],
  ['Q11', 0, (A, B, C) => cos(A) ** 2 + cos(B) ** 2 + cos(C) ** 2, (A, B, C) => 1 + 2 * cos(A) * cos(B) * cos(C)],
  ['Q12', PI, (A, B, C) => sin(A) + sin(B) + sin(C), (A, B, C) => 4 * cos(A / 2) * cos(B / 2) * cos(C / 2)],
  ['Q13', 0, (A, B, C) => sin(2 * A) + sin(2 * B) + sin(2 * C), (A, B, C) => -4 * sin(A) * sin(B) * sin(C)],
  ['Q14', PI / 2, (A, B, C) => cos(2 * A) + cos(2 * B) + cos(2 * C), (A, B, C) => 1 + 4 * sin(A) * sin(B) * sin(C)]
];

/** The angles each substitution quiz names, and the side it asks for. */
const QUIZ_ANGLES = {
  Q1: [60, 60, 60], Q2: [60, 60, 60], Q3: [60, 60, 60], Q4: [60, 60, 60], Q5: [60, 60, 60], Q6: [60, 60, 60],
  Q7: [90, 90, 90], Q8: [60, 60, 60], Q9: [60, 60, 60], 'Q10 (i)': [30, 30, 30], 'Q10 (ii)': [30, 30, 30],
  Q11: [60, 60, -120], Q12: [60, 60, 60], Q13: [60, 60, -120], Q14: [30, 30, 30]
};

test('conditional identities Q1–Q14 hold on 50 random angle sets each', () => {
  for (const [ref, total, lhs, rhs] of CONDITIONAL) {
    for (let k = 0; k < 50; k++) {
      const [A, B, C] = angles(total);
      const l = lhs(A, B, C);
      const r = rhs(A, B, C);
      assert.ok(Math.abs(l - r) < 1e-12, `${ref}: ${l} vs ${r} at ${[A, B, C]}`);
    }
  }
});

test('Q1–Q14 substitution quizzes: angles satisfy the condition and the answer is the LHS there', () => {
  for (const [ref, total, lhs, rhs] of CONDITIONAL) {
    const [A, B, C] = QUIZ_ANGLES[ref].map(deg);
    const anyTotal = ref === 'Q5' || ref === 'Q6'; // A + B + C = 2S holds for any S
    if (!anyTotal) assert.ok(Math.abs(A + B + C - total) < 1e-12, `${ref}: quiz angles break the condition`);
    const q = byRef(ref);
    assert.equal(q.quiz.type, 'numeric', ref);
    const value = lhs(A, B, C);
    assert.ok(Math.abs(q.quiz.correct - value) < 1e-12, `${ref}: quiz ${q.quiz.correct} vs ${value}`);
    assert.ok(Math.abs(rhs(A, B, C) - value) < 1e-12, `${ref}: RHS disagrees at the quiz angles`);
    assert.ok(checkQuizAnswer(q.quiz, value.toFixed(2)), `${ref}: 2-decimal answer rejected`);
  }
});

test('Q15: tan(π/4 − α) = m tan(π/4 + β) whenever sin(α+β)/cos(α−β) = (1−m)/(1+m)', () => {
  let checked = 0;
  for (let k = 0; k < 200 && checked < 50; k++) {
    const a = rnd(-1, 1);
    const b = rnd(-1, 1);
    const ratio = sin(a + b) / cos(a - b);
    if (Math.abs(1 + ratio) < 0.05) continue;
    const m = (1 - ratio) / (1 + ratio);
    if (Math.abs(m) < 0.05) continue;
    // The MCQ's componendo–dividendo form
    assert.ok(Math.abs(m - (cos(a - b) - sin(a + b)) / (cos(a - b) + sin(a + b))) < 1e-9);
    assert.ok(Math.abs(tan(PI / 4 - a) - m * tan(PI / 4 + b)) < 1e-8 * Math.max(1, Math.abs(tan(PI / 4 - a))));
    checked++;
  }
  assert.ok(checked >= 50);
  assert.equal(byRef('Q15').quiz.correct, 0);
});

test('Q16 (i)–(iii)', () => {
  for (let k = 0; k < 50; k++) {
    const A = rnd(0.05, PI / 4 - 0.05);
    const B = PI / 4 - A;
    assert.ok(Math.abs((1 + tan(A)) * (1 + tan(B)) - 2) < 1e-12);
    assert.ok(Math.abs(tan(A) + tan(B) + tan(A) * tan(B) - 1) < 1e-12, 'MCQ relation');
    assert.ok(Math.abs((cot(A) - 1) * (cot(B) - 1) - 2) < 1e-9);
    const A2 = rnd(-1, 1);
    const B2 = A2 - (3 * PI) / 4;
    assert.ok(Math.abs((1 - tan(A2)) * (1 + tan(B2)) - 2) < 1e-9);
  }
  assert.equal(byRef('Q16 (i)').quiz.correct, 0);
  assert.ok(Math.abs((cot(deg(15)) - 1) * (cot(deg(30)) - 1) - byRef('Q16 (ii)').quiz.correct) < 1e-12);
  assert.equal(byRef('Q16 (iii)').quiz.options[byRef('Q16 (iii)').quiz.correct], '−1');
  assert.ok(Math.abs(tan((3 * PI) / 4) + 1) < 1e-12);
});

test('product identities Q18, Q19 (i)/(ii), Q20 hold for random A', () => {
  for (let k = 0; k < 50; k++) {
    const A = rnd(0.1, 3);
    assert.ok(Math.abs(cos(A) * cos(2 * A) * cos(4 * A) * cos(8 * A) - sin(16 * A) / (16 * sin(A))) < 1e-12);
    assert.ok(Math.abs(sin(A) * sin(PI / 3 + A) * sin(PI / 3 - A) - sin(3 * A) / 4) < 1e-12);
    assert.ok(Math.abs(cos(A) * cos(PI / 3 + A) * cos(PI / 3 - A) - cos(3 * A) / 4) < 1e-12);
    const a = rnd(-0.45, 0.45);
    assert.ok(Math.abs(tan(a) * tan(PI / 3 + a) * tan(PI / 3 - a) - tan(3 * a)) < 1e-9);
  }
  assert.ok(Math.abs(byRef('Q19 (i)').quiz.correct - sin(deg(30)) * sin(deg(90)) * sin(deg(30))) < 1e-12);
  assert.ok(Math.abs(byRef('Q19 (ii)').quiz.correct - cos(0) * cos(deg(60)) * cos(deg(60))) < 1e-12);
});

test('special-angle values (Q17–Q23) match their quiz answers', () => {
  const values = {
    Q17: (1 + cos(PI / 10)) * (1 + cos((3 * PI) / 10)) * (1 + cos((7 * PI) / 10)) * (1 + cos((9 * PI) / 10)),
    Q18: cos((2 * PI) / 15) * cos((4 * PI) / 15) * cos((8 * PI) / 15) * cos((16 * PI) / 15),
    'Q19 (iii)': sin(deg(20)) * sin(deg(40)) * sin(deg(60)) * sin(deg(80)),
    'Q19 (iv)': cos(PI / 9) * cos((2 * PI) / 9) * cos((3 * PI) / 9) * cos((4 * PI) / 9),
    Q20: tan(deg(6)) * tan(deg(42)) * tan(deg(66)) * tan(deg(78)),
    'Q21 (i)': [1, 3, 5, 7].reduce((s, k) => s + sin((k * PI) / 8) ** 4, 0),
    'Q21 (ii)': [1, 3, 5, 7].reduce((s, k) => s + cos((k * PI) / 8) ** 4, 0),
    'Q21 (iii)': cos(PI / 10) ** 2 + cos((2 * PI) / 5) ** 2 + cos((3 * PI) / 5) ** 2 + cos((9 * PI) / 10) ** 2,
    'Q22 (i)': cos((2 * PI) / 7) * cos((4 * PI) / 7) * cos((8 * PI) / 7),
    'Q22 (ii)': [1, 2, 3, 4, 5].reduce((p, k) => p * cos((k * PI) / 11), 1),
    Q23: [1, 2, 3, 4].reduce((p, k) => p * sin((k * PI) / 5), 1)
  };
  const stated = { Q17: '1/16', Q18: '1/16', 'Q19 (iii)': '3/16', 'Q19 (iv)': '1/16', Q20: '1', 'Q21 (i)': '3/2', 'Q21 (ii)': '3/2', 'Q21 (iii)': '2', 'Q22 (i)': '1/8', 'Q22 (ii)': '1/32', Q23: '5/16' };
  for (const [ref, v] of Object.entries(values)) {
    const q = byRef(ref);
    assert.ok(Math.abs(q.quiz.correct - v) < 1e-12, `${ref}: quiz ${q.quiz.correct} vs ${v}`);
    assert.ok(checkQuizAnswer(q.quiz, stated[ref]), `${ref}: the PDF's value "${stated[ref]}" is rejected`);
  }
  // Exact values used in the steps
  assert.ok(Math.abs(sin(deg(18)) - (sqrt(5) - 1) / 4) < 1e-15);
  assert.ok(Math.abs(cos(deg(36)) - (sqrt(5) + 1) / 4) < 1e-15);
  assert.ok(Math.abs(sin(deg(36)) ** 2 - (10 - 2 * sqrt(5)) / 16) < 1e-15);
  assert.ok(Math.abs(sin(deg(72)) ** 2 - (10 + 2 * sqrt(5)) / 16) < 1e-15);
});

test('Q24: both parities, and the MCQ simplification', () => {
  let checked = 0;
  while (checked < 50) {
    const A = rnd(0.2, 3);
    const B = rnd(0.2, 3);
    if (Math.min(Math.abs(sin(A) - sin(B)), Math.abs(cos(A) - cos(B)), Math.abs(sin((A - B) / 2))) < 0.2) continue;
    const x = (cos(A) + cos(B)) / (sin(A) - sin(B));
    const y = (sin(A) + sin(B)) / (cos(A) - cos(B));
    assert.ok(Math.abs(x - cot((A - B) / 2)) < 1e-12, 'MCQ: first fraction is cot((A−B)/2)');
    for (let n = 1; n <= 6; n++) {
      const expected = n % 2 === 0 ? 2 * cot((A - B) / 2) ** n : 0;
      assert.ok(Math.abs(x ** n + y ** n - expected) < 1e-9 * Math.max(1, Math.abs(x) ** n), `n = ${n}`);
    }
    checked++;
  }
  assert.equal(byRef('Q24').quiz.correct, 0);
});

test('Q25 and its MCQ', () => {
  for (let k = 0; k < 50; k++) {
    const a = rnd(0.1, 1.2);
    const n = 1 + Math.floor(rnd(0, 6));
    const num = sin((n + 1) * a) - sin((n - 1) * a);
    assert.ok(Math.abs(num - 2 * cos(n * a) * sin(a)) < 1e-12);
    const den = cos((n + 1) * a) + 2 * cos(n * a) + cos((n - 1) * a);
    assert.ok(Math.abs(num / den - tan(a / 2)) < 1e-9);
  }
  assert.equal(byRef('Q25').quiz.correct, 0);
});

test('all 34 PDF parts are present, in order, with six sidebar sections', () => {
  assert.deepEqual(
    MODULE_DATA.questions.map((q) => q.ref),
    ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10 (i)', 'Q10 (ii)', 'Q11', 'Q12', 'Q13', 'Q14', 'Q15',
      'Q16 (i)', 'Q16 (ii)', 'Q16 (iii)', 'Q17', 'Q18', 'Q19 (i)', 'Q19 (ii)', 'Q19 (iii)', 'Q19 (iv)', 'Q20',
      'Q21 (i)', 'Q21 (ii)', 'Q21 (iii)', 'Q22 (i)', 'Q22 (ii)', 'Q23', 'Q24', 'Q25']
  );
  assert.equal(new Set(MODULE_DATA.questions.map((q) => q.section)).size, 6);
  assert.ok(MODULE_DATA.questions.every((q) => q.quiz), 'every question has a quiz');
});
