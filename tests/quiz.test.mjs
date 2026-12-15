import test from 'node:test';
import assert from 'node:assert/strict';
import { checkQuizAnswer } from '../core/quiz.js';
import { MODULE_DATA } from '../maths/direction-cosines/data.js';

test('checkQuizAnswer parses fractions, decimals, degree symbols, and MCQ options', () => {
  const numericQuiz = { type: 'numeric', correct: 4 / 3, tolerance: 0.02 };
  assert.equal(checkQuizAnswer(numericQuiz, '4/3'), true);
  assert.equal(checkQuizAnswer(numericQuiz, '1.333'), true);
  assert.equal(checkQuizAnswer(numericQuiz, '1.5'), false);
  assert.equal(checkQuizAnswer(numericQuiz, 'abc'), false);
  assert.equal(checkQuizAnswer(numericQuiz, '1/0'), false);

  const degQuiz = { type: 'numeric', correct: 60, tolerance: 0.5 };
  assert.equal(checkQuizAnswer(degQuiz, '60°'), true);

  const mcqQuiz = { type: 'mcq', options: ['30°', '45°', '60°', '90°'], correct: 2 };
  assert.equal(checkQuizAnswer(mcqQuiz, 2), true);
  assert.equal(checkQuizAnswer(mcqQuiz, '2'), true);
  assert.equal(checkQuizAnswer(mcqQuiz, 0), false);
});

test('All 8 Direction Cosines questions define valid quiz metadata', () => {
  assert.equal(MODULE_DATA.questions.length, 8);
  for (const q of MODULE_DATA.questions) {
    assert.ok(q.quiz, `Question ${q.id} should define quiz`);
    assert.ok(q.quiz.type === 'mcq' || q.quiz.type === 'numeric');
    if (q.quiz.type === 'mcq') {
      assert.ok(Array.isArray(q.quiz.options) && q.quiz.options.length >= 2);
      assert.ok(q.quiz.correct >= 0 && q.quiz.correct < q.quiz.options.length);
    } else {
      assert.equal(Number.isFinite(q.quiz.correct), true);
    }
  }
});

import { resolveQuiz } from '../core/quiz.js';

test('resolveQuiz: base quiz, merged override, and not-applicable override', () => {
  const base = { type: 'numeric', correct: 3, tolerance: 0.05, prompt: 'p' };
  assert.equal(resolveQuiz(base, null), base);
  assert.equal(resolveQuiz(base, { scene: {} }), base);
  assert.deepEqual(resolveQuiz(base, { quiz: { correct: 2 } }), { ...base, correct: 2 });
  assert.equal(resolveQuiz(base, { quiz: null }), null);
  assert.equal(resolveQuiz(undefined, { quiz: { correct: 1 } }), null);
});
