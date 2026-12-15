import test from 'node:test';
import assert from 'node:assert/strict';
import { MODULE_DATA } from '../maths/direction-cosines/data.js';

const sandboxIds = [1, 4, 7];

test('Questions 1, 4, and 7 define sandbox params and compute() handles defaults and edge inputs', () => {
  for (const id of sandboxIds) {
    const q = MODULE_DATA.questions.find((item) => item.id === id);
    assert.ok(q, `Question ${id} should exist`);
    assert.ok(q.sandbox, `Question ${id} should define sandbox`);
    assert.ok(Array.isArray(q.sandbox.params) && q.sandbox.params.length > 0);
    assert.equal(typeof q.sandbox.compute, 'function');

    const defaults = Object.fromEntries(q.sandbox.params.map((p) => [p.id, p.default]));
    const resDefault = q.sandbox.compute(defaults);
    assert.ok(resDefault.scene, 'compute() should return scene');
    assert.ok(Array.isArray(resDefault.steps) && resDefault.steps.length > 0);
    assert.equal(typeof resDefault.answer, 'string');

    // Zero / minimum edge values must not produce NaN or Infinity in scene or answer
    const zeros = Object.fromEntries(q.sandbox.params.map((p) => [p.id, 0]));
    const resZero = q.sandbox.compute(zeros);
    assert.ok(resZero.scene);
    assert.equal(resZero.answer.includes('NaN'), false, `Question ${id} answer has NaN on zero input`);
    assert.equal(resZero.answer.includes('Infinity'), false, `Question ${id} answer has Infinity on zero input`);
  }
});
