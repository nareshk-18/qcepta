import { tex } from '../../core/math.js';
import {
  det3, cofactors3, adjugate3, replaceColumn, mulVec, augment, reduceStages,
  rowOpTex, matrixTex, ratTex, rat
} from '../../core/matrix.js';

/** Determinant (vertical bars) from rows of LaTeX strings. */
const V = (rows) => `\\begin{vmatrix} ${rows.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{vmatrix}`;
const D = (expr) => tex(expr, true);

/** LaTeX for a 3-equation linear system written as aligned equations. */
function systemTex(A, b) {
  const vars = ['x', 'y', 'z'];
  const term = (c, v, first) => {
    if (c === 0) return '';
    const sign = c < 0 ? '-' : first ? '' : '+';
    const mag = Math.abs(c) === 1 ? '' : Math.abs(c);
    return `${first ? sign : ` ${sign} `}${mag}${v}`;
  };
  return A.map((row, i) => {
    let lhs = '';
    row.forEach((c, j) => { const t = term(c, vars[j], lhs === ''); lhs += t; });
    return `${lhs} = ${b[i]}`;
  }).join(',\\quad ');
}

const vec = (v) => matrixTex(v.map((x) => [x]));

/** Build a 3D plane-intersection scene for a 3x3 linear system Ax = b. */
function systemPlanesScene(A, b, { point, line, extent = 4 } = {}) {
  const styles = [
    { fill: 'rgba(167,139,250,0.16)', stroke: 'rgba(167,139,250,0.65)' },
    { fill: 'rgba(56,189,248,0.14)', stroke: 'rgba(56,189,248,0.65)' },
    { fill: 'rgba(52,211,153,0.14)', stroke: 'rgba(52,211,153,0.65)' }
  ];
  const planes = A.map((row, i) => {
    const n2 = row[0] ** 2 + row[1] ** 2 + row[2] ** 2 || 1;
    const k = b[i] / n2;
    return {
      normal: row,
      origin: [row[0] * k, row[1] * k, row[2] * k],
      size: extent * 0.65,
      ...styles[i],
      toggleId: `p${i + 1}`
    };
  });
  return {
    extent,
    axes: extent * 0.85,
    grid: { halfSize: extent * 0.85, step: 1, toggleId: 'grid' },
    planes,
    ...(line ? { extraLines: [{ from: line[0], to: line[1], colorKey: 'amber', width: 3 }] } : {}),
    ...(point ? { points: [{ point: point.coords, colorKey: 'rose', r: 5, label: point.label }] } : {})
  };
}

const planeToggles = [
  { id: 'p1', label: 'Plane 1', default: true },
  { id: 'p2', label: 'Plane 2', default: true },
  { id: 'p3', label: 'Plane 3', default: true },
  { id: 'grid', label: 'XY Grid', default: false }
];

const planeLegend = (statusLabel) => [
  { color: '#a78bfa', label: 'Equation 1' },
  { color: '#38bdf8', label: 'Equation 2' },
  { color: '#34d399', label: 'Equation 3' },
  { color: '#fb7185', label: statusLabel }
];

/**
 * Steps for "solve by Cramer's rule, matrix inversion and Gauss–Jordan" (unique solution).
 * `stages`: [{ note, ops: [rowOp, …] }] reducing [A | B] to [I | X].
 */
function threeMethodSteps(A, b, stages) {
  const delta = det3(A);
  const dets = [0, 1, 2].map((c) => det3(replaceColumn(A, c, b)));
  const sol = dets.map((d) => rat(d, delta));
  const adj = adjugate3(A);
  const adjB = mulVec(adj, b);
  const steps = [];
  let n = 1;

  steps.push({
    group: "Method 1: Cramer's Rule",
    title: `Step ${n++}: Write the system as AX = B and find Δ = det A`,
    body: D(`A = ${matrixTex(A)},\\quad X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix},\\quad B = ${vec(b)}`)
      + D(`\\Delta = ${matrixTex(A, { delim: 'vert' })} = ${delta} \\neq 0`)
      + `<p>Since ${tex('\\Delta \\neq 0')}, the system has a unique solution.</p>`
  });
  steps.push({
    group: "Method 1: Cramer's Rule",
    title: `Step ${n++}: Replace each column of A by B`,
    body: ['1', '2', '3'].map((k, c) => D(`\\Delta_${k} = ${matrixTex(replaceColumn(A, c, b), { delim: 'vert' })} = ${dets[c]}`)).join('')
  });
  steps.push({
    group: "Method 1: Cramer's Rule",
    title: `Step ${n++}: Apply Cramer's rule`,
    body: D(`x = \\frac{\\Delta_1}{\\Delta} = \\frac{${dets[0]}}{${delta}} = ${ratTex(sol[0])},\\quad y = \\frac{\\Delta_2}{\\Delta} = \\frac{${dets[1]}}{${delta}} = ${ratTex(sol[1])},\\quad z = \\frac{\\Delta_3}{\\Delta} = \\frac{${dets[2]}}{${delta}} = ${ratTex(sol[2])}`)
  });

  steps.push({
    group: 'Method 2: Matrix Inversion',
    title: `Step ${n++}: Cofactors of A and the adjoint`,
    body: D(`\\text{Cofactor matrix} = ${matrixTex(cofactors3(A))}`)
      + D(`\\operatorname{adj} A = (\\text{cofactor matrix})^{T} = ${matrixTex(adj)}`)
  });
  steps.push({
    group: 'Method 2: Matrix Inversion',
    title: `Step ${n++}: X = A⁻¹B = (1/det A)·(adj A)·B`,
    body: D(`A^{-1} = \\frac{1}{${delta}}${matrixTex(adj)}`)
      + D(`X = \\frac{1}{${delta}}${matrixTex(adj)}${vec(b)} = \\frac{1}{${delta}}${vec(adjB)} = ${vec(sol)}`)
  });

  const recorded = reduceStages(augment(A, b), stages.map((s) => s.ops));
  steps.push({
    group: 'Method 3: Gauss–Jordan',
    title: `Step ${n++}: Write the augmented matrix [A | B]`,
    body: D(matrixTex(augment(A, b), { bar: 3 }))
  });
  recorded.forEach((r, i) => {
    steps.push({
      group: 'Method 3: Gauss–Jordan',
      title: `Step ${n++}: ${stages[i].note}`,
      body: `<p>${tex(r.ops.map(rowOpTex).join(',\\quad '))}</p>` + D(matrixTex(r.matrix, { bar: 3 }))
    });
  });
  steps.push({
    group: 'Method 3: Gauss–Jordan',
    title: `Step ${n++}: Read off the solution`,
    body: `<p>The coefficient part is now the identity matrix, so the last column is the solution:</p>`
      + D(`x = ${ratTex(sol[0])},\\quad y = ${ratTex(sol[1])},\\quad z = ${ratTex(sol[2])}`)
      + `<p>All three methods agree.</p>`
  });
  return steps;
}

