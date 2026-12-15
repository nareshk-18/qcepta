import { tex } from '../../core/math.js';

const D = (expr) => tex(expr, true);

// ---- small vector helpers (numbers only) ---------------------------------
const sub = (a, b) => a.map((x, i) => x - b[i]);
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const scale = (k, a) => a.map((x) => k * x);
const lerp = (p, d, t) => p.map((x, i) => x + t * d[i]);

/** Wrap negative numbers in brackets for products like (−2)(3). */
const p = (x) => (x < 0 ? `(${x})` : `${x}`);

/** LaTeX for a vector in ī, j̄, k̄ form, e.g. 6\bar{i} - 2\bar{j} + \bar{k}. */
function ijk(v) {
  const units = ['\\bar{i}', '\\bar{j}', '\\bar{k}'];
  const parts = v
    .map((c, i) => ({ c, u: units[i] }))
    .filter(({ c }) => c !== 0)
    .map(({ c, u }) => ({ neg: c < 0, s: `${Math.abs(c) === 1 ? '' : Math.abs(c)}${u}` }));
  if (!parts.length) return '\\bar{0}';
  return parts.map((t, i) => (i === 0 ? `${t.neg ? '-' : ''}${t.s}` : `${t.neg ? ' - ' : ' + '}${t.s}`)).join('');
}

/** Determinant set-up and expansion for u × v, ending in the ī j̄ k̄ result. */
function crossTex(name, u, v) {
  const r = cross(u, v);
  return `${name} = \\begin{vmatrix} \\bar{i} & \\bar{j} & \\bar{k} \\\\ ${u.join(' & ')} \\\\ ${v.join(' & ')} \\end{vmatrix}`
    + ` = \\bar{i}\\,(${p(u[1])}${p(v[2])} - ${p(u[2])}${p(v[1])})`
    + ` - \\bar{j}\\,(${p(u[0])}${p(v[2])} - ${p(u[2])}${p(v[0])})`
    + ` + \\bar{k}\\,(${p(u[0])}${p(v[1])} - ${p(u[1])}${p(v[0])})`
    + ` = ${ijk(r)}`;
}

const sqrtTex = (n2) => {
  // simplify √n2 as k√m
  let k = 1;
  let m = n2;
  for (let f = 2; f * f <= m; f++) {
    while (m % (f * f) === 0) { m /= f * f; k *= f; }
  }
  if (m === 1) return `${k}`;
  return `${k === 1 ? '' : k}\\sqrt{${m}}`;
};
const norm2 = (v) => dot(v, v);

// ---- Q1 data ---------------------------------------------------------------
const Q1A = { a: [6, 2, 2], b: [1, -2, 2], c: [-4, 0, -1], d: [3, -2, -2] };
const Q1A_n = cross(Q1A.b, Q1A.d);
const Q1A_w = sub(Q1A.c, Q1A.a);

const PA = [1, -2, -1];
const PB = [4, 0, -3];
const PC = [1, 2, -1];
const PD = [2, -4, -5];
const Q1B_d1 = sub(PB, PA);
const Q1B_d2 = sub(PD, PC);
const Q1B_n = cross(Q1B_d1, Q1B_d2);
const Q1B_w = sub(PC, PA);

// ---- Q6–Q8 data ------------------------------------------------------------
const V6 = { a: [1, -2, 3], b: [2, 1, 1], c: [1, 1, 2] };
const V7 = { a: [1, -2, 1], b: [2, 1, 1], c: [1, 2, -1] };
const V8 = { a: [2, 1, -3], b: [1, -2, 1], c: [-1, 1, -4], d: [1, 1, 1] };

/** Exported for tests/product-of-vectors.test.mjs. */
export const INPUTS = { Q1A, PA, PB, PC, PD, V6, V7, V8 };

const v6_ab = cross(V6.a, V6.b);
const v6_t1 = cross(v6_ab, V6.c);
const v6_t2 = cross(V6.a, cross(V6.b, V6.c));
const v7_t1 = cross(cross(V7.a, V7.b), V7.c);
const v7_t2 = cross(V7.a, cross(V7.b, V7.c));
const v8_ab = cross(V8.a, V8.b);
const v8_cd = cross(V8.c, V8.d);
const v8_r = cross(v8_ab, v8_cd);

// ---- shared legend colours ----------------------------------------------------
const BLUE = '#38bdf8';
const GREEN = '#34d399';
const AMBER = '#fbbf24';
const ROSE = '#fb7185';
const PURPLE = '#a78bfa';

