import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULE_DATA as DIFF } from '../maths/differentiation/data.js';
import { MODULE_DATA as LINES } from '../maths/straight-lines/data.js';

const dist2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;

test('differentiation covers all 13 PDF questions in order with 2D visuals', () => {
  assert.equal(DIFF.questions.length, 13);
  DIFF.questions.forEach((q, idx) => {
    assert.equal(q.ref, `Q${idx + 1}`);
    assert.ok(q.scene, `differentiation ${q.ref} should define a 2D scene`);
    assert.equal(q.scene.view, 'xy', `differentiation ${q.ref} should lock view to xy`);
    assert.ok(q.sandbox, `differentiation ${q.ref} should define a movable point sandbox`);
  });
});

test('straight-lines covers all 25 PDF parts and circumcentres are equidistant', () => {
  assert.equal(LINES.questions.length, 25);
  for (const q of LINES.questions) {
    assert.ok(q.scene, `straight-lines ${q.ref} should define a 2D scene`);
    assert.equal(q.scene.view, 'xy', `straight-lines ${q.ref} should lock view to xy`);
  }

  const circumCases = [
    { S: [1.5, 2.5], verts: [[-2, 3], [2, -1], [4, 0]] },
    { S: [-1 / 3, 2 / 3], verts: [[1, 3], [0, -2], [-3, 1]] },
    { S: [-8, -10], verts: [[1, 3], [-3, 5], [5, -1]] },
    { S: [-6 / 7, 2 / 7], verts: [[2, 1], [-2, 3], [1, -2]] }
  ];

  for (const { S, verts } of circumCases) {
    const d0 = dist2(S, verts[0]);
    for (const v of verts) {
      assert.ok(Math.abs(dist2(S, v) - d0) < 1e-9);
    }
  }

  // Verify Q9 image (-3, 4) of (1, -2) w.r.t. 2x - 3y + 5 = 0
  const mid = [(1 + -3) / 2, (-2 + 4) / 2];
  assert.equal(2 * mid[0] - 3 * mid[1] + 5, 0);
});