/** Steps that row-reduce [A | B] (no grouping), returning step objects starting at number `start`. */
function reductionSteps(A, b, stages, start = 1) {
  let n = start;
  const steps = [{
    title: `Step ${n++}: Write the augmented matrix [A | B]`,
    body: D(matrixTex(augment(A, b), { bar: 3 }))
  }];
  reduceStages(augment(A, b), stages.map((s) => s.ops)).forEach((r, i) => {
    steps.push({
      title: `Step ${n++}: ${stages[i].note}`,
      body: `<p>${tex(r.ops.map(rowOpTex).join(',\\quad '))}</p>` + D(matrixTex(r.matrix, { bar: 3 }))
    });
  });
  return steps;
}

/** The six systems of Q10, with Gauss–Jordan stages chosen to keep the arithmetic in integers where possible. */
const SYSTEMS = {
  i: {
    A: [[3, 4, 5], [2, -1, 8], [5, -2, 7]], b: [18, 13, 20], sol: '(3, 1, 1)',
    options: ['(3, 1, 1)', '(1, 3, 1)', '(1, 1, 3)', '(3, −1, 1)'],
    stages: [
      { note: 'Get a leading 1 in row 1', ops: [{ row: 1, add: [-1, 2] }] },
      { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-2, 1] }, { row: 3, add: [-5, 1] }] },
      { note: 'Clear column 2 in row 3 (fraction-free), then scale', ops: [{ row: 3, self: 11, add: [-27, 2] }, { row: 3, scale: '-1/136' }] },
      { note: 'Clear column 3 above the pivot, then scale row 2', ops: [{ row: 1, add: [3, 3] }, { row: 2, add: [-14, 3] }, { row: 2, scale: '-1/11' }] },
      { note: 'Clear column 2 in row 1', ops: [{ row: 1, add: [-5, 2] }] }
    ]
  },
  ii: {
    A: [[1, 1, 1], [2, 5, 7], [2, 1, -1]], b: [9, 52, 0], sol: '(1, 3, 5)',
    options: ['(1, 3, 5)', '(5, 3, 1)', '(1, 5, 3)', '(3, 1, 5)'],
    stages: [
      { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-2, 1] }, { row: 3, add: [-2, 1] }] },
      { note: 'Swap rows 2 and 3 to get a simple pivot', ops: [{ swap: [2, 3] }, { row: 2, scale: -1 }] },
      { note: 'Clear column 2 above and below the pivot', ops: [{ row: 1, add: [-1, 2] }, { row: 3, add: [-3, 2] }] },
      { note: 'Scale row 3, then clear column 3', ops: [{ row: 3, scale: '-1/4' }, { row: 1, add: [2, 3] }, { row: 2, add: [-3, 3] }] }
    ]
  },
  iii: {
    A: [[2, -1, 3], [1, 1, 1], [1, -1, 1]], b: [9, 6, 2], sol: '(1, 2, 3)',
    options: ['(1, 2, 3)', '(3, 2, 1)', '(2, 1, 3)', '(1, −2, 3)'],
    stages: [
      { note: 'Bring a leading 1 to the top', ops: [{ swap: [1, 2] }] },
      { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-2, 1] }, { row: 3, add: [-1, 1] }] },
      { note: 'Swap rows 2 and 3 and scale the new row 2', ops: [{ swap: [2, 3] }, { row: 2, scale: '-1/2' }] },
      { note: 'Clear column 2 above and below the pivot', ops: [{ row: 1, add: [-1, 2] }, { row: 3, add: [3, 2] }] },
      { note: 'Clear column 3 in row 1', ops: [{ row: 1, add: [-1, 3] }] }
    ]
  },
  iv: {
    A: [[1, -1, 3], [4, 2, -1], [-1, 3, 1]], b: [5, 0, 5], sol: '(0, 1, 2)',
    options: ['(0, 1, 2)', '(1, 0, 2)', '(0, 2, 1)', '(2, 1, 0)'],
    stages: [
      { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-4, 1] }, { row: 3, add: [1, 1] }] },
      { note: 'Swap rows 2 and 3 and scale the new row 2', ops: [{ swap: [2, 3] }, { row: 2, scale: '1/2' }] },
      { note: 'Clear column 2 above and below the pivot', ops: [{ row: 1, add: [1, 2] }, { row: 3, add: [-6, 2] }] },
      { note: 'Scale row 3, then clear column 3', ops: [{ row: 3, scale: '-1/25' }, { row: 1, add: [-5, 3] }, { row: 2, add: [-2, 3] }] }
    ]
  },
  v: {
    A: [[1, 1, 1], [2, 2, 3], [1, 4, 9]], b: [1, 6, 3], sol: '(7, −10, 4)',
    options: ['(7, −10, 4)', '(−7, 10, 4)', '(7, 10, −4)', '(4, −10, 7)'],
    stages: [
      { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-2, 1] }, { row: 3, add: [-1, 1] }] },
      { note: 'Swap rows 2 and 3 (row 2 has no y-term)', ops: [{ swap: [2, 3] }] },
      { note: 'Clear column 2 in row 1 (fraction-free)', ops: [{ row: 1, self: 3, add: [-1, 2] }] },
      { note: 'Clear column 3 using row 3', ops: [{ row: 1, add: [5, 3] }, { row: 2, add: [-8, 3] }] },
      { note: 'Scale rows 1 and 2', ops: [{ row: 1, scale: '1/3' }, { row: 2, scale: '1/3' }] }
    ]
  },
  vi: {
    A: [[2, -1, 3], [-1, 2, 1], [3, 1, -4]], b: [8, 4, 0], sol: '(2, 2, 2)',
    options: ['(2, 2, 2)', '(2, −2, 2)', '(1, 2, 3)', '(−2, 2, 2)'],
    stages: [
      { note: 'Bring row 2 to the top and make its pivot 1', ops: [{ swap: [1, 2] }, { row: 1, scale: -1 }] },
      { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-2, 1] }, { row: 3, add: [-3, 1] }] },
      { note: 'Clear column 2 in row 3 (fraction-free), then scale', ops: [{ row: 3, self: 3, add: [-7, 2] }, { row: 3, scale: '-1/38' }] },
      { note: 'Clear column 3 above the pivot, then scale row 2', ops: [{ row: 1, add: [1, 3] }, { row: 2, add: [-5, 3] }, { row: 2, scale: '1/3' }] },
      { note: 'Clear column 2 in row 1', ops: [{ row: 1, add: [2, 2] }] }
    ]
  }
};

/** Exported for tests/matrices.test.mjs. */
export { SYSTEMS };

const romans = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];

