/**
 * Exact matrix helpers for worked solutions: rational arithmetic, 3×3 determinants,
 * adjugates, recorded row operations, and LaTeX formatting.
 * Module data uses these so displayed matrices always follow from the stated operations.
 */

const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

/** A rational number { n, d } in lowest terms with d > 0. Accepts integers, "p/q" strings or rationals. */
export function rat(n, d = 1) {
  if (typeof n === 'object') return n;
  if (typeof n === 'string') {
    const [p, q = '1'] = n.split('/');
    return rat(Number(p), Number(q));
  }
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error(`Invalid rational ${n}/${d}`);
  const g = gcd(n, d);
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g + 0, d: (s * d) / g }; // + 0 turns -0 into 0
}

export const radd = (a, b) => rat(a.n * b.d + b.n * a.d, a.d * b.d);
export const rmul = (a, b) => rat(a.n * b.n, a.d * b.d);
export const rdiv = (a, b) => rat(a.n * b.d, a.d * b.n);
export const rneg = (a) => rat(-a.n, a.d);
export const isZero = (a) => a.n === 0;
export const ratValue = (a) => a.n / a.d;

/** LaTeX for a rational: 3, -2, \tfrac{1}{3}, -\tfrac{8}{3}. */
export function ratTex(a) {
  const r = rat(a);
  if (r.d === 1) return String(r.n);
  return `${r.n < 0 ? '-' : ''}\\tfrac{${Math.abs(r.n)}}{${r.d}}`;
}

/** Determinant of a 3×3 integer matrix. */
export function det3(m) {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  );
}

/** Matrix of cofactors of a 3×3 matrix. */
export function cofactors3(m) {
  return [0, 1, 2].map((i) => [0, 1, 2].map((j) => {
    const r = [0, 1, 2].filter((k) => k !== i);
    const c = [0, 1, 2].filter((k) => k !== j);
    const minor = m[r[0]][c[0]] * m[r[1]][c[1]] - m[r[0]][c[1]] * m[r[1]][c[0]];
    return ((i + j) % 2 === 0 ? 1 : -1) * minor + 0; // + 0 turns -0 into 0
  }));
}

/** Adjugate (transpose of the cofactor matrix) of a 3×3 matrix. */
export function adjugate3(m) {
  const c = cofactors3(m);
  return [0, 1, 2].map((i) => [0, 1, 2].map((j) => c[j][i]));
}

/** Replace column `col` of A with the vector b (Cramer's rule numerators). */
export function replaceColumn(A, col, b) {
  return A.map((row, i) => row.map((v, j) => (j === col ? b[i] : v)));
}

/** Product of a matrix and a column vector (integers). */
export function mulVec(A, x) {
  return A.map((row) => row.reduce((s, v, j) => s + v * x[j], 0));
}

/**
 * Row operations, rows numbered from 1:
 *   { swap: [i, j] }                 Rᵢ ↔ Rⱼ
 *   { row: i, scale: k }             Rᵢ → k·Rᵢ        (k may be "1/3")
 *   { row: i, add: [k, j] }          Rᵢ → Rᵢ + k·Rⱼ
 *   { row: i, self: a, add: [k, j] } Rᵢ → a·Rᵢ + k·Rⱼ (fraction-free elimination)
 */
export function applyRowOp(M, op) {
  const out = M.map((r) => r.slice());
  if (op.swap) {
    const [i, j] = op.swap.map((x) => x - 1);
    [out[i], out[j]] = [out[j], out[i]];
    return out;
  }
  const i = op.row - 1;
  if (op.scale !== undefined) {
    const k = rat(op.scale);
    out[i] = out[i].map((v) => rmul(v, k));
    return out;
  }
  if (op.add) {
    const a = rat(op.self ?? 1);
    const k = rat(op.add[0]);
    const j = op.add[1] - 1;
    out[i] = out[i].map((v, c) => radd(rmul(a, v), rmul(k, M[j][c])));
    return out;
  }
  throw new Error(`Unknown row operation ${JSON.stringify(op)}`);
}

/** Augmented matrix [A | b] as rationals. */
export function augment(A, b) {
  return A.map((row, i) => [...row, b[i]].map((v) => rat(v)));
}

/**
 * Apply stages of row operations (each stage a list applied in order).
 * Returns one { ops, matrix } record per stage, matrix being the result after that stage.
 */
export function reduceStages(M, stages) {
  let cur = M;
  return stages.map((ops) => {
    ops.forEach((op) => { cur = applyRowOp(cur, op); });
    return { ops, matrix: cur };
  });
}

/** LaTeX label for a row operation, e.g. R_2 \to R_2 - 2R_1. */
export function rowOpTex(op) {
  if (op.swap) return `R_{${op.swap[0]}} \\leftrightarrow R_{${op.swap[1]}}`;
  const R = `R_{${op.row}}`;
  if (op.scale !== undefined) {
    const k = rat(op.scale);
    if (k.n === -1 && k.d === 1) return `${R} \\to -${R}`;
    if (k.n === 1) return `${R} \\to \\tfrac{1}{${k.d}}${R}`;
    if (k.n === -1) return `${R} \\to -\\tfrac{1}{${k.d}}${R}`;
    return `${R} \\to ${ratTex(k)}${R}`;
  }
  const a = rat(op.self ?? 1);
  const k = rat(op.add[0]);
  const coef = (r) => (r.n === 1 && r.d === 1 ? '' : ratTex(r));
  const left = a.n === 1 && a.d === 1 ? R : `${ratTex(a)}${R}`;
  const sign = k.n < 0 ? '-' : '+';
  return `${R} \\to ${left} ${sign} ${coef(rat(Math.abs(k.n), k.d))}R_{${op.add[1]}}`;
}

/** LaTeX for a matrix of numbers/rationals. `bar` draws a divider before that column (augmented form). */
export function matrixTex(M, { bar = null, delim = 'bracket' } = {}) {
  const cols = M[0].length;
  const spec = Array.from({ length: cols }, (_, c) => (bar !== null && c === bar ? '|r' : 'r')).join('');
  const body = M.map((row) => row.map((v) => ratTex(v)).join(' & ')).join(' \\\\ ');
  const [l, r] = delim === 'vert' ? ['\\left|', '\\right|'] : ['\\left[', '\\right]'];
  return `${l}\\begin{array}{${spec}} ${body} \\end{array}${r}`;
}
