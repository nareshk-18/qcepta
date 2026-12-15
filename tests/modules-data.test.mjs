import test from 'node:test';
import assert from 'node:assert/strict';
import { createMockCanvas } from './helpers/dom.mjs';
import { MODULES } from '../modules.js';
import { Scene3DRenderer } from '../core/scene3d.js';
import { resolveQuiz, checkQuizAnswer } from '../core/quiz.js';

const loaded = await Promise.all(
  MODULES.map(async (m) => {
    const { MODULE_DATA } = await import(new URL(`../maths/${m.id}/data.js`, import.meta.url));
    return { meta: m, data: MODULE_DATA };
  })
);

/** Collect every toggleId referenced anywhere in a scene spec. */
function sceneToggleIds(scene, out = new Set()) {
  if (!scene || typeof scene !== 'object') return out;
  for (const [key, value] of Object.entries(scene)) {
    if ((key === 'toggleId' || key.endsWith('ToggleId')) && typeof value === 'string') out.add(value);
    else if (typeof value === 'object') sceneToggleIds(value, out);
  }
  return out;
}

/** Bodies of the \( … \) and \[ … \] segments in an HTML string. */
function texSegments(html) {
  return [...String(html).matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g)].map((m) => m[1] ?? m[2]);
}

/** True when unescaped { and } balance and never close before they open. */
function bracesBalanced(expr) {
  let depth = 0;
  for (let i = 0; i < expr.length; i++) {
    if (expr[i] === '\\') { i++; continue; } // skip \{ \} and command characters
    if (expr[i] === '{') depth++;
    else if (expr[i] === '}' && --depth < 0) return false;
  }
  return depth === 0;
}

/** Every string of a question that may contain LaTeX, labelled by field. */
function texFields(q) {
  return [
    ['question', q.question],
    ['answer', q.answer],
    ['intuition', q.intuition],
    ['quiz.prompt', q.quiz?.prompt],
    ...(q.quiz?.options || []).map((o, i) => [`quiz.options[${i}]`, o]),
    ...(q.legend || []).map((l, i) => [`legend[${i}]`, l.label]),
    ...q.steps.flatMap((s, i) => [[`steps[${i}].title`, s.title], [`steps[${i}].body`, s.body]])
  ].filter(([, v]) => typeof v === 'string');
}

/** Every combination of sandbox slider values. */
function paramGrid(params) {
  return params.reduce((combos, p) => {
    const values = [];
    const step = p.step ?? 1;
    for (let v = p.min; v <= p.max + 1e-9; v += step) values.push(Number(v.toFixed(6)));
    return combos.flatMap((c) => values.map((v) => ({ ...c, [p.id]: v })));
  }, [{}]);
}

const angleAt = (V, P, Q) => {
  const u = P.map((x, i) => x - V[i]);
  const v = Q.map((x, i) => x - V[i]);
  const cos = u.reduce((s, x, i) => s + x * v[i], 0) / (Math.hypot(...u) * Math.hypot(...v));
  return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
};

/** A right-angle marker must only be drawn at a vertex that really is 90°. */
function assertRightAngleMarker(scene, where) {
  const tri = scene?.triangle;
  if (!tri || tri.rightIdx === null || tri.rightIdx === undefined) return;
  const [A, B, C] = tri.vertices;
  const verts = [[A, B, C], [B, C, A], [C, A, B]][tri.rightIdx];
  const deg = angleAt(...verts);
  assert.ok(Math.abs(deg - 90) < 0.5, `${where}: right-angle marker on a ${deg.toFixed(2)}° angle`);
}