const systemQuestions = romans.map((r, idx) => {
  const s = SYSTEMS[r];
  const delta = det3(s.A);
  const solCoords = [0, 1, 2].map((c) => det3(replaceColumn(s.A, c, s.b)) / delta);
  const maxCoord = Math.max(3, ...solCoords.map((v) => Math.ceil(Math.abs(v)) + 1));
  return {
    id: 10 + idx,
    ref: `Q10 (${r})`,
    section: 'Solving Linear Systems',
    shortTitle: `Three Methods: System (${r})`,
    tag: "Cramer • Inverse • Gauss–Jordan",
    question: `Solve by Cramer's rule, matrix inversion and the Gauss–Jordan method: \\(${systemTex(s.A, s.b)}\\).`,
    scene: systemPlanesScene(s.A, s.b, {
      point: { coords: solCoords, label: `(${solCoords.join(',')})` },
      extent: maxCoord
    }),
    concept: {
      title: "How Cramer's Rule & Matrix Inversion Are Derived",
      why: `Instead of memorizing ${tex('x = \\Delta_1 / \\Delta')}, view ${tex('AX = B')} as a linear combination of columns: ${tex('x\\vec{c}_1 + y\\vec{c}_2 + z\\vec{c}_3 = B')}.`,
      formulaWhy: `Why does replacing column 1 of ${tex('A')} with ${tex('B')} give ${tex('x\\Delta')}? Because determinants are linear in each column and vanish when two columns match:`,
      derivationSteps: [
        `Replace ${tex('\\vec{c}_1')} by ${tex('B = x\\vec{c}_1 + y\\vec{c}_2 + z\\vec{c}_3')} inside ${tex('\\Delta_1 = \\det[B\\;\\vec{c}_2\\;\\vec{c}_3]')}.`,
        `Split by linearity: ${tex('x\\det[\\vec{c}_1\\;\\vec{c}_2\\;\\vec{c}_3] + y\\det[\\vec{c}_2\\;\\vec{c}_2\\;\\vec{c}_3] + z\\det[\\vec{c}_3\\;\\vec{c}_2\\;\\vec{c}_3]')}.`,
        `The ${tex('y')} and ${tex('z')} determinants have repeated columns, so they are ${tex('0')}, leaving ${tex('\\Delta_1 = x\\Delta \\implies x = \\Delta_1/\\Delta')}.`
      ]
    },
    conceptVisual: {
      type: 'matrix-grid',
      title: "Why Replacing Column 1 Isolates x (Cramer's Rule)",
      stages: [
        {
          label: 'Original Δ = det(A)',
          badge: `Δ = ${delta}`,
          tone: 'blue',
          determinant: true,
          rows: s.A.map((row) => row.map((v) => String(v))),
          highlightCols: [0],
          note: 'Column 1 is c₁.'
        },
        {
          label: 'Replace C₁ with B',
          badge: `Δ₁ = ${det3(replaceColumn(s.A, 0, s.b))}`,
          tone: 'amber',
          determinant: true,
          rows: replaceColumn(s.A, 0, s.b).map((row) => row.map((v) => String(v))),
          highlightCols: [0],
          note: 'Since B = x·c₁ + y·c₂ + z·c₃, the y and z parts vanish, leaving Δ₁ = x·Δ.'
        }
      ]
    },
    legend: planeLegend(`Unique Intersection (${solCoords.join(', ')})`),
    toggles: planeToggles,
    quiz: {
      type: 'mcq',
      prompt: 'What is the solution (x, y, z)?',
      options: s.options,
      correct: 0
    },
    steps: threeMethodSteps(s.A, s.b, s.stages),
    answer: `${tex(`(x, y, z) = ${s.sol.replace(/−/g, '-')}`)}`,
    intuition: r === 'vi'
      ? `<strong>Same system, another question:</strong> Q12 (iii) asks whether this system is consistent. Because ${tex(`\\Delta = ${delta} \\neq 0`)}, the rank of A is 3 and the solution found here is the only one.`
      : `<strong>Why three methods agree:</strong> Cramer's rule and ${tex('A^{-1} = \\frac{\\operatorname{adj} A}{\\det A}')} both rest on the same cofactors, while Gauss–Jordan reaches ${tex('[I \\mid X]')} by row operations. With ${tex(`\\Delta = ${delta} \\neq 0`)} there is exactly one solution, so every method must land on it. <em>Quick check:</em> substitute ${tex(s.sol.replace(/−/g, '-'))} back into all three equations.`
  };
});

