import test from 'node:test';
import assert from 'node:assert/strict';
import { stackLongMath, estimateTexWidth } from '../core/math.js';
import { MODULES } from '../modules.js';

const R = String.raw;

/** Strip everything stackLongMath may add or move: layout environments, line breaks, alignment, spacing. */
const content = (s) =>
  s.replace(/\\(begin|end)\{(aligned|gathered)\}/g, '')
    .replace(/\\\\\[4pt\]|\\\\|&|\\qquad|\\quad|\\[;,:!]|\s/g, '');

const balanced = (s) => {
  let d = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\') { i++; continue; }
    if (s[i] === '{') d++;
    if (s[i] === '}' && --d < 0) return false;
  }
  return d === 0;
};

test('short formulas and formulas with nothing to split are unchanged', () => {
  assert.equal(stackLongMath('x = 1', 30), 'x = 1');
  const long = R`\frac{\sin A + \sin B + \sin C + \sin D + \sin E}{\cos A + \cos B + \cos C + \cos D + \cos E}`;
  assert.equal(stackLongMath(long, 20), long, 'no top-level relation → leave it');
  assert.equal(stackLongMath('a = b', 0), 'a = b', 'budget 0 disables stacking');
});

test('a long chain becomes aligned lines that each start with their relation', () => {
  const e = R`\text{LHS} = 2\cos u\Big[\cos\tfrac{A-B}{4} - \sin u\Big] = 2\cos u\Big[\cos\tfrac{A-B}{4} - \cos\big(\tfrac{\pi}{2} - u\big)\Big]`;
  const out = stackLongMath(e, 30);
  assert.match(out, /^\\begin\{aligned\}/);
  assert.match(out, /\\\\ & \\quad = 2\\cos u\\Big\[/);
  assert.equal(content(out), content(e));
});

test('\\qquad and ",\\quad" separate statements onto their own rows', () => {
  const out = stackLongMath(R`\bar{a} = 6\bar{i} + 2\bar{j} + 2\bar{k},\quad \bar{b} = \bar{i} - 2\bar{j} + 2\bar{k}`, 30);
  assert.match(out, /^\\begin\{gathered\} \\bar\{a\}.*, \\\\\[4pt\] \\bar\{b\}/);
  const out2 = stackLongMath(R`n \text{ even}: (-1)^n = 1 \Rightarrow 2\cot^n\tfrac{A-B}{2};\qquad n \text{ odd}: (-1)^n = -1 \Rightarrow 0`, 30);
  assert.match(out2, /\\\\\[4pt\] n \\text\{ odd\}/);
});

test('never splits inside braces, \\left…\\right or environments, and skips hand layouts', () => {
  const env = R`\begin{vmatrix} a = 1 & b = 2 \\ c = 3 & d = 4 \end{vmatrix} = ad - bc = 1 \cdot 4 - 2 \cdot 3 = -2 = \text{some long trailing words here}`;
  const out = stackLongMath(env, 20);
  assert.ok(out.includes(R`\begin{vmatrix} a = 1 & b = 2 \\ c = 3 & d = 4 \end{vmatrix}`), 'environment kept whole');
  const lr = stackLongMath(R`\left( x = y = z = w = v = u = t = s \right) + \left( p = q = r = o = n = m \right)`, 10);
  assert.ok(lr.startsWith(R`\left(`) && !lr.includes('aligned'), 'nothing at top level to split');
  const hand = R`a &= b + c + d + e + f + g + h \\ &= i + j + k + l + m + n + o`;
  assert.equal(stackLongMath(hand, 10), hand);
});

test('estimateTexWidth: fractions count their wider part, spacing counts ~nothing', () => {
  assert.ok(estimateTexWidth(R`\tfrac{A+B}{2}`) < estimateTexWidth('A+B+2'));
  assert.ok(estimateTexWidth(R`\Big[\,x\,\Big]`) < 4, "bracket, x, bracket plus thin spaces");
  assert.ok(estimateTexWidth(R`\cos x`) > estimateTexWidth('x'));
});

test('every display formula in every module survives stacking at phone width', async () => {
  let stacked = 0;
  let total = 0;
  for (const mod of MODULES) {
    const { MODULE_DATA } = await import(new URL(`../maths/${mod.id}/data.js`, import.meta.url));
    for (const q of MODULE_DATA.questions) {
      const html = [q.answer, q.intuition, ...(q.steps || []).map((s) => s.body)].join(' ');
      for (const m of html.matchAll(/\\\[([\s\S]*?)\\\]/g)) {
        total++;
        const expr = m[1];
        const out = stackLongMath(expr, 32);
        if (out !== expr) stacked++;
        const where = `${mod.id} Q${q.id}`;
        assert.ok(balanced(out), `${where}: unbalanced braces after stacking`);
        assert.equal(content(out), content(expr), `${where}: stacking changed the content of\n${expr}`);
        const begins = (out.match(/\\begin\{/g) || []).length;
        assert.equal(begins, (out.match(/\\end\{/g) || []).length, `${where}: environments unbalanced`);
      }
    }
  }
  assert.ok(total > 300, `expected many display formulas, found ${total}`);
  assert.ok(stacked > 50, `expected a good number of long formulas to stack, got ${stacked}`);
});

test('a step still too wide breaks at binary + / − only: not unary minus, not inside parentheses', () => {
  const out = stackLongMath(R`\text{LHS} = 1 - 2\sin C\big[\cos(A - B) + \sin C\big] = 1 - 2\sin C\big[\cos(A - B) - \cos(A + B)\big]`, 25);
  assert.match(out, /\\\\ & \\qquad \+ \\sin C\\big\]/, 'operator line indented by \\qquad');
  assert.match(out, /\\\\ & \\quad = 1 - 2\\sin C/, 'relation line indented by \\quad');
  assert.ok(!/\\cos\(A \\\\/.test(out) && out.includes(R`\cos(A - B)`), 'never breaks inside parentheses');
  const unary = stackLongMath(R`\text{a long left side here} = -\cos A - \cos B - \cos C - \cos D - \cos E`, 20);
  assert.ok(!/& \\qquad -\\cos A/.test(unary) && unary.includes(R`= -\cos A`), 'a leading minus stays with its term');
});