export const MODULE_DATA = {
  id: 'product-of-vectors',
  title: 'Product of Vectors Lab',
  subtitle: 'Cross, Triple & Vector Triple Products',
  questions: [
    {
      id: 1,
      ref: 'Q1 (i)',
      section: 'Shortest Distance',
      shortTitle: 'Shortest Distance: Skew Lines',
      tag: 'Skew Lines • Shortest Distance',
      question: 'Find the shortest distance between the skew lines \\(\\bar{r} = (6\\bar{i} + 2\\bar{j} + 2\\bar{k}) + t(\\bar{i} - 2\\bar{j} + 2\\bar{k})\\) and \\(\\bar{r} = (-4\\bar{i} - \\bar{k}) + s(3\\bar{i} - 2\\bar{j} - 2\\bar{k})\\), where s, t are scalars.',
      quiz: { type: 'numeric', prompt: 'Enter the shortest distance:', correct: 9, tolerance: 0.01 },
      scene: {
        extent: 9,
        axes: 8,
        extraLines: [
          { from: lerp(Q1A.a, Q1A.b, -3), to: lerp(Q1A.a, Q1A.b, 3), colorKey: 'blue', width: 2.6 },
          { from: lerp(Q1A.c, Q1A.d, -1), to: lerp(Q1A.c, Q1A.d, 3), colorKey: 'green', width: 2.6 },
          { from: [5, 4, 0], to: [-1, -2, -3], colorKey: 'rose', width: 2.4, dash: [5, 4], toggleId: 'perp' }
        ],
        points: [
          { point: Q1A.a, colorKey: 'blue', label: 'A(6,2,2)' },
          { point: Q1A.c, colorKey: 'green', label: 'C(−4,0,−1)' },
          { point: [5, 4, 0], colorKey: 'rose', label: 'P', toggleId: 'perp' },
          { point: [-1, -2, -3], colorKey: 'rose', label: 'Q', toggleId: 'perp' }
        ]
      },
      toggles: [{ id: 'perp', label: 'Common Perpendicular PQ', default: true }],
      legend: [
        { color: BLUE, label: 'Line 1 through A, direction b' },
        { color: GREEN, label: 'Line 2 through C, direction d' },
        { color: ROSE, label: 'Shortest segment PQ (length 9)' }
      ],
      steps: [
        {
          title: 'Step 1: Read off points and directions',
          body: `<p>Write the lines as ${tex('\\bar{r} = \\bar{a} + t\\bar{b}')} and ${tex('\\bar{r} = \\bar{c} + s\\bar{d}')}:</p>`
            + D(`\\bar{a} = ${ijk(Q1A.a)},\\quad \\bar{b} = ${ijk(Q1A.b)}`)
            + D(`\\bar{c} = ${ijk(Q1A.c)},\\quad \\bar{d} = ${ijk(Q1A.d)}`)
        },
        {
          title: 'Step 2: Common normal b × d',
          body: D(crossTex('\\bar{b} \\times \\bar{d}', Q1A.b, Q1A.d))
            + D(`|\\bar{b} \\times \\bar{d}| = \\sqrt{${Q1A_n.map((x) => `${p(x)}^2`).join(' + ')}} = \\sqrt{${norm2(Q1A_n)}} = ${sqrtTex(norm2(Q1A_n))}`)
        },
        {
          title: 'Step 3: Project c − a onto the normal',
          body: D(`\\bar{c} - \\bar{a} = ${ijk(Q1A_w)}`)
            + D(`(\\bar{c} - \\bar{a})\\cdot(\\bar{b} \\times \\bar{d}) = ${Q1A_w.map((x, i) => `${p(x)}${p(Q1A_n[i])}`).join(' + ')} = ${dot(Q1A_w, Q1A_n)}`)
        },
        {
          title: 'Step 4: Shortest distance',
          body: D(`\\text{S.D.} = \\frac{|(\\bar{c} - \\bar{a})\\cdot(\\bar{b} \\times \\bar{d})|}{|\\bar{b} \\times \\bar{d}|} = \\frac{${Math.abs(dot(Q1A_w, Q1A_n))}}{${sqrtTex(norm2(Q1A_n))}} = 9`)
        }
      ],
      answer: `Shortest distance ${tex('= 9')} units`,
      intuition: `<strong>Why the formula works:</strong> ${tex('\\bar{b} \\times \\bar{d}')} is perpendicular to both lines, so the shortest connecting segment points along it. The length of that segment is the component of any joining vector ${tex('\\bar{c} - \\bar{a}')} along the common normal. In the picture it runs from ${tex('P(5,4,0)')} to ${tex('Q(-1,-2,-3)')}.`
    },
    {
      id: 2,
      ref: 'Q1 (ii)',
      section: 'Shortest Distance',
      shortTitle: 'Distance Between AB and CD',
      tag: 'Skew Lines • Shortest Distance',
      question: 'If A = (1, −2, −1), B = (4, 0, −3), C = (1, 2, −1) and D = (2, −4, −5), find the distance between the lines AB and CD.',
      quiz: { type: 'numeric', prompt: 'Enter the shortest distance (a fraction like 4/3 is fine):', correct: 4 / 3, tolerance: 0.01 },
      scene: {
        extent: 6,
        axes: 5,
        extraLines: [
          { from: lerp(PA, Q1B_d1, -0.6), to: lerp(PA, Q1B_d1, 1.6), colorKey: 'blue', width: 2.6 },
          { from: lerp(PC, Q1B_d2, -0.4), to: lerp(PC, Q1B_d2, 1.3), colorKey: 'green', width: 2.6 },
          { from: [7 / 3, -10 / 9, -17 / 9], to: [13 / 9, -2 / 3, -25 / 9], colorKey: 'rose', width: 2.4, dash: [5, 4], toggleId: 'perp' }
        ],
        points: [
          { point: PA, colorKey: 'blue', label: 'A' },
          { point: PB, colorKey: 'blue', label: 'B' },
          { point: PC, colorKey: 'green', label: 'C' },
          { point: PD, colorKey: 'green', label: 'D' }
        ]
      },
      toggles: [{ id: 'perp', label: 'Shortest Segment', default: true }],
      legend: [
        { color: BLUE, label: 'Line AB' },
        { color: GREEN, label: 'Line CD' },
        { color: ROSE, label: 'Shortest segment (length 4/3)' }
      ],
      steps: [
        {
          title: 'Step 1: Directions of the two lines',
          body: D(`\\overline{AB} = ${ijk(Q1B_d1)},\\qquad \\overline{CD} = ${ijk(Q1B_d2)}`)
        },
        {
          title: 'Step 2: Common normal AB × CD',
          body: D(crossTex('\\overline{AB} \\times \\overline{CD}', Q1B_d1, Q1B_d2))
            + D(`|\\overline{AB} \\times \\overline{CD}| = \\sqrt{${norm2(Q1B_n)}} = ${sqrtTex(norm2(Q1B_n))}`)
        },
        {
          title: 'Step 3: Join a point of each line',
          body: D(`\\overline{AC} = ${ijk(Q1B_w)},\\qquad \\overline{AC}\\cdot(\\overline{AB} \\times \\overline{CD}) = ${Q1B_w.map((x, i) => `${p(x)}${p(Q1B_n[i])}`).join(' + ')} = ${dot(Q1B_w, Q1B_n)}`)
        },
        {
          title: 'Step 4: Shortest distance',
          body: D(`\\text{S.D.} = \\frac{|\\overline{AC}\\cdot(\\overline{AB} \\times \\overline{CD})|}{|\\overline{AB} \\times \\overline{CD}|} = \\frac{${Math.abs(dot(Q1B_w, Q1B_n))}}{${sqrtTex(norm2(Q1B_n))}} = \\frac{4}{3}`)
        }
      ],
      answer: `Shortest distance ${tex('= \\tfrac{4}{3}')} units`,
      intuition: `<strong>Same recipe as Q1 (i):</strong> any point of each line will do for the joining vector, because only its component along the common normal ${tex('\\overline{AB} \\times \\overline{CD}')} survives the dot product.`
    },
    {
      id: 3,
      ref: 'Q2 (i)',
      section: 'Triple Product Expansions',
      shortTitle: '(a × b) × c Expansion',
      tag: 'Vector Triple Product • Proof',
      question: 'Let \\(\\bar{a}, \\bar{b}, \\bar{c}\\) be three vectors. Show that \\((\\bar{a} \\times \\bar{b}) \\times \\bar{c} = (\\bar{a}\\cdot\\bar{c})\\bar{b} - (\\bar{b}\\cdot\\bar{c})\\bar{a}\\).',
      quiz: {
        type: 'mcq',
        prompt: 'The vector (a × b) × c always lies in the plane of…',
        options: ['a and b', 'b and c', 'a and c', 'none of these in general'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Choose convenient axes',
          body: `<p>Take ${tex('\\bar{i}')} along ${tex('\\bar{a}')} and ${tex('\\bar{j}')} in the plane of ${tex('\\bar{a}')} and ${tex('\\bar{b}')}. Then</p>`
            + D('\\bar{a} = a_1\\bar{i},\\quad \\bar{b} = b_1\\bar{i} + b_2\\bar{j},\\quad \\bar{c} = c_1\\bar{i} + c_2\\bar{j} + c_3\\bar{k}')
        },
        {
          title: 'Step 2: Compute a × b',
          body: D('\\bar{a} \\times \\bar{b} = a_1\\bar{i} \\times (b_1\\bar{i} + b_2\\bar{j}) = a_1b_2\\,\\bar{k}')
        },
        {
          title: 'Step 3: Compute the left-hand side',
          body: D('(\\bar{a} \\times \\bar{b}) \\times \\bar{c} = a_1b_2\\,\\bar{k} \\times (c_1\\bar{i} + c_2\\bar{j} + c_3\\bar{k}) = a_1b_2c_1\\,\\bar{j} - a_1b_2c_2\\,\\bar{i}')
            + `<p>using ${tex('\\bar{k}\\times\\bar{i} = \\bar{j}')}, ${tex('\\bar{k}\\times\\bar{j} = -\\bar{i}')}, ${tex('\\bar{k}\\times\\bar{k} = \\bar{0}')}.</p>`
        },
        {
          title: 'Step 4: Compute the right-hand side',
          body: D('\\bar{a}\\cdot\\bar{c} = a_1c_1,\\qquad \\bar{b}\\cdot\\bar{c} = b_1c_1 + b_2c_2')
            + D('(\\bar{a}\\cdot\\bar{c})\\bar{b} - (\\bar{b}\\cdot\\bar{c})\\bar{a} = a_1c_1(b_1\\bar{i} + b_2\\bar{j}) - (b_1c_1 + b_2c_2)a_1\\bar{i} = -a_1b_2c_2\\,\\bar{i} + a_1b_2c_1\\,\\bar{j}')
        },
        {
          title: 'Step 5: Compare',
          body: `<p>Both sides equal ${tex('-a_1b_2c_2\\,\\bar{i} + a_1b_2c_1\\,\\bar{j}')}, so</p>`
            + D('(\\bar{a} \\times \\bar{b}) \\times \\bar{c} = (\\bar{a}\\cdot\\bar{c})\\bar{b} - (\\bar{b}\\cdot\\bar{c})\\bar{a}')
        }
      ],
      answer: `${tex('(\\bar{a} \\times \\bar{b}) \\times \\bar{c} = (\\bar{a}\\cdot\\bar{c})\\bar{b} - (\\bar{b}\\cdot\\bar{c})\\bar{a}')}`,
      intuition: `<strong>Where it points:</strong> ${tex('\\bar{a} \\times \\bar{b}')} is normal to the a–b plane, and crossing it with anything gives a vector perpendicular to that normal, i.e. back <em>in</em> the a–b plane. That is why the answer is a combination of ${tex('\\bar{a}')} and ${tex('\\bar{b}')} only. Choosing axes cleverly is allowed because both sides are vectors, independent of the coordinate system.`
    },
    {
      id: 4,
      ref: 'Q2 (ii)',
      section: 'Triple Product Expansions',
      shortTitle: 'a × (b × c) Expansion',
      tag: 'Vector Triple Product • Proof',
      question: 'Let \\(\\bar{a}, \\bar{b}, \\bar{c}\\) be three vectors. Show that \\(\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = (\\bar{a}\\cdot\\bar{c})\\bar{b} - (\\bar{a}\\cdot\\bar{b})\\bar{c}\\).',
      quiz: {
        type: 'mcq',
        prompt: 'The vector a × (b × c) always lies in the plane of…',
        options: ['b and c', 'a and b', 'a and c', 'none of these in general'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Reverse the outer cross product',
          body: D('\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = -(\\bar{b} \\times \\bar{c}) \\times \\bar{a}')
        },
        {
          title: 'Step 2: Apply Q2 (i) to the vectors b, c, a',
          body: `<p>Q2 (i) says ${tex('(\\bar{u} \\times \\bar{v}) \\times \\bar{w} = (\\bar{u}\\cdot\\bar{w})\\bar{v} - (\\bar{v}\\cdot\\bar{w})\\bar{u}')}. With ${tex('\\bar{u} = \\bar{b},\\ \\bar{v} = \\bar{c},\\ \\bar{w} = \\bar{a}')}:</p>`
            + D('(\\bar{b} \\times \\bar{c}) \\times \\bar{a} = (\\bar{b}\\cdot\\bar{a})\\bar{c} - (\\bar{c}\\cdot\\bar{a})\\bar{b}')
        },
        {
          title: 'Step 3: Change the sign',
          body: D('\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = (\\bar{a}\\cdot\\bar{c})\\bar{b} - (\\bar{a}\\cdot\\bar{b})\\bar{c}')
        }
      ],
      answer: `${tex('\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = (\\bar{a}\\cdot\\bar{c})\\bar{b} - (\\bar{a}\\cdot\\bar{b})\\bar{c}')}`,
      intuition: `<strong>Memory aid ("BAC − CAB"):</strong> ${tex('\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = \\bar{b}(\\bar{a}\\cdot\\bar{c}) - \\bar{c}(\\bar{a}\\cdot\\bar{b})')}. The result lies in the plane of the two vectors inside the bracket. Note ${tex('(\\bar{a} \\times \\bar{b}) \\times \\bar{c} \\neq \\bar{a} \\times (\\bar{b} \\times \\bar{c})')} in general: the cross product is not associative.`
    },
    {
      id: 5,
      ref: 'Q3',
      section: 'Planes & Triangles',
      shortTitle: 'Plane Through 3 Points',
      tag: 'Cross Product • Plane',
      question: 'Find the equation of the plane passing through the points A = (2, 3, −1), B = (4, 5, 2) and C = (3, 6, 5).',
      quiz: {
        type: 'mcq',
        prompt: 'Which is the equation of the plane?',
        options: ['3x − 9y + 4z + 25 = 0', '3x − 9y + 4z − 25 = 0', '3x + 9y + 4z − 29 = 0', '2x + 2y + 3z − 7 = 0'],
        correct: 0
      },
      scene: {
        extent: 7,
        axes: 6,
        planes: [{ normal: [3, -9, 4], origin: [3, 14 / 3, 2], size: 3.6, toggleId: 'plane' }],
        triangle: { vertices: [[2, 3, -1], [4, 5, 2], [3, 6, 5]], labels: ['A', 'B', 'C', '', '', ''] },
        vectors: [
          { from: [3, 14 / 3, 2], to: [3 + 3 * 3 / Math.sqrt(106), 14 / 3 - 9 * 3 / Math.sqrt(106), 2 + 4 * 3 / Math.sqrt(106)], colorKey: 'rose', label: 'n = AB × AC', toggleId: 'normal' }
        ]
      },
      toggles: [
        { id: 'plane', label: 'Plane', default: true },
        { id: 'normal', label: 'Normal Vector', default: true }
      ],
      legend: [
        { color: BLUE, label: 'Side AB' },
        { color: AMBER, label: 'Side CA' },
        { color: ROSE, label: 'Normal n = (3, −9, 4)' },
        { color: PURPLE, label: 'Plane 3x − 9y + 4z + 25 = 0' }
      ],
      steps: [
        {
          title: 'Step 1: Two vectors in the plane',
          body: D(`\\overline{AB} = ${ijk([2, 2, 3])},\\qquad \\overline{AC} = ${ijk([1, 3, 6])}`)
        },
        {
          title: 'Step 2: Normal n = AB × AC',
          body: D(crossTex('\\bar{n} = \\overline{AB} \\times \\overline{AC}', [2, 2, 3], [1, 3, 6]))
        },
        {
          title: 'Step 3: Point–normal form through A',
          body: D('3(x - 2) - 9(y - 3) + 4(z + 1) = 0')
            + D('3x - 9y + 4z + 25 = 0')
        },
        {
          title: 'Step 4: Check with B and C',
          body: D('B:\\ 12 - 45 + 8 + 25 = 0 \\checkmark\\qquad C:\\ 9 - 54 + 20 + 25 = 0 \\checkmark')
        }
      ],
      answer: `${tex('3x - 9y + 4z + 25 = 0')}, i.e. ${tex('\\bar{r}\\cdot(3\\bar{i} - 9\\bar{j} + 4\\bar{k}) = -25')}`,
      intuition: `<strong>Idea:</strong> two edges of triangle ABC lie in the plane, so their cross product is perpendicular to it. A normal and one point fix a plane completely.`
    },
    {
      id: 6,
      ref: 'Q4',
      section: 'Planes & Triangles',
      shortTitle: 'Altitudes Are Concurrent',
      tag: 'Dot Product • Proof',
      question: 'Show that in any triangle the altitudes are concurrent.',
      quiz: {
        type: 'mcq',
        prompt: 'Adding a · (c − b) = 0 and b · (a − c) = 0 gives…',
        options: ['c · (a − b) = 0', 'a · (b − c) = 0', 'a · b = 0', 'c · (a + b) = 0'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 7,
        axes: 6.5,
        grid: { halfSize: 7, step: 1, toggleId: 'grid' },
        triangle: { vertices: [[-2, -1, 0], [6, -1, 0], [2, 5, 0]], labels: ['A', 'B', 'C', '', '', ''] },
        extraLines: [
          { from: [-2, -1, 0], to: [46 / 13, 35 / 13, 0], colorKey: 'rose', width: 1.8, dash: [5, 4], toggleId: 'alt' },
          { from: [6, -1, 0], to: [6 / 13, 35 / 13, 0], colorKey: 'rose', width: 1.8, dash: [5, 4], toggleId: 'alt' },
          { from: [2, 5, 0], to: [2, -1, 0], colorKey: 'rose', width: 1.8, dash: [5, 4], toggleId: 'alt' }
        ],
        points: [{ point: [2, 5 / 3, 0], colorKey: 'amber', label: 'O (orthocentre)', r: 5, toggleId: 'alt' }]
      },
      toggles: [
        { id: 'alt', label: 'Altitudes', default: true },
        { id: 'grid', label: 'Grid', default: true }
      ],
      legend: [
        { color: ROSE, label: 'Altitudes AD, BE, CF' },
        { color: AMBER, label: 'Common point O' }
      ],
      steps: [
        {
          title: 'Step 1: Set the origin where two altitudes meet',
          body: `<p>Let the altitudes AD and BE meet at O, and take O as the origin. Let ${tex('\\bar{a}, \\bar{b}, \\bar{c}')} be the position vectors of A, B, C.</p>`
        },
        {
          title: 'Step 2: Write the two perpendicularity conditions',
          body: D('OA \\perp BC:\\quad \\bar{a}\\cdot(\\bar{c} - \\bar{b}) = 0 \\;\\Rightarrow\\; \\bar{a}\\cdot\\bar{c} - \\bar{a}\\cdot\\bar{b} = 0')
            + D('OB \\perp CA:\\quad \\bar{b}\\cdot(\\bar{a} - \\bar{c}) = 0 \\;\\Rightarrow\\; \\bar{a}\\cdot\\bar{b} - \\bar{b}\\cdot\\bar{c} = 0')
        },
        {
          title: 'Step 3: Add the two equations',
          body: D('\\bar{a}\\cdot\\bar{c} - \\bar{b}\\cdot\\bar{c} = 0 \\;\\Rightarrow\\; \\bar{c}\\cdot(\\bar{a} - \\bar{b}) = 0')
        },
        {
          title: 'Step 4: Conclude',
          body: `<p>${tex('\\bar{c}\\cdot(\\bar{a} - \\bar{b}) = 0')} means ${tex('OC \\perp BA')}, so the line CO is the altitude from C. All three altitudes pass through O.</p>`
        }
      ],
      answer: 'The three altitudes of any triangle meet at one point (the orthocentre).',
      intuition: `<strong>Picture:</strong> the diagram uses A(−2, −1), B(6, −1), C(2, 5), whose altitudes meet at ${tex('O(2, \\tfrac{5}{3})')}. The vector proof works for every triangle because it never uses coordinates, only the two dot-product conditions.`
    },
    {
      id: 7,
      ref: 'Q5',
      section: 'Planes & Triangles',
      shortTitle: 'Plane Through Line of Intersection',
      tag: 'Planes • Family of Planes',
      question: 'Find the vector equation of the plane passing through the intersection of the planes \\(\\bar{r}\\cdot(\\bar{i} + \\bar{j} + \\bar{k}) = 6\\) and \\(\\bar{r}\\cdot(2\\bar{i} + 3\\bar{j} + 4\\bar{k}) = -5\\) and the point (1, 1, 1).',
      quiz: {
        type: 'mcq',
        prompt: 'Which is the required plane?',
        options: ['r · (20i + 23j + 26k) = 69', 'r · (20i + 23j + 26k) = −69', 'r · (3i + 4j + 5k) = 1', 'r · (8i + 11j + 14k) = 33'],
        correct: 0
      },
      scene: {
        extent: 15,
        axes: 12,
        planes: [
          { normal: [1, 1, 1], origin: [13.5, 2, -9.5], size: 6, toggleId: 'given' },
          { normal: [2, 3, 4], origin: [13.5, 2, -9.5], size: 6, toggleId: 'given', fill: 'rgba(56,189,248,0.10)', stroke: 'rgba(56,189,248,0.45)' },
          { normal: [20, 23, 26], origin: [7.25, 1.5, -4.25], size: 9, toggleId: 'answer', fill: 'rgba(251,113,133,0.10)', stroke: 'rgba(251,113,133,0.5)' }
        ],
        extraLines: [
          { from: [7.5, 14, -15.5], to: [19.5, -10, -3.5], colorKey: 'amber', width: 2.6 }
        ],
        points: [{ point: [1, 1, 1], colorKey: 'rose', label: 'P(1,1,1)', r: 5 }]
      },
      toggles: [
        { id: 'given', label: 'Given Planes', default: true },
        { id: 'answer', label: 'Required Plane', default: true }
      ],
      legend: [
        { color: PURPLE, label: 'Plane r · (i + j + k) = 6' },
        { color: BLUE, label: 'Plane r · (2i + 3j + 4k) = −5' },
        { color: AMBER, label: 'Line of intersection' },
        { color: ROSE, label: 'Required plane through P' }
      ],
      steps: [
        {
          title: 'Step 1: Family of planes through the line of intersection',
          body: D('\\bar{r}\\cdot(\\bar{i} + \\bar{j} + \\bar{k}) - 6 + \\lambda\\big[\\bar{r}\\cdot(2\\bar{i} + 3\\bar{j} + 4\\bar{k}) + 5\\big] = 0')
            + `<p>Every point on both planes makes both brackets zero, so it lies on every member of this family.</p>`
        },
        {
          title: 'Step 2: Pass through (1, 1, 1)',
          body: D('(1 + 1 + 1) - 6 + \\lambda(2 + 3 + 4 + 5) = 0 \\;\\Rightarrow\\; -3 + 14\\lambda = 0 \\;\\Rightarrow\\; \\lambda = \\tfrac{3}{14}')
        },
        {
          title: 'Step 3: Substitute and clear fractions',
          body: D('14\\,\\bar{r}\\cdot(\\bar{i} + \\bar{j} + \\bar{k}) - 84 + 3\\,\\bar{r}\\cdot(2\\bar{i} + 3\\bar{j} + 4\\bar{k}) + 15 = 0')
            + D('\\bar{r}\\cdot(20\\bar{i} + 23\\bar{j} + 26\\bar{k}) = 69')
        },
        {
          title: 'Step 4: Check',
          body: D('(1,1,1)\\cdot(20, 23, 26) = 69 \\checkmark')
        }
      ],
      answer: `${tex('\\bar{r}\\cdot(20\\bar{i} + 23\\bar{j} + 26\\bar{k}) = 69')}`,
      intuition: `<strong>Family of planes:</strong> ${tex('\\pi_1 + \\lambda\\pi_2 = 0')} contains every plane through the common line (except ${tex('\\pi_2')} itself). One extra point fixes ${tex('\\lambda')}. In the picture the two given planes cross along the amber line, and the required plane hinges on that line until it reaches P.`
    },
    {
      id: 8,
      ref: 'Q6',
      section: 'Computing Triple Products',
      shortTitle: '|(a × b) × c| and |a × (b × c)|',
      tag: 'Vector Triple Product • Numeric',
      question: 'If \\(\\bar{a} = \\bar{i} - 2\\bar{j} + 3\\bar{k},\\ \\bar{b} = 2\\bar{i} + \\bar{j} + \\bar{k},\\ \\bar{c} = \\bar{i} + \\bar{j} + 2\\bar{k}\\), then find \\(|(\\bar{a} \\times \\bar{b}) \\times \\bar{c}|\\) and \\(|\\bar{a} \\times (\\bar{b} \\times \\bar{c})|\\).',
      quiz: { type: 'numeric', prompt: 'Enter |(a × b) × c| as a decimal (2 places):', correct: Math.sqrt(norm2(v6_t1)), tolerance: 0.02, placeholder: 'e.g. 18.71' },
      scene: {
        extent: 4,
        axes: 3.5,
        parallelogram: { a: V6.a, b: V6.b, toggleId: 'span' },
        vectors: [
          { to: V6.a, colorKey: 'blue', label: 'a' },
          { to: V6.b, colorKey: 'green', label: 'b' },
          { to: V6.c, colorKey: 'amber', label: 'c' },
          { to: scale(0.25, v6_t1), colorKey: 'rose', label: '¼(a×b)×c', toggleId: 'res' }
        ]
      },
      toggles: [
        { id: 'span', label: 'Plane of a and b', default: true },
        { id: 'res', label: '(a × b) × c (scaled)', default: true }
      ],
      legend: [
        { color: BLUE, label: 'a = (1, −2, 3)' },
        { color: GREEN, label: 'b = (2, 1, 1)' },
        { color: AMBER, label: 'c = (1, 1, 2)' },
        { color: ROSE, label: '(a × b) × c, drawn ¼ size: lies in the a–b plane' }
      ],
      steps: [
        {
          title: 'Step 1: The three dot products',
          body: D(`\\bar{a}\\cdot\\bar{c} = ${dot(V6.a, V6.c)},\\qquad \\bar{b}\\cdot\\bar{c} = ${dot(V6.b, V6.c)},\\qquad \\bar{a}\\cdot\\bar{b} = ${dot(V6.a, V6.b)}`)
        },
        {
          title: 'Step 2: (a × b) × c = (a·c)b − (b·c)a',
          body: D(`(\\bar{a} \\times \\bar{b}) \\times \\bar{c} = 5\\bar{b} - 5\\bar{a} = 5(${ijk(V6.b)}) - 5(${ijk(V6.a)}) = ${ijk(v6_t1)}`)
            + D(`|(\\bar{a} \\times \\bar{b}) \\times \\bar{c}| = \\sqrt{${norm2(v6_t1)}} = ${sqrtTex(norm2(v6_t1))}`)
        },
        {
          title: 'Step 3: a × (b × c) = (a·c)b − (a·b)c',
          body: D(`\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = 5\\bar{b} - 3\\bar{c} = 5(${ijk(V6.b)}) - 3(${ijk(V6.c)}) = ${ijk(v6_t2)}`)
            + D(`|\\bar{a} \\times (\\bar{b} \\times \\bar{c})| = \\sqrt{${norm2(v6_t2)}} = ${sqrtTex(norm2(v6_t2))}`)
        },
        {
          title: 'Step 4: Cross-check directly',
          body: D(crossTex('\\bar{a} \\times \\bar{b}', V6.a, V6.b))
            + D(crossTex('(\\bar{a} \\times \\bar{b}) \\times \\bar{c}', v6_ab, V6.c))
        }
      ],
      answer: `${tex(`|(\\bar{a} \\times \\bar{b}) \\times \\bar{c}| = ${sqrtTex(norm2(v6_t1))}`)}, ${tex(`|\\bar{a} \\times (\\bar{b} \\times \\bar{c})| = ${sqrtTex(norm2(v6_t2))}`)}`,
      intuition: `<strong>Not associative:</strong> the two triple products are different vectors with different lengths (${tex('5\\sqrt{14} \\approx 18.71')} and ${tex('3\\sqrt{6} \\approx 7.35')}). The expansion formulas avoid two full cross products.`
    },
    {
      id: 9,
      ref: 'Q7',
      section: 'Computing Triple Products',
      shortTitle: 'a × (b × c) and |(a × b) × c|',
      tag: 'Vector Triple Product • Numeric',
      question: 'If \\(\\bar{a} = \\bar{i} - 2\\bar{j} + \\bar{k},\\ \\bar{b} = 2\\bar{i} + \\bar{j} + \\bar{k},\\ \\bar{c} = \\bar{i} + 2\\bar{j} - \\bar{k}\\), find \\(\\bar{a} \\times (\\bar{b} \\times \\bar{c})\\) and \\(|(\\bar{a} \\times \\bar{b}) \\times \\bar{c}|\\).',
      quiz: { type: 'numeric', prompt: 'Enter |(a × b) × c| as a decimal (2 places):', correct: Math.sqrt(norm2(v7_t1)), tolerance: 0.02, placeholder: 'e.g. 13.19' },
      scene: {
        extent: 3.5,
        axes: 3,
        parallelogram: { a: V7.b, b: V7.c, toggleId: 'span' },
        vectors: [
          { to: V7.a, colorKey: 'blue', label: 'a' },
          { to: V7.b, colorKey: 'green', label: 'b' },
          { to: V7.c, colorKey: 'amber', label: 'c' },
          { to: scale(1 / 3, v7_t2), colorKey: 'rose', label: '⅓ a×(b×c)', toggleId: 'res' }
        ]
      },
      toggles: [
        { id: 'span', label: 'Plane of b and c', default: true },
        { id: 'res', label: 'a × (b × c) (scaled)', default: true }
      ],
      legend: [
        { color: BLUE, label: 'a = (1, −2, 1)' },
        { color: GREEN, label: 'b = (2, 1, 1)' },
        { color: AMBER, label: 'c = (1, 2, −1)' },
        { color: ROSE, label: 'a × (b × c), drawn ⅓ size: lies in the b–c plane' }
      ],
      steps: [
        {
          title: 'Step 1: The three dot products',
          body: D(`\\bar{a}\\cdot\\bar{c} = ${dot(V7.a, V7.c)},\\qquad \\bar{a}\\cdot\\bar{b} = ${dot(V7.a, V7.b)},\\qquad \\bar{b}\\cdot\\bar{c} = ${dot(V7.b, V7.c)}`)
        },
        {
          title: 'Step 2: a × (b × c) = (a·c)b − (a·b)c',
          body: D(`\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = -4\\bar{b} - \\bar{c} = -4(${ijk(V7.b)}) - (${ijk(V7.c)}) = ${ijk(v7_t2)}`)
        },
        {
          title: 'Step 3: (a × b) × c = (a·c)b − (b·c)a',
          body: D(`(\\bar{a} \\times \\bar{b}) \\times \\bar{c} = -4\\bar{b} - 3\\bar{a} = ${ijk(v7_t1)}`)
            + D(`|(\\bar{a} \\times \\bar{b}) \\times \\bar{c}| = \\sqrt{${v7_t1.map((x) => `${p(x)}^2`).join(' + ')}} = \\sqrt{${norm2(v7_t1)}}`)
        },
        {
          title: 'Step 4: Cross-check a × (b × c) directly',
          body: D(crossTex('\\bar{b} \\times \\bar{c}', V7.b, V7.c))
            + D(crossTex('\\bar{a} \\times (\\bar{b} \\times \\bar{c})', V7.a, cross(V7.b, V7.c)))
        }
      ],
      answer: `${tex(`\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = ${ijk(v7_t2)}`)}, ${tex(`|(\\bar{a} \\times \\bar{b}) \\times \\bar{c}| = \\sqrt{${norm2(v7_t1)}}`)}`,
      intuition: `<strong>Check by geometry:</strong> ${tex('\\bar{a} \\times (\\bar{b} \\times \\bar{c}) = -4\\bar{b} - \\bar{c}')} is a combination of ${tex('\\bar{b}')} and ${tex('\\bar{c}')}, so in the picture the rose arrow lies flat in the b–c parallelogram's plane.`
    },
    {
      id: 10,
      ref: 'Q8',
      section: 'Computing Triple Products',
      shortTitle: '|(a × b) × (c × d)|',
      tag: 'Cross Product • Four Vectors',
      question: 'If \\(\\bar{a} = 2\\bar{i} + \\bar{j} - 3\\bar{k},\\ \\bar{b} = \\bar{i} - 2\\bar{j} + \\bar{k},\\ \\bar{c} = -\\bar{i} + \\bar{j} - 4\\bar{k}\\) and \\(\\bar{d} = \\bar{i} + \\bar{j} + \\bar{k}\\), then compute \\(|(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d})|\\).',
      quiz: { type: 'numeric', prompt: 'Enter |(a × b) × (c × d)| as a decimal (2 places):', correct: Math.sqrt(norm2(v8_r)), tolerance: 0.02, placeholder: 'e.g. 53.39' },
      steps: [
        { title: 'Step 1: a × b', body: D(crossTex('\\bar{a} \\times \\bar{b}', V8.a, V8.b)) },
        { title: 'Step 2: c × d', body: D(crossTex('\\bar{c} \\times \\bar{d}', V8.c, V8.d)) },
        { title: 'Step 3: Cross the two results', body: D(crossTex('(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d})', v8_ab, v8_cd)) },
        {
          title: 'Step 4: Magnitude',
          body: D(`|(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d})| = \\sqrt{${v8_r.map((x) => `${p(x)}^2`).join(' + ')}} = \\sqrt{${norm2(v8_r)}} = ${sqrtTex(norm2(v8_r))}`)
        },
        {
          title: 'Step 5: Check with Q11',
          body: D('(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d}) = [\\bar{a}\\,\\bar{c}\\,\\bar{d}]\\,\\bar{b} - [\\bar{b}\\,\\bar{c}\\,\\bar{d}]\\,\\bar{a} = 13\\bar{b} - 9\\bar{a} = -5\\bar{i} - 35\\bar{j} + 40\\bar{k} \\checkmark')
        }
      ],
      answer: `${tex(`|(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d})| = \\sqrt{${norm2(v8_r)}} = ${sqrtTex(norm2(v8_r))}`)}`,
      intuition: `<strong>Geometry:</strong> ${tex('\\bar{a} \\times \\bar{b}')} is normal to the a–b plane and ${tex('\\bar{c} \\times \\bar{d}')} is normal to the c–d plane, so their cross product points along the line where those two planes meet.`
    },
    {
      id: 11,
      ref: 'Q9',
      section: 'Box Product Proofs',
      shortTitle: 'Coplanarity of Four Points',
      tag: 'Scalar Triple Product • Proof',
      question: 'If \\([\\bar{b}\\ \\bar{c}\\ \\bar{d}] + [\\bar{c}\\ \\bar{a}\\ \\bar{d}] + [\\bar{a}\\ \\bar{b}\\ \\bar{d}] = [\\bar{a}\\ \\bar{b}\\ \\bar{c}]\\), then show that the points with position vectors \\(\\bar{a}, \\bar{b}, \\bar{c}\\) and \\(\\bar{d}\\) are coplanar.',
      quiz: {
        type: 'mcq',
        prompt: 'Points with position vectors a, b, c, d are coplanar exactly when…',
        options: ['[b − a  c − a  d − a] = 0', '[a b c] = 0', 'a · (b × c) = 1', '(b − a) × (c − a) = 0'],
        correct: 0
      },
      scene: {
        extent: 1.5,
        axes: 1.4,
        planes: [{ normal: [0.3, 0.2, -1], origin: [0, 0, 0.1], size: 1.2, toggleId: 'plane' }],
        vectors: [
          { to: [1, 0, 0.4], colorKey: 'blue', label: 'A' },
          { to: [0, 1, 0.3], colorKey: 'green', label: 'B' },
          { to: [-1, -0.5, -0.3], colorKey: 'amber', label: 'C' },
          { to: [0.5, -1, 0.05], colorKey: 'rose', label: 'D' }
        ]
      },
      toggles: [{ id: 'plane', label: 'Common Plane', default: true }],
      legend: [
        { color: PURPLE, label: 'Plane containing A, B, C, D' },
        { color: BLUE, label: 'Position vectors from the origin' }
      ],
      steps: [
        {
          title: 'Step 1: Coplanarity test',
          body: `<p>A, B, C, D are coplanar exactly when the three edges from A are coplanar vectors:</p>`
            + D('[\\,\\bar{b} - \\bar{a}\\ \\ \\bar{c} - \\bar{a}\\ \\ \\bar{d} - \\bar{a}\\,] = 0')
        },
        {
          title: 'Step 2: Expand the cross product',
          body: D('(\\bar{c} - \\bar{a}) \\times (\\bar{d} - \\bar{a}) = \\bar{c} \\times \\bar{d} - \\bar{c} \\times \\bar{a} - \\bar{a} \\times \\bar{d}')
            + `<p>since ${tex('\\bar{a} \\times \\bar{a} = \\bar{0}')}.</p>`
        },
        {
          title: 'Step 3: Dot with (b − a)',
          body: D('[\\bar{b} - \\bar{a}\\ \\ \\bar{c} - \\bar{a}\\ \\ \\bar{d} - \\bar{a}] = [\\bar{b}\\,\\bar{c}\\,\\bar{d}] - [\\bar{b}\\,\\bar{c}\\,\\bar{a}] - [\\bar{b}\\,\\bar{a}\\,\\bar{d}] - [\\bar{a}\\,\\bar{c}\\,\\bar{d}]')
            + `<p>The terms ${tex('[\\bar{a}\\,\\bar{c}\\,\\bar{a}]')} and ${tex('[\\bar{a}\\,\\bar{a}\\,\\bar{d}]')} vanish because a vector is repeated.</p>`
        },
        {
          title: 'Step 4: Reorder each box product',
          body: D('[\\bar{b}\\,\\bar{c}\\,\\bar{a}] = [\\bar{a}\\,\\bar{b}\\,\\bar{c}],\\quad -[\\bar{b}\\,\\bar{a}\\,\\bar{d}] = [\\bar{a}\\,\\bar{b}\\,\\bar{d}],\\quad -[\\bar{a}\\,\\bar{c}\\,\\bar{d}] = [\\bar{c}\\,\\bar{a}\\,\\bar{d}]')
            + D('[\\bar{b} - \\bar{a}\\ \\ \\bar{c} - \\bar{a}\\ \\ \\bar{d} - \\bar{a}] = [\\bar{b}\\,\\bar{c}\\,\\bar{d}] + [\\bar{c}\\,\\bar{a}\\,\\bar{d}] + [\\bar{a}\\,\\bar{b}\\,\\bar{d}] - [\\bar{a}\\,\\bar{b}\\,\\bar{c}]')
        },
        {
          title: 'Step 5: Use the hypothesis',
          body: `<p>The given condition makes the right-hand side 0, so ${tex('[\\bar{b} - \\bar{a}\\ \\ \\bar{c} - \\bar{a}\\ \\ \\bar{d} - \\bar{a}] = 0')} and the four points are coplanar.</p>`
        }
      ],
      answer: 'The points are coplanar, because the condition is exactly ' + tex('[\\bar{b} - \\bar{a}\\ \\ \\bar{c} - \\bar{a}\\ \\ \\bar{d} - \\bar{a}] = 0') + '.',
      intuition: `<strong>Volume view:</strong> ${tex('[\\bar{b} - \\bar{a}\\ \\ \\bar{c} - \\bar{a}\\ \\ \\bar{d} - \\bar{a}]')} is the volume of the parallelepiped on the edges from A. Zero volume means the box is flat, so all four points lie in one plane.`
    },
    {
      id: 12,
      ref: 'Q10',
      section: 'Box Product Proofs',
      shortTitle: 'Tetrahedron Volume = |[a b c]| / 6',
      tag: 'Scalar Triple Product • Volume',
      question: 'Show that the volume of a tetrahedron with \\(\\bar{a}, \\bar{b}\\) and \\(\\bar{c}\\) as coterminous edges is \\(\\dfrac{1}{6}\\big|[\\bar{a}\\ \\bar{b}\\ \\bar{c}]\\big|\\).',
      quiz: { type: 'numeric', prompt: 'Apply it: for a = i, b = j, c = k, what is the tetrahedron volume?', correct: 1 / 6, tolerance: 0.002, placeholder: 'e.g. 1/6' },
      scene: {
        extent: 1.6,
        axes: 1.5,
        parallelepiped: { a: [1.2, 0, 0], b: [0.3, 1.1, 0], v: [0.2, 0.3, 1], toggleId: 'box' },
        extraLines: [
          { from: [1.2, 0, 0], to: [0.3, 1.1, 0], colorKey: 'rose', width: 2.2, toggleId: 'tet' },
          { from: [0.3, 1.1, 0], to: [0.2, 0.3, 1], colorKey: 'rose', width: 2.2, toggleId: 'tet' },
          { from: [0.2, 0.3, 1], to: [1.2, 0, 0], colorKey: 'rose', width: 2.2, toggleId: 'tet' }
        ],
        vectors: [
          { to: [1.2, 0, 0], colorKey: 'blue', label: 'a' },
          { to: [0.3, 1.1, 0], colorKey: 'green', label: 'b' },
          { to: [0.2, 0.3, 1], colorKey: 'amber', label: 'c' }
        ]
      },
      toggles: [
        { id: 'box', label: 'Parallelepiped', default: true },
        { id: 'tet', label: 'Tetrahedron Edges', default: true }
      ],
      legend: [
        { color: BLUE, label: 'a = OA' },
        { color: GREEN, label: 'b = OB' },
        { color: AMBER, label: 'c = OC' },
        { color: ROSE, label: 'Face ABC of tetrahedron OABC' }
      ],
      steps: [
        {
          title: 'Step 1: Set up the tetrahedron',
          body: `<p>Let OABC be the tetrahedron with ${tex('\\overline{OA} = \\bar{a}')}, ${tex('\\overline{OB} = \\bar{b}')}, ${tex('\\overline{OC} = \\bar{c}')}. Take triangle OAB as the base.</p>`
            + D('V = \\tfrac{1}{3}\\times(\\text{area of base})\\times(\\text{height})')
        },
        {
          title: 'Step 2: Area of the base',
          body: D('\\text{Area}(\\triangle OAB) = \\tfrac{1}{2}|\\bar{a} \\times \\bar{b}|')
        },
        {
          title: 'Step 3: Height = projection of c on the normal',
          body: `<p>${tex('\\hat{n} = \\frac{\\bar{a} \\times \\bar{b}}{|\\bar{a} \\times \\bar{b}|}')} is a unit normal to the base, so the height of C is</p>`
            + D('h = |\\bar{c}\\cdot\\hat{n}| = \\frac{|\\bar{c}\\cdot(\\bar{a} \\times \\bar{b})|}{|\\bar{a} \\times \\bar{b}|} = \\frac{|[\\bar{a}\\,\\bar{b}\\,\\bar{c}]|}{|\\bar{a} \\times \\bar{b}|}')
        },
        {
          title: 'Step 4: Multiply',
          body: D('V = \\frac{1}{3}\\cdot\\frac{1}{2}|\\bar{a} \\times \\bar{b}|\\cdot\\frac{|[\\bar{a}\\,\\bar{b}\\,\\bar{c}]|}{|\\bar{a} \\times \\bar{b}|} = \\frac{1}{6}\\big|[\\bar{a}\\,\\bar{b}\\,\\bar{c}]\\big|')
        }
      ],
      answer: `${tex('V = \\dfrac{1}{6}\\big|[\\bar{a}\\ \\bar{b}\\ \\bar{c}]\\big|')}`,
      intuition: `<strong>One sixth of the box:</strong> ${tex('|[\\bar{a}\\,\\bar{b}\\,\\bar{c}]|')} is the volume of the parallelepiped on a, b, c. Halving the base (parallelogram → triangle) and the cone factor ${tex('\\tfrac{1}{3}')} together give ${tex('\\tfrac{1}{6}')}. For the unit cube edges ${tex('\\bar{i}, \\bar{j}, \\bar{k}')} the volume is ${tex('\\tfrac{1}{6}')}.`
    },
    {
      id: 13,
      ref: 'Q11',
      section: 'Box Product Proofs',
      shortTitle: '(a × b) × (c × d) Two Ways',
      tag: 'Vector Triple Product • Proof',
      question: 'For any four vectors \\(\\bar{a}, \\bar{b}, \\bar{c}\\) and \\(\\bar{d}\\), prove that \\((\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d}) = [\\bar{a}\\ \\bar{c}\\ \\bar{d}]\\bar{b} - [\\bar{b}\\ \\bar{c}\\ \\bar{d}]\\bar{a}\\) and \\((\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d}) = [\\bar{a}\\ \\bar{b}\\ \\bar{d}]\\bar{c} - [\\bar{a}\\ \\bar{b}\\ \\bar{c}]\\bar{d}\\).',
      quiz: {
        type: 'numeric',
        prompt: 'Apply it to the vectors of Q8: what is [a c d]?',
        correct: 13,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: First form, treat c × d as one vector',
          body: `<p>Let ${tex('\\bar{m} = \\bar{c} \\times \\bar{d}')}. By Q2 (i):</p>`
            + D('(\\bar{a} \\times \\bar{b}) \\times \\bar{m} = (\\bar{a}\\cdot\\bar{m})\\bar{b} - (\\bar{b}\\cdot\\bar{m})\\bar{a}')
        },
        {
          title: 'Step 2: Recognise box products',
          body: D('\\bar{a}\\cdot(\\bar{c} \\times \\bar{d}) = [\\bar{a}\\,\\bar{c}\\,\\bar{d}],\\qquad \\bar{b}\\cdot(\\bar{c} \\times \\bar{d}) = [\\bar{b}\\,\\bar{c}\\,\\bar{d}]')
            + D('(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d}) = [\\bar{a}\\,\\bar{c}\\,\\bar{d}]\\,\\bar{b} - [\\bar{b}\\,\\bar{c}\\,\\bar{d}]\\,\\bar{a}')
        },
        {
          title: 'Step 3: Second form, treat a × b as one vector',
          body: `<p>Let ${tex('\\bar{l} = \\bar{a} \\times \\bar{b}')}. By Q2 (ii):</p>`
            + D('\\bar{l} \\times (\\bar{c} \\times \\bar{d}) = (\\bar{l}\\cdot\\bar{d})\\bar{c} - (\\bar{l}\\cdot\\bar{c})\\bar{d}')
        },
        {
          title: 'Step 4: Recognise box products again',
          body: D('(\\bar{a} \\times \\bar{b})\\cdot\\bar{d} = [\\bar{a}\\,\\bar{b}\\,\\bar{d}],\\qquad (\\bar{a} \\times \\bar{b})\\cdot\\bar{c} = [\\bar{a}\\,\\bar{b}\\,\\bar{c}]')
            + D('(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d}) = [\\bar{a}\\,\\bar{b}\\,\\bar{d}]\\,\\bar{c} - [\\bar{a}\\,\\bar{b}\\,\\bar{c}]\\,\\bar{d}')
        }
      ],
      answer: `${tex('(\\bar{a} \\times \\bar{b}) \\times (\\bar{c} \\times \\bar{d}) = [\\bar{a}\\,\\bar{c}\\,\\bar{d}]\\bar{b} - [\\bar{b}\\,\\bar{c}\\,\\bar{d}]\\bar{a} = [\\bar{a}\\,\\bar{b}\\,\\bar{d}]\\bar{c} - [\\bar{a}\\,\\bar{b}\\,\\bar{c}]\\bar{d}')}`,
      intuition: `<strong>Bonus identity:</strong> equating the two forms gives ${tex('[\\bar{b}\\,\\bar{c}\\,\\bar{d}]\\bar{a} - [\\bar{a}\\,\\bar{c}\\,\\bar{d}]\\bar{b} + [\\bar{a}\\,\\bar{b}\\,\\bar{d}]\\bar{c} - [\\bar{a}\\,\\bar{b}\\,\\bar{c}]\\bar{d} = \\bar{0}')}: any four vectors in space are linearly dependent. With the vectors of Q8, ${tex('[\\bar{a}\\,\\bar{c}\\,\\bar{d}] = 13')} and ${tex('[\\bar{b}\\,\\bar{c}\\,\\bar{d}] = 9')}.`
    }
  ]
};