export const MODULE_DATA = {
  id: 'matrices',
  title: 'Matrices Lab',
  subtitle: 'Determinants & Linear Systems',
  questions: [
    {
      id: 1,
      ref: 'Q1',
      section: 'Determinant Proofs',
      shortTitle: 'A⁻¹ = adj A / det A',
      tag: 'Inverse • Proof',
      question: 'If \\(A = \\begin{bmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{bmatrix}\\) is a non-singular matrix, then show that A is invertible and \\(A^{-1} = \\dfrac{\\operatorname{adj} A}{\\det A}\\).',
      concept: {
        title: 'Why the Adjoint Is Transposed & Why A⁻¹ = adj(A)/det(A)',
        why: `To invert ${tex('A')}, we need a matrix ${tex('M')} such that ${tex('A M = I')}. Expanding ${tex('\\det A')} along row ${tex('i')} multiplies row ${tex('i')} by its own cofactors to give ${tex('\\det A')}, while multiplying row ${tex('i')} by a different row's cofactors gives ${tex('0')}.`,
        formulaWhy: `Transposing the cofactor matrix puts row ${tex('i')}'s cofactors into column ${tex('i')} of ${tex('\\operatorname{adj} A')}, so matrix multiplication ${tex('A \\cdot \\operatorname{adj} A')} lines up every row with its own cofactors on the diagonal:`,
        derivationSteps: [
          `Diagonal entry ${tex('(i, i)')}: row ${tex('i')} × row ${tex('i')} cofactors = ${tex('\\det A')}.`,
          `Off-diagonal entry ${tex('(i, j)')}: row ${tex('i')} × row ${tex('j')} cofactors = determinant with two equal rows = ${tex('0')}.`,
          `Therefore ${tex('A(\\operatorname{adj} A) = (\\det A)I')}; dividing by ${tex('\\det A \\neq 0')} gives ${tex('A^{-1} = \\frac{\\operatorname{adj} A}{\\det A}')}.`
        ]
      },
      conceptVisual: {
        type: 'matrix-grid',
        title: 'How A · adj(A) Produces (det A)·I',
        stages: [
          {
            label: 'A (Row 1)',
            badge: 'Elements',
            tone: 'blue',
            rows: [['a₁', 'b₁', 'c₁'], ['a₂', 'b₂', 'c₂'], ['a₃', 'b₃', 'c₃']],
            highlightRows: [0],
            note: 'Row 1 of A pairs with columns of adj(A).'
          },
          {
            label: 'adj(A) = Cofactorsᵀ',
            badge: 'Transposed!',
            tone: 'green',
            rows: [['A₁', 'A₂', 'A₃'], ['B₁', 'B₂', 'B₃'], ['C₁', 'C₂', 'C₃']],
            highlightCols: [0],
            note: 'Column 1 holds Row 1 cofactors → gives det A; Columns 2, 3 give 0.'
          },
          {
            label: 'Product A·adj(A)',
            badge: '(det A)·I',
            tone: 'amber',
            rows: [['det A', '0', '0'], ['0', 'det A', '0'], ['0', '0', 'det A']],
            highlightRows: [0],
            note: 'Only the diagonal survives; off-diagonals are 0.'
          }
        ]
      },
      quiz: {
        type: 'mcq',
        prompt: 'What is the product A · (adj A)?',
        options: ['(det A) · I', 'I', 'adj A', 'The zero matrix'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Write down adj A',
          why: 'Transposing the cofactor matrix places row i cofactors into column i so A·adj(A) pairs matching rows.',
          body: `<p>Let ${tex('A_i, B_i, C_i')} be the cofactors of ${tex('a_i, b_i, c_i')}. The adjoint is the transpose of the cofactor matrix:</p>`
            + D('\\operatorname{adj} A = \\begin{bmatrix} A_1 & A_2 & A_3 \\\\ B_1 & B_2 & B_3 \\\\ C_1 & C_2 & C_3 \\end{bmatrix}')
        },
        {
          title: 'Step 2: Multiply A by adj A',
          body: D('A\\,(\\operatorname{adj} A) = \\begin{bmatrix} a_1A_1 + b_1B_1 + c_1C_1 & a_1A_2 + b_1B_2 + c_1C_2 & a_1A_3 + b_1B_3 + c_1C_3 \\\\ a_2A_1 + b_2B_1 + c_2C_1 & a_2A_2 + b_2B_2 + c_2C_2 & a_2A_3 + b_2B_3 + c_2C_3 \\\\ a_3A_1 + b_3B_1 + c_3C_1 & a_3A_2 + b_3B_2 + c_3C_2 & a_3A_3 + b_3B_3 + c_3C_3 \\end{bmatrix}')
        },
        {
          title: 'Step 3: Use the two cofactor facts',
          body: `<p>A row times its <em>own</em> cofactors is the expansion of ${tex('\\det A')}: ${tex('a_1A_1 + b_1B_1 + c_1C_1 = \\det A')}.</p>`
            + `<p>A row times the cofactors of a <em>different</em> row is a determinant with two equal rows, so it is 0: ${tex('a_1A_2 + b_1B_2 + c_1C_2 = 0')}.</p>`
            + D('A\\,(\\operatorname{adj} A) = \\begin{bmatrix} \\det A & 0 & 0 \\\\ 0 & \\det A & 0 \\\\ 0 & 0 & \\det A \\end{bmatrix} = (\\det A)\\, I')
        },
        {
          title: 'Step 4: The same holds for (adj A) A',
          body: `<p>Expanding by columns instead of rows gives ${tex('(\\operatorname{adj} A)\\, A = (\\det A)\\, I')}.</p>`
        },
        {
          title: 'Step 5: Divide by det A ≠ 0',
          body: `<p>A is non-singular, so ${tex('\\det A \\neq 0')} and we may divide:</p>`
            + D('A\\left(\\frac{\\operatorname{adj} A}{\\det A}\\right) = I = \\left(\\frac{\\operatorname{adj} A}{\\det A}\\right) A')
            + `<p>So ${tex('B = \\frac{\\operatorname{adj} A}{\\det A}')} satisfies ${tex('AB = BA = I')}: A is invertible and B is its inverse.</p>`
        }
      ],
      answer: `${tex('A^{-1} = \\dfrac{\\operatorname{adj} A}{\\det A}')}, which exists exactly when ${tex('\\det A \\neq 0')}`,
      intuition: `<strong>Key idea:</strong> ${tex('A\\,(\\operatorname{adj} A)')} is almost the identity: it is ${tex('\\det A')} times it. Dividing by ${tex('\\det A')} finishes the job, which is why a matrix with ${tex('\\det A = 0')} has no inverse.`
    },
    {
      id: 2,
      ref: 'Q2',
      section: 'Determinant Proofs',
      shortTitle: 'Cyclic Sums = 2 × Cyclic',
      tag: 'Determinant • Column Operations',
      question: `Show that \\(${V([['b+c', 'c+a', 'a+b'], ['c+a', 'a+b', 'b+c'], ['a+b', 'b+c', 'c+a']])} = 2${V([['a', 'b', 'c'], ['b', 'c', 'a'], ['c', 'a', 'b']])}\\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Check the identity: evaluate the left-hand determinant when a = 1, b = 2, c = 3.',
        correct: -36,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: C₁ → C₁ + C₂ + C₃',
          body: `<p>Each entry of the new first column is ${tex('2(a+b+c)')}:</p>`
            + D(`\\Delta = ${V([['2(a+b+c)', 'c+a', 'a+b'], ['2(a+b+c)', 'a+b', 'b+c'], ['2(a+b+c)', 'b+c', 'c+a']])} = 2${V([['a+b+c', 'c+a', 'a+b'], ['a+b+c', 'a+b', 'b+c'], ['a+b+c', 'b+c', 'c+a']])}`)
        },
        {
          title: 'Step 2: C₂ → C₂ − C₁, C₃ → C₃ − C₁',
          body: D(`\\Delta = 2${V([['a+b+c', '-b', '-c'], ['a+b+c', '-c', '-a'], ['a+b+c', '-a', '-b']])} = 2${V([['a+b+c', 'b', 'c'], ['a+b+c', 'c', 'a'], ['a+b+c', 'a', 'b']])}`)
            + `<p>We took ${tex('-1')} out of C₂ and out of C₃; ${tex('(-1)(-1) = 1')}.</p>`
        },
        {
          title: 'Step 3: C₁ → C₁ − C₂ − C₃',
          body: D(`\\Delta = 2${V([['a', 'b', 'c'], ['b', 'c', 'a'], ['c', 'a', 'b']])}`)
        }
      ],
      answer: `${tex(`${V([['b+c', 'c+a', 'a+b'], ['c+a', 'a+b', 'b+c'], ['a+b', 'b+c', 'c+a']])} = 2${V([['a', 'b', 'c'], ['b', 'c', 'a'], ['c', 'a', 'b']])}`)}`,
      intuition: `<strong>Pattern:</strong> every row of the left determinant contains each of a, b, c twice, so adding the columns exposes the factor ${tex('2(a+b+c)')}. Subtracting columns then peels the sums back apart into the plain cyclic determinant.`
    },
    {
      id: 3,
      ref: 'Q3',
      section: 'Determinant Proofs',
      shortTitle: 'Split Column ⇒ abc = −1',
      tag: 'Determinant • Splitting',
      question: `If \\(${V([['a', 'a^2', '1+a^3'], ['b', 'b^2', '1+b^3'], ['c', 'c^2', '1+c^3']])} = 0\\) and \\(${V([['a', 'a^2', '1'], ['b', 'b^2', '1'], ['c', 'c^2', '1']])} \\neq 0\\), then show that abc = −1.`,
      quiz: {
        type: 'numeric',
        prompt: 'Enter the value of abc:',
        correct: -1,
        tolerance: 0.001
      },
      steps: [
        {
          title: 'Step 1: Split along the third column',
          body: D(`0 = ${V([['a', 'a^2', '1'], ['b', 'b^2', '1'], ['c', 'c^2', '1']])} + ${V([['a', 'a^2', 'a^3'], ['b', 'b^2', 'b^3'], ['c', 'c^2', 'c^3']])}`)
        },
        {
          title: 'Step 2: Take a, b, c out of the rows of the second determinant',
          body: D(`${V([['a', 'a^2', 'a^3'], ['b', 'b^2', 'b^3'], ['c', 'c^2', 'c^3']])} = abc${V([['1', 'a', 'a^2'], ['1', 'b', 'b^2'], ['1', 'c', 'c^2']])}`)
        },
        {
          title: 'Step 3: Rearrange the first determinant',
          body: `<p>Two column swaps (C₃ ↔ C₂, then C₂ ↔ C₁) move the column of 1s to the front; each swap changes the sign, so the sign is unchanged overall:</p>`
            + D(`${V([['a', 'a^2', '1'], ['b', 'b^2', '1'], ['c', 'c^2', '1']])} = ${V([['1', 'a', 'a^2'], ['1', 'b', 'b^2'], ['1', 'c', 'c^2']])}`)
        },
        {
          title: 'Step 4: Factor and conclude',
          body: D(`0 = (1 + abc)${V([['1', 'a', 'a^2'], ['1', 'b', 'b^2'], ['1', 'c', 'c^2']])}`)
            + `<p>The determinant is the given non-zero one, so ${tex('1 + abc = 0')}, that is ${tex('abc = -1')}.</p>`
        }
      ],
      answer: `${tex('abc = -1')}`,
      intuition: `<strong>Why the second condition matters:</strong> the first equation only says ${tex('(1 + abc)\\cdot\\Delta = 0')}. Knowing ${tex('\\Delta \\neq 0')} (a, b, c distinct) forces the other factor to vanish.`
    },
    {
      id: 4,
      ref: 'Q4',
      section: 'Determinant Proofs',
      shortTitle: 'Square of a Cyclic Determinant',
      tag: 'Determinant • Product Rule',
      question: `Show that \\(${V([['a', 'b', 'c'], ['b', 'c', 'a'], ['c', 'a', 'b']])}^2 = ${V([['2bc-a^2', 'c^2', 'b^2'], ['c^2', '2ac-b^2', 'a^2'], ['b^2', 'a^2', '2ab-c^2']])} = (a^3+b^3+c^3-3abc)^2\\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Check the identity: evaluate the middle determinant when a = 1, b = 2, c = 3.',
        correct: 324,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Evaluate Δ = |a b c; b c a; c a b|',
          body: D(`\\Delta = a(cb - a^2) - b(b^2 - ac) + c(ab - c^2) = 3abc - a^3 - b^3 - c^3`)
            + `<p>So ${tex('\\Delta = -(a^3+b^3+c^3-3abc)')} and therefore ${tex('\\Delta^2 = (a^3+b^3+c^3-3abc)^2')}. This proves the outer equality.</p>`
        },
        {
          title: 'Step 2: Write Δ a second way',
          body: `<p>Swap C₂ and C₃ of Δ (sign changes), then take ${tex('-1')} out of C₁ (sign changes back):</p>`
            + D(`\\Delta = -${V([['a', 'c', 'b'], ['b', 'a', 'c'], ['c', 'b', 'a']])} = ${V([['-a', 'c', 'b'], ['-b', 'a', 'c'], ['-c', 'b', 'a']])}`)
        },
        {
          title: 'Step 3: Multiply row-by-row',
          body: D(`\\Delta^2 = ${V([['a', 'b', 'c'], ['b', 'c', 'a'], ['c', 'a', 'b']])}${V([['-a', 'c', 'b'], ['-b', 'a', 'c'], ['-c', 'b', 'a']])}`)
            + `<p>Entry (i, j) of the product is row i of the first times row j of the second. For example entry (1, 1) is ${tex('a(-a) + b(c) + c(b) = 2bc - a^2')} and entry (1, 2) is ${tex('a(-b) + b(a) + c(c) = c^2')}.</p>`
        },
        {
          title: 'Step 4: Collect all nine entries',
          body: D(`\\Delta^2 = ${V([['2bc-a^2', 'c^2', 'b^2'], ['c^2', '2ac-b^2', 'a^2'], ['b^2', 'a^2', '2ab-c^2']])}`)
        }
      ],
      answer: `${tex(`\\Delta^2 = ${V([['2bc-a^2', 'c^2', 'b^2'], ['c^2', '2ac-b^2', 'a^2'], ['b^2', 'a^2', '2ab-c^2']])} = (a^3+b^3+c^3-3abc)^2`)}`,
      intuition: `<strong>Product rule:</strong> ${tex('\\det(PQ) = \\det P \\cdot \\det Q')}, and determinants may be multiplied row-by-row because ${tex('\\det Q^{T} = \\det Q')}. Choosing the second copy of Δ cleverly makes every product entry collapse to a neat square.`
    },
    {
      id: 5,
      ref: 'Q5',
      section: 'Determinant Proofs',
      shortTitle: '|1 a² a³| Factorisation',
      tag: 'Determinant • Factor Theorem',
      question: `Show that \\(${V([['1', 'a^2', 'a^3'], ['1', 'b^2', 'b^3'], ['1', 'c^2', 'c^3']])} = (a-b)(b-c)(c-a)(ab+bc+ca)\\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Check the identity: evaluate the determinant when a = 1, b = 2, c = 3.',
        correct: 22,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: R₁ → R₁ − R₂, R₂ → R₂ − R₃',
          body: D(`\\Delta = ${V([['0', 'a^2-b^2', 'a^3-b^3'], ['0', 'b^2-c^2', 'b^3-c^3'], ['1', 'c^2', 'c^3']])}`)
        },
        {
          title: 'Step 2: Take out (a − b) and (b − c)',
          body: D(`\\Delta = (a-b)(b-c)${V([['0', 'a+b', 'a^2+ab+b^2'], ['0', 'b+c', 'b^2+bc+c^2'], ['1', 'c^2', 'c^3']])}`)
        },
        {
          title: 'Step 3: Expand along C₁',
          body: D(`\\Delta = (a-b)(b-c)\\big[(a+b)(b^2+bc+c^2) - (b+c)(a^2+ab+b^2)\\big]`)
        },
        {
          title: 'Step 4: Simplify the bracket',
          body: D(`(a+b)(b^2+bc+c^2) - (b+c)(a^2+ab+b^2) = ac^2 + bc^2 - a^2b - a^2c`)
            + D(`= ac(c-a) + b(c^2-a^2) = (c-a)(ab+bc+ca)`)
        }
      ],
      answer: `${tex('(a-b)(b-c)(c-a)(ab+bc+ca)')}`,
      intuition: `<strong>Factor theorem view:</strong> if ${tex('a = b')} two rows coincide and the determinant vanishes, so ${tex('(a-b)')} is a factor; likewise ${tex('(b-c)')} and ${tex('(c-a)')}. The determinant has degree 5, so the leftover factor has degree 2 and is symmetric: ${tex('ab+bc+ca')}.`
    },
    {
      id: 6,
      ref: 'Q6',
      section: 'Determinant Proofs',
      shortTitle: '= (a + b + c)³',
      tag: 'Determinant • Row Operations',
      question: `Show that \\(${V([['a-b-c', '2a', '2a'], ['2b', 'b-c-a', '2b'], ['2c', '2c', 'c-a-b']])} = (a+b+c)^3\\).`,
      concept: {
        title: 'Why Row/Column Operations Beat Brute-Force Expansion',
        why: `Expanding a 3×3 determinant with ${tex('a, b, c')} directly produces 18+ messy terms. Instead, notice every column sums to ${tex('(a+b+c)')}. Adding rows into ${tex('R_1')} preserves the determinant while factoring out ${tex('(a+b+c)')} immediately.`,
        formulaWhy: `Adding a multiple of one row to another (${tex('R_1 \\to R_1 + R_2 + R_3')}) never changes a determinant's value, and subtracting columns (${tex('C_2 - C_1, C_3 - C_1')}) creates zeros so only the main diagonal remains.`,
        derivationSteps: [
          `Check column sums: ${tex('(a-b-c)+2b+2c = a+b+c')} in every column.`,
          `Factor ${tex('(a+b+c)')} from ${tex('R_1')} to leave ${tex('[1, 1, 1]')}.`,
          `Subtract ${tex('C_1')} from ${tex('C_2, C_3')} to turn the determinant lower-triangular.`
        ]
      },
      conceptVisual: {
        type: 'matrix-grid',
        title: 'Visualizing the Determinant Collapse',
        stages: [
          {
            label: '1. Original',
            badge: 'Col sum = a+b+c',
            tone: 'blue',
            determinant: true,
            rows: [['a−b−c', '2a', '2a'], ['2b', 'b−c−a', '2b'], ['2c', '2c', 'c−a−b']],
            highlightRows: [0],
            note: 'Add R₂ + R₃ into R₁.'
          },
          {
            label: '2. Factor (a+b+c)',
            badge: 'R₁ = [1, 1, 1]',
            tone: 'green',
            determinant: true,
            rows: [['1', '1', '1'], ['2b', 'b−c−a', '2b'], ['2c', '2c', 'c−a−b']],
            highlightRows: [0],
            note: 'Subtract C₁ from C₂ and C₃ to make zeros.'
          },
          {
            label: '3. Lower Triangular',
            badge: 'Multiply diagonal',
            tone: 'amber',
            determinant: true,
            rows: [['1', '0', '0'], ['2b', '−(a+b+c)', '0'], ['2c', '0', '−(a+b+c)']],
            highlightCols: [1, 2],
            note: 'Product of diagonal = (a+b+c)² · (a+b+c) = (a+b+c)³.'
          }
        ]
      },
      quiz: {
        type: 'numeric',
        prompt: 'Check the identity: evaluate the determinant when a = 1, b = 2, c = 3.',
        correct: 216,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: R₁ → R₁ + R₂ + R₃',
          body: `<p>Every entry of the new first row is ${tex('a+b+c')}:</p>`
            + D(`\\Delta = (a+b+c)${V([['1', '1', '1'], ['2b', 'b-c-a', '2b'], ['2c', '2c', 'c-a-b']])}`)
        },
        {
          title: 'Step 2: C₂ → C₂ − C₁, C₃ → C₃ − C₁',
          body: D(`\\Delta = (a+b+c)${V([['1', '0', '0'], ['2b', '-(a+b+c)', '0'], ['2c', '0', '-(a+b+c)']])}`)
        },
        {
          title: 'Step 3: Expand (lower-triangular)',
          body: D(`\\Delta = (a+b+c)\\cdot 1 \\cdot \\big(-(a+b+c)\\big)\\big(-(a+b+c)\\big) = (a+b+c)^3`)
        }
      ],
      answer: `${tex('(a+b+c)^3')}`,
      intuition: `<strong>Spot the row sum:</strong> each column adds up to ${tex('a+b+c')}, so adding all rows into one row creates a row of identical entries. After that, column subtraction leaves a triangular determinant: just multiply the diagonal.`
    },
    {
      id: 7,
      ref: 'Q7',
      section: 'Determinant Proofs',
      shortTitle: '= 2(a + b + c)³',
      tag: 'Determinant • Column Operations',
      question: `Show that \\(${V([['a+b+2c', 'a', 'b'], ['c', 'b+c+2a', 'b'], ['c', 'a', 'c+a+2b']])} = 2(a+b+c)^3\\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Check the identity: evaluate the determinant when a = 1, b = 2, c = 3.',
        correct: 432,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: C₁ → C₁ + C₂ + C₃',
          body: `<p>Each row now starts with ${tex('2(a+b+c)')}:</p>`
            + D(`\\Delta = 2(a+b+c)${V([['1', 'a', 'b'], ['1', 'b+c+2a', 'b'], ['1', 'a', 'c+a+2b']])}`)
        },
        {
          title: 'Step 2: R₂ → R₂ − R₁, R₃ → R₃ − R₁',
          body: D(`\\Delta = 2(a+b+c)${V([['1', 'a', 'b'], ['0', 'a+b+c', '0'], ['0', '0', 'a+b+c']])}`)
        },
        {
          title: 'Step 3: Expand (upper-triangular)',
          body: D(`\\Delta = 2(a+b+c)\\cdot 1\\cdot (a+b+c)(a+b+c) = 2(a+b+c)^3`)
        }
      ],
      answer: `${tex('2(a+b+c)^3')}`,
      intuition: `<strong>Same trick, other direction:</strong> here every <em>row</em> sums to ${tex('2(a+b+c)')}, so it is the columns we add. One subtraction per row then makes the matrix triangular.`
    },
    {
      id: 8,
      ref: 'Q8',
      section: 'Determinant Proofs',
      shortTitle: '= a³ + b³ + c³ − 3abc',
      tag: 'Determinant • Row Operations',
      question: `Show that \\(${V([['b+c', 'c+a', 'a+b'], ['a+b', 'b+c', 'c+a'], ['a', 'b', 'c']])} = a^3+b^3+c^3-3abc\\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Check the identity: evaluate the determinant when a = 1, b = 2, c = 3.',
        correct: 18,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: R₁ → R₁ + R₃',
          body: `<p>Every entry of row 1 becomes ${tex('a+b+c')}:</p>`
            + D(`\\Delta = (a+b+c)${V([['1', '1', '1'], ['a+b', 'b+c', 'c+a'], ['a', 'b', 'c']])}`)
        },
        {
          title: 'Step 2: C₂ → C₂ − C₁, C₃ → C₃ − C₁',
          body: D(`\\Delta = (a+b+c)${V([['1', '0', '0'], ['a+b', 'c-a', 'c-b'], ['a', 'b-a', 'c-a']])}`)
        },
        {
          title: 'Step 3: Expand along R₁',
          body: D(`\\Delta = (a+b+c)\\big[(c-a)^2 - (c-b)(b-a)\\big] = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)`)
        },
        {
          title: 'Step 4: Recognise the standard factorisation',
          body: D(`(a+b+c)(a^2+b^2+c^2-ab-bc-ca) = a^3+b^3+c^3-3abc`)
        }
      ],
      answer: `${tex('a^3+b^3+c^3-3abc')}`,
      intuition: `<strong>Connection:</strong> this is the same value (up to sign) as the cyclic determinant ${tex('|a\\;b\\;c;\\;b\\;c\\;a;\\;c\\;a\\;b|')} from Q4. Expanding ${tex('(c-a)^2 - (c-b)(b-a)')} carefully is the only real work.`
    },
    {
      id: 9,
      ref: 'Q9',
      section: 'Determinant Proofs',
      shortTitle: '|a b c; a² b² c²; a³ b³ c³|',
      tag: 'Determinant • Vandermonde',
      question: `Show that \\(${V([['a', 'b', 'c'], ['a^2', 'b^2', 'c^2'], ['a^3', 'b^3', 'c^3']])} = abc(a-b)(b-c)(c-a)\\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Check the identity: evaluate the determinant when a = 1, b = 2, c = 3.',
        correct: 12,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Take a, b, c out of C₁, C₂, C₃',
          body: D(`\\Delta = abc${V([['1', '1', '1'], ['a', 'b', 'c'], ['a^2', 'b^2', 'c^2']])}`)
        },
        {
          title: 'Step 2: C₁ → C₁ − C₂, C₂ → C₂ − C₃',
          body: D(`\\Delta = abc${V([['0', '0', '1'], ['a-b', 'b-c', 'c'], ['a^2-b^2', 'b^2-c^2', 'c^2']])} = abc(a-b)(b-c)${V([['0', '0', '1'], ['1', '1', 'c'], ['a+b', 'b+c', 'c^2']])}`)
        },
        {
          title: 'Step 3: Expand along R₁',
          body: D(`\\Delta = abc(a-b)(b-c)\\big[(b+c) - (a+b)\\big] = abc(a-b)(b-c)(c-a)`)
        }
      ],
      answer: `${tex('abc(a-b)(b-c)(c-a)')}`,
      intuition: `<strong>Vandermonde:</strong> after removing abc this is the classic ${tex('|1\\;1\\;1;\\;a\\;b\\;c;\\;a^2\\;b^2\\;c^2| = (a-b)(b-c)(c-a)')}. It vanishes whenever two of a, b, c are equal, exactly as the factors predict.`
    },
    ...systemQuestions,
    {
      id: 16,
      ref: 'Q11 (i)',
      section: 'Consistency & Rank',
      shortTitle: 'Gauss–Jordan: No Solution',
      tag: 'Gauss–Jordan • Inconsistent',
      question: 'By using the Gauss–Jordan method, show that the system \\(2x + 4y - z = 0,\\quad x + 2y + 2z = 5,\\quad 3x + 6y - 7z = 2\\) has no solution.',
      scene: systemPlanesScene([[2, 4, -1], [1, 2, 2], [3, 6, -7]], [0, 5, 2], { extent: 4 }),
      legend: planeLegend('No common intersection (Prism gap)'),
      toggles: planeToggles,
      quiz: {
        type: 'mcq',
        prompt: 'What does the reduced matrix tell you about this system?',
        options: ['No solution (inconsistent)', 'A unique solution', 'Infinitely many solutions', 'Only the zero solution'],
        correct: 0
      },
      steps: [
        ...reductionSteps([[2, 4, -1], [1, 2, 2], [3, 6, -7]], [0, 5, 2], [
          { note: 'Bring a leading 1 to the top', ops: [{ swap: [1, 2] }] },
          { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-2, 1] }, { row: 3, add: [-3, 1] }] },
          { note: 'Scale rows 2 and 3', ops: [{ row: 2, scale: '-1/5' }, { row: 3, scale: '-1/13' }] },
          { note: 'Eliminate z from rows 1 and 3', ops: [{ row: 1, add: [-2, 2] }, { row: 3, add: [-1, 2] }] }
        ]),
        {
          title: 'Step 6: Interpret the last row',
          body: `<p>Row 3 now reads ${tex('0x + 0y + 0z = -1')}, i.e. ${tex('0 = -1')}, which is impossible.</p>`
            + `<p>Equivalently, rows 2 and 3 before the last step said ${tex('z = 2')} and ${tex('z = 1')} at the same time.</p>`
        }
      ],
      answer: 'The system is inconsistent: it has <strong>no solution</strong>.',
      intuition: `<strong>Geometry:</strong> the first two columns are proportional (y-coefficients are twice the x-coefficients), so ${tex('\\det A = 0')}. The three planes do not share a common point, and Gauss–Jordan exposes this as a contradictory row ${tex('[\\,0\\;0\\;0 \\mid k\\,]')} with ${tex('k \\neq 0')}.`
    },
    {
      id: 17,
      ref: 'Q12 (i)',
      section: 'Consistency & Rank',
      shortTitle: 'Consistency (i): Inconsistent',
      tag: 'Rank • Consistency',
      question: 'Examine whether the system \\(2x + 6y = -11,\\quad 6x + 20y - 6z = -3,\\quad 6y - 18z = -1\\) is consistent or inconsistent. If consistent, find the complete solution.',
      scene: systemPlanesScene([[2, 6, 0], [6, 20, -6], [0, 6, -18]], [-11, -3, -1], { extent: 4 }),
      legend: planeLegend('Inconsistent (No common point)'),
      toggles: planeToggles,
      quiz: {
        type: 'mcq',
        prompt: 'Is the system consistent?',
        options: ['Inconsistent (no solution)', 'Consistent with a unique solution', 'Consistent with infinitely many solutions', 'Consistent only when z = 0'],
        correct: 0
      },
      steps: [
        ...reductionSteps([[2, 6, 0], [6, 20, -6], [0, 6, -18]], [-11, -3, -1], [
          { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-3, 1] }] },
          { note: 'Clear column 2 in row 3', ops: [{ row: 3, add: [-3, 2] }] }
        ]),
        {
          title: 'Step 4: Compare ranks',
          body: `<p>The coefficient part has two non-zero rows, so ${tex('\\rho(A) = 2')}. The augmented matrix keeps the row ${tex('[\\,0\\;0\\;0 \\mid -91\\,]')}, so ${tex('\\rho([A \\mid B]) = 3')}.</p>`
            + D('\\rho(A) = 2 \\neq 3 = \\rho([A \\mid B])')
        }
      ],
      answer: `${tex('\\rho(A) \\neq \\rho([A \\mid B])')}: the system is <strong>inconsistent</strong> (no solution).`,
      intuition: `<strong>Rank test:</strong> a system is consistent exactly when ${tex('\\rho(A) = \\rho([A \\mid B])')}. Here row 3 of A is a combination of rows 1 and 2, but the right-hand side does not follow the same combination.`
    },
    {
      id: 18,
      ref: 'Q12 (ii), (iv)',
      section: 'Consistency & Rank',
      shortTitle: 'Consistency (ii): Infinite',
      tag: 'Rank • Consistency',
      question: 'Examine whether the system \\(x + y + z = 3,\\quad 2x + 2y - z = 3,\\quad x + y - z = 1\\) is consistent or inconsistent. If consistent, find the complete solution.',
      scene: systemPlanesScene([[1, 1, 1], [2, 2, -1], [1, 1, -1]], [3, 3, 1], {
        line: [[-1, 3, 1], [3, -1, 1]],
        extent: 4
      }),
      legend: [
        { color: '#a78bfa', label: 'Equation 1' },
        { color: '#38bdf8', label: 'Equation 2' },
        { color: '#34d399', label: 'Equation 3' },
        { color: '#fbbf24', label: 'Line of solutions (2−k, k, 1)' }
      ],
      toggles: planeToggles,
      quiz: {
        type: 'mcq',
        prompt: 'Which describes the complete solution?',
        options: ['x = 2 − k, y = k, z = 1 (k any real)', 'x = 1, y = 1, z = 1 only', 'No solution', 'x = k, y = k, z = 3 − 2k'],
        correct: 0
      },
      steps: [
        ...reductionSteps([[1, 1, 1], [2, 2, -1], [1, 1, -1]], [3, 3, 1], [
          { note: 'Clear column 1 below the pivot', ops: [{ row: 2, add: [-2, 1] }, { row: 3, add: [-1, 1] }] },
          { note: 'Scale rows 2 and 3', ops: [{ row: 2, scale: '-1/3' }, { row: 3, scale: '-1/2' }] },
          { note: 'Eliminate z from rows 1 and 3', ops: [{ row: 1, add: [-1, 2] }, { row: 3, add: [-1, 2] }] }
        ]),
        {
          title: 'Step 5: Compare ranks',
          body: D('\\rho(A) = \\rho([A \\mid B]) = 2 < 3 = \\text{number of unknowns}')
            + `<p>The system is consistent with infinitely many solutions: one unknown is free.</p>`
        },
        {
          title: 'Step 6: Write the complete solution',
          body: `<p>The reduced rows say ${tex('x + y = 2')} and ${tex('z = 1')}. Let ${tex('y = k')}:</p>`
            + D('x = 2 - k,\\quad y = k,\\quad z = 1,\\qquad k \\in \\mathbb{R}')
        }
      ],
      answer: `Consistent with infinitely many solutions: ${tex('x = 2 - k,\\ y = k,\\ z = 1\\ (k \\in \\mathbb{R})')}`,
      intuition: `<strong>Note:</strong> the PDF lists this system twice, as 12 (ii) and 12 (iv), so it appears here once. Geometrically the three planes meet in a line: every point ${tex('(2-k,\\,k,\\,1)')} lies on all three.`
    },
    {
      id: 19,
      ref: 'Q12 (iii)',
      section: 'Consistency & Rank',
      shortTitle: 'Consistency (iii): Unique',
      tag: 'Rank • Consistency',
      question: 'Examine whether the system \\(2x - y + 3z = 8,\\quad -x + 2y + z = 4,\\quad 3x + y - 4z = 0\\) is consistent or inconsistent. If consistent, find the complete solution.',
      scene: systemPlanesScene(SYSTEMS.vi.A, SYSTEMS.vi.b, {
        point: { coords: [2, 2, 2], label: '(2, 2, 2)' },
        extent: 4
      }),
      legend: planeLegend('Unique Intersection (2, 2, 2)'),
      toggles: planeToggles,
      quiz: {
        type: 'mcq',
        prompt: 'Which describes the system?',
        options: ['Consistent, unique solution (2, 2, 2)', 'Consistent, infinitely many solutions', 'Inconsistent', 'Consistent, unique solution (2, −2, 2)'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Check det A',
          body: D(`\\det A = ${matrixTex(SYSTEMS.vi.A, { delim: 'vert' })} = ${det3(SYSTEMS.vi.A)} \\neq 0`)
            + `<p>So ${tex('\\rho(A) = \\rho([A \\mid B]) = 3')}: the system is consistent with a unique solution.</p>`
        },
        ...reductionSteps(SYSTEMS.vi.A, SYSTEMS.vi.b, SYSTEMS.vi.stages, 2),
        {
          title: `Step ${3 + SYSTEMS.vi.stages.length}: Read off the solution`,
          body: D('x = 2,\\quad y = 2,\\quad z = 2')
        }
      ],
      answer: `Consistent, with the unique solution ${tex('x = y = z = 2')}`,
      intuition: `<strong>Same system as Q10 (vi):</strong> there it is solved three ways. A non-zero determinant is the fastest consistency test: full rank means exactly one solution.`
    }
  ]
};

// Reveal the 3 planes one by one across the first 3 steps on Q10–Q12
MODULE_DATA.questions.forEach((q) => {
  if (q.scene && q.steps.length >= 3) {
    q.steps[0] = { ...q.steps[0], layers: { p1: true, p2: false, p3: false } };
    q.steps[1] = { ...q.steps[1], layers: { p2: true } };
    q.steps[2] = { ...q.steps[2], layers: { p3: true } };
  }
});