for (const { meta, data } of loaded) {
  test(`${meta.id}: catalog entry matches module data`, () => {
    assert.equal(data.id, meta.id);
    assert.equal(data.questions.length, meta.problemCount, 'problemCount in modules.js');
    assert.deepEqual(data.questions.map((q) => q.id), data.questions.map((_, i) => i + 1), 'ids are 1..n');
  });

  for (const q of data.questions) {
    const where = `${meta.id} Q${q.id}`;

    test(`${where}: content, quiz and toggles are well-formed`, () => {
      for (const field of ['shortTitle', 'tag', 'question', 'answer', 'intuition']) {
        assert.ok(typeof q[field] === 'string' && q[field].length > 0, `${field} missing`);
      }
      assert.ok(Array.isArray(q.steps) && q.steps.length > 0, 'steps missing');
      q.steps.forEach((s, i) => assert.ok(s.title && s.body, `step ${i + 1} incomplete`));
      q.steps.forEach((s, i) => {
        if (s.group !== undefined) assert.ok(typeof s.group === 'string' && s.group, `step ${i + 1} group must be a non-empty string`);
      });
      if (q.ref !== undefined) assert.ok(typeof q.ref === 'string' && q.ref, 'ref must be a non-empty string');
      if (q.section !== undefined) assert.ok(typeof q.section === 'string' && q.section, 'section must be a non-empty string');
      if (q.scene?.view !== undefined) assert.equal(q.scene.view, 'xy', 'scene.view must be "xy"');

      if (q.quiz?.type === 'mcq') {
        assert.ok(Number.isInteger(q.quiz.correct) && q.quiz.correct >= 0 && q.quiz.correct < q.quiz.options.length);
        assert.equal(new Set(q.quiz.options).size, q.quiz.options.length, 'duplicate MCQ options');
      } else if (q.quiz) {
        assert.equal(q.quiz.type, 'numeric', 'quiz.type must be "mcq" or "numeric"');
        assert.ok(Number.isFinite(q.quiz.correct), 'numeric quiz needs a finite answer');
      }

      for (const [field, html] of texFields(q)) {
        for (const seg of texSegments(html)) {
          assert.ok(bracesBalanced(seg), `${field}: unbalanced braces in "${seg.slice(0, 80)}"`);
        }
      }

      const toggleIds = new Set((q.toggles || []).map((t) => t.id));
      for (const id of sceneToggleIds(q.scene)) {
        assert.ok(toggleIds.has(id), `scene references undefined toggle "${id}"`);
      }

      assert.doesNotThrow(() => new Scene3DRenderer(createMockCanvas()).render(q.scene, {}));
      assertRightAngleMarker(q.scene, where);
    });

    if (!q.sandbox) continue;

    test(`${where}: sandbox stays consistent for every slider value`, () => {
      const defaults = Object.fromEntries(q.sandbox.params.map((p) => [p.id, p.default]));
      const atDefaults = q.sandbox.compute({ ...defaults });
      const quizAtDefaults = resolveQuiz(q.quiz, atDefaults);
      if (q.quiz) {
        assert.ok(quizAtDefaults, 'quiz must apply at the default values');
        if (q.quiz.type === 'mcq') assert.equal(quizAtDefaults.correct, q.quiz.correct);
        else assert.ok(checkQuizAnswer(quizAtDefaults, q.quiz.correct), 'default answer must match static quiz');
      }

      const toggleIds = new Set((q.toggles || []).map((t) => t.id));
      const renderer = new Scene3DRenderer(createMockCanvas());
      for (const values of paramGrid(q.sandbox.params)) {
        const o = q.sandbox.compute({ ...values });
        const label = `${where} ${JSON.stringify(values)}`;
        assert.ok(o?.scene, `${label}: no scene`);
        assert.doesNotThrow(() => renderer.render(o.scene, {}), label);
        assertRightAngleMarker(o.scene, label);
        for (const id of sceneToggleIds(o.scene)) assert.ok(toggleIds.has(id), `${label}: undefined toggle "${id}"`);

        const text = [o.answer, ...(o.steps || []).map((s) => s.body)].join(' ');
        assert.ok(!/\d\.\d{6,}/.test(text), `${label}: unrounded float shown to students`);
        assert.ok(!/NaN|undefined|Infinity/.test(text), `${label}: NaN/undefined in output`);

        const quiz = resolveQuiz(q.quiz, o);
        if (quiz && quiz.type !== 'mcq') assert.ok(Number.isFinite(quiz.correct), `${label}: quiz answer not finite`);
      }
    });
  }
}

test('sidebar sections: all-or-none per module, and each section is one contiguous run', () => {
  for (const { meta: mod, data } of loaded) {
    const { questions } = data;
    const withSection = questions.filter((q) => q.section !== undefined).length;
    assert.ok(withSection === 0 || withSection === questions.length, `${mod.id}: only ${withSection}/${questions.length} questions have a section`);
    const seen = new Set();
    let prev;
    for (const q of questions) {
      if (q.section === undefined || q.section === prev) continue;
      assert.ok(!seen.has(q.section), `${mod.id}: section "${q.section}" reappears at Q${q.id}`);
      seen.add(q.section);
      prev = q.section;
    }
    if (questions.length > 12) assert.ok(withSection > 0, `${mod.id}: ${questions.length} questions need sidebar sections`);
  }
});
