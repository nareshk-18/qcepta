import { tex } from '../../core/math.js';

const R = String.raw;
const D = (expr) => tex(expr, true);
const T = (expr) => tex(expr);

const S1 = 'Implicit & Algebraic (Q1–Q5)';
const S2 = 'Inverse Trig & Parametric (Q6–Q10)';
const S3 = 'Logarithmic Differentiation (Q11–Q13)';

/** Build a locked 2D curve + tangent-line + Rise/Run slope triangle scene. */
function curveScene(fn, df, { minX, maxX, extent = 3, x0 = 0.5, steps = 48, extraCurve, hSecant = null } = {}) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = minX + (i / steps) * (maxX - minX);
    const y = fn(x);
    if (Number.isFinite(y) && Math.abs(y) <= extent * 1.15) pts.push([x, y]);
  }
  const y0 = fn(x0);
  const m = df(x0);
  const lines2d = Number.isFinite(y0) && Number.isFinite(m)
    ? [{ a: m, b: -1, c: y0 - m * x0, colorKey: 'rose', width: 2, dash: [5, 4], toggleId: 'tangent', label: `m=${m.toFixed(2)}` }]
    : [];
  const extraLines = [];
  const points = Number.isFinite(y0)
    ? [{ point: [x0, y0, 0], colorKey: 'amber', label: `(${x0.toFixed(1)}, ${y0.toFixed(2)})` }]
    : [];

  // Rise / Run slope triangle at (x0, y0)
  if (Number.isFinite(y0) && Number.isFinite(m)) {
    const dx = Math.max(0.2, extent * 0.18);
    const dy = m * dx;
    if (Math.abs(dy) <= extent * 1.1) {
      extraLines.push(
        { from: [x0, y0, 0], to: [x0 + dx, y0, 0], colorKey: 'green', width: 2, toggleId: 'tangent' },
        { from: [x0 + dx, y0, 0], to: [x0 + dx, y0 + dy, 0], colorKey: 'amber', width: 2, toggleId: 'tangent' }
      );
      points.push({ point: [x0 + dx, y0 + dy * 0.5, 0], colorKey: 'amber', r: 0.1, label: `Δy=${dy.toFixed(2)}`, toggleId: 'tangent' });
    }
  }

  // Optional Secant -> Tangent visualization when hSecant > 0
  if (hSecant !== null && hSecant > 0 && Number.isFinite(y0)) {
    const x1 = x0 + hSecant;
    const y1 = fn(x1);
    if (Number.isFinite(y1)) {
      const mSec = (y1 - y0) / hSecant;
      lines2d.push({ a: mSec, b: -1, c: y0 - mSec * x0, colorKey: 'green', width: 2.2, toggleId: 'tangent', label: `sec=${mSec.toFixed(2)}` });
      points.push({ point: [x1, y1, 0], colorKey: 'green', r: 4, label: `x₀+h`, toggleId: 'tangent' });
    }
  }

  const curves2d = [{ points: pts, colorKey: 'blue', width: 2.5 }];
  if (extraCurve) curves2d.push(extraCurve);

  return {
    view: 'xy',
    extent,
    axes: extent * 0.9,
    grid: { halfSize: extent * 0.9, step: extent >= 4 ? 1 : 0.5, toggleId: 'grid' },
    curves2d,
    lines2d,
    extraLines,
    points
  };
}

const curveToggles = [
  { id: 'tangent', label: 'Tangent Line', default: true },
  { id: 'grid', label: 'XY Grid', default: true }
];

const curveLegend = (fnLabel) => [
  { color: '#38bdf8', label: fnLabel },
  { color: '#fb7185', label: 'Tangent (dy/dx)' },
  { color: '#fbbf24', label: 'Point of Tangency' }
];

/** Create a movable x0 tangent-point sandbox for a 2D curve question. */
function curveSandbox(fn, df, opts, baseSteps, baseAnswer) {
  const sMin = opts.sMin ?? opts.minX;
  const sMax = opts.sMax ?? opts.maxX;
  const sStep = opts.sStep ?? 0.2;
  const def = opts.x0 ?? 0.5;
  return {
    params: [{ id: 'x0', label: 'Point x₀', min: sMin, max: sMax, step: sStep, default: def }],
    compute: ({ x0 }) => {
      const y0 = fn(x0);
      const m = df(x0);
      const valid = Number.isFinite(y0) && Number.isFinite(m);
      const readout = valid
        ? `At ${T(`x_0 = ${x0.toFixed(2)}`)}, ${T(`y_0 = ${y0.toFixed(3)}`)} and slope ${T(`\\frac{dy}{dx} = ${m.toFixed(3)}`)}.`
        : `Slope is undefined at ${T(`x_0 = ${x0.toFixed(2)}`)}.`;
      return {
        scene: curveScene(fn, df, { ...opts, x0 }),
        steps: [
          ...baseSteps,
          { title: 'Live Tangent Readout', body: readout }
        ],
        answer: valid ? `${baseAnswer} &nbsp;|&nbsp; At x₀=${x0.toFixed(2)}: dy/dx ≈ ${m.toFixed(3)}` : baseAnswer
      };
    }
  };
}

export const MODULE_DATA = {
  id: 'differentiation',
  title: 'Differentiation Lab',
  subtitle: 'Implicit, Logarithmic & Inverse Trig Derivatives',
  questions: [
    {
      id: 1,
      ref: 'Q1',
      section: S1,
      shortTitle: '√(1−x²) + √(1−y²) = a(x−y)',
      tag: 'Implicit • Trig Sub',
      question: R`If \(\sqrt{1 - x^2} + \sqrt{1 - y^2} = a(x - y)\), then show that \(\frac{dy}{dx} = \sqrt{\frac{1 - y^2}{1 - x^2}}\).`,
      concept: {
        title: 'Why Trigonometric Substitution & Inverse-Sine Derivative',
        why: `Differentiating ${T(R`\sqrt{1-x^2} + \sqrt{1-y^2} = a(x-y)`)} directly keeps the arbitrary constant ${T('a')} coupled to ${T('x')} and ${T('y')}. Recognizing ${T(R`\sqrt{1-x^2}`)} as the adjacent side of a unit-hypotenuse right triangle lets us convert the square roots into clean trig ratios, isolate ${T('a')}, and make ${T('a')} vanish upon differentiation.`,
        formulaWhy: `Why does ${T(R`\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1-x^2}}`)}? It comes directly from the right triangle for ${T(R`x = \sin\alpha`)}:`,
        derivationSteps: [
          `Set ${T(R`x = \sin\alpha`)} so ${T(R`\frac{dx}{d\alpha} = \cos\alpha`)}.`,
          `From the unit right triangle, ${T(R`\cos\alpha = \sqrt{1 - \sin^2\alpha} = \sqrt{1 - x^2}`)}.`,
          `Invert the rate: ${T(R`\frac{d\alpha}{dx} = \frac{1}{dx/d\alpha} = \frac{1}{\sqrt{1-x^2}}`)}.`
        ]
      },
      conceptVisual: {
        type: 'stack',
        blocks: [
          {
            type: 'diagram',
            title: 'Right Triangle Behind x = sin α',
            svg: `<svg viewBox="0 0 320 155" width="320" height="155" role="img" aria-label="Right triangle with hypotenuse 1, opposite x, adjacent sqrt(1-x^2), angle alpha">
              <polygon points="45,125 255,125 255,30" fill="rgba(56,189,248,0.10)" stroke="var(--blue)" stroke-width="2.2"/>
              <polyline points="241,125 241,111 255,111" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
              <path d="M 88,125 A 43,43 0 0 0 84,107" fill="none" stroke="var(--amber)" stroke-width="2.2"/>
              <text x="95" y="114" fill="var(--amber)" font-size="13" font-weight="700">α</text>
              <text x="135" y="68" fill="var(--blue)" font-size="13" font-weight="700">1 (hypotenuse)</text>
              <text x="262" y="82" fill="var(--rose)" font-size="13" font-weight="700">x</text>
              <text x="115" y="144" fill="var(--green)" font-size="13" font-weight="700">√(1 − x²) = cos α</text>
            </svg>`,
            callouts: [
              { label: 'Why x = sin α?', detail: 'Turns √(1 − x²) into cos α — no square root!', color: 'green' },
              { label: 'Why a vanishes', detail: 'Isolates α − β = 2 cot⁻¹(a) = constant.', color: 'amber' }
            ]
          },
          {
            type: 'flow',
            title: 'Strategy Flow',
            nodes: [
              { title: '1. Eliminate Roots', expr: D(R`\sqrt{1-x^2} \;\to\; \cos\alpha`), via: 'x = sin α, y = sin β', tone: 'blue' },
              { title: '2. Isolate Constant a', expr: D(R`\cot\tfrac{\alpha-\beta}{2} = a \;\Rightarrow\; \sin^{-1}x - \sin^{-1}y = 2\cot^{-1}a`), via: 'Sum-to-product', tone: 'green' },
              { title: '3. Differentiate', expr: D(R`\frac{1}{\sqrt{1-x^2}} - \frac{1}{\sqrt{1-y^2}}\frac{dy}{dx} = 0`), note: 'Constant 2 cot⁻¹(a) has derivative 0', tone: 'amber' }
            ]
          }
        ]
      },
      scene: curveScene((x) => Math.sin(Math.asin(x) - 0.5), (x) => Math.sqrt((1 - Math.sin(Math.asin(x) - 0.5) ** 2) / (1 - x * x)), { minX: -0.95, maxX: 0.95, extent: 1.5, x0: 0.4 }),
      legend: curveLegend('Implicit curve (sin⁻¹x − sin⁻¹y = 0.5)'),
      toggles: curveToggles,
      quiz: {
        type: 'mcq',
        prompt: 'Which substitution simplifies √(1 − x²) + √(1 − y²) = a(x − y) cleanly?',
        options: ['x = sin α, y = sin β', 'x = tan α, y = tan β', 'x = sec α, y = sec β', 'x = e^α, y = e^β'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Substitute x = sin α and y = sin β',
          why: 'Replaces both square roots with cos α and cos β using 1 − sin²θ = cos²θ.',
          body: D(R`\alpha = \sin^{-1} x,\quad \beta = \sin^{-1} y`)
            + D(R`\cos\alpha + \cos\beta = a(\sin\alpha - \sin\beta)`)
        },
        {
          title: 'Step 2: Apply sum-to-product identities',
          why: 'Converts sums into products so the common factor cos((α+β)/2) cancels, isolating a.',
          body: D(R`2\cos\tfrac{\alpha+\beta}{2}\cos\tfrac{\alpha-\beta}{2} = 2a\cos\tfrac{\alpha+\beta}{2}\sin\tfrac{\alpha-\beta}{2}`)
            + D(R`\cot\tfrac{\alpha-\beta}{2} = a \;\Rightarrow\; \alpha - \beta = 2\cot^{-1} a`)
        },
        {
          title: 'Step 3: Differentiate w.r.t. x',
          why: 'Now a is alone in a constant term (2 cot⁻¹ a), whose derivative is 0.',
          body: D(R`\sin^{-1} x - \sin^{-1} y = 2\cot^{-1} a`)
            + D(R`\frac{1}{\sqrt{1 - x^2}} - \frac{1}{\sqrt{1 - y^2}}\frac{dy}{dx} = 0 \;\Rightarrow\; \frac{dy}{dx} = \sqrt{\frac{1 - y^2}{1 - x^2}}`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = \sqrt{\frac{1 - y^2}{1 - x^2}}`),
      intuition: `<strong>Eliminate the constant a:</strong> Converting to ${T(R`\sin^{-1} x - \sin^{-1} y = \text{const}`)} makes ${T('a')} vanish on differentiation!`
    },
    {
      id: 2,
      ref: 'Q2',
      section: S1,
      shortTitle: 'Tan⁻¹[(√(1+x²)+√(1−x²))/(√(1+x²)−√(1−x²))]',
      tag: 'Inverse Trig • x² = cos 2θ',
      question: R`If \(y = \operatorname{Tan}^{-1}\!\left[\frac{\sqrt{1+x^2} + \sqrt{1-x^2}}{\sqrt{1+x^2} - \sqrt{1-x^2}}\right]\) for \(0 < |x| < 1\), find \(\frac{dy}{dx}\).`,
      scene: curveScene((x) => Math.PI / 4 + 0.5 * Math.acos(x * x), (x) => -x / Math.sqrt(1 - x ** 4), { minX: -0.95, maxX: 0.95, extent: 2, x0: 0.6 }),
      legend: curveLegend('y = π/4 + ½ cos⁻¹(x²)'),
      toggles: curveToggles,
      quiz: {
        type: 'mcq',
        prompt: 'What is dy/dx for 0 < |x| < 1?',
        options: ['−x / √(1 − x⁴)', 'x / √(1 − x⁴)', '1 / (1 + x²)', '−1 / √(1 − x⁴)'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Substitute x² = cos 2θ (so 2θ = cos⁻¹(x²))',
          body: D(R`\sqrt{1 + \cos 2\theta} = \sqrt{2}\cos\theta,\quad \sqrt{1 - \cos 2\theta} = \sqrt{2}\sin\theta`)
        },
        {
          title: 'Step 2: Simplify inside Tan⁻¹',
          body: D(R`y = \operatorname{Tan}^{-1}\!\left(\frac{\cos\theta + \sin\theta}{\cos\theta - \sin\theta}\right) = \operatorname{Tan}^{-1}\!\left(\tan\!\left(\frac{\pi}{4} + \theta\right)\right) = \frac{\pi}{4} + \frac{1}{2}\cos^{-1}(x^2)`)
        },
        {
          title: 'Step 3: Differentiate w.r.t. x',
          body: D(R`\frac{dy}{dx} = \frac{1}{2} \cdot \frac{-2x}{\sqrt{1 - x^4}} = \frac{-x}{\sqrt{1 - x^4}}`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = \frac{-x}{\sqrt{1 - x^4}}`),
      intuition: `<strong>Double-angle trick:</strong> Whenever ${T(R`\sqrt{1+x^2}`)} and ${T(R`\sqrt{1-x^2}`)} appear together, set ${T(R`x^2 = \cos 2\theta`)}.`
    },
    {
      id: 3,
      ref: 'Q3',
      section: S1,
      shortTitle: 'x^(tan x) + (sin x)^(cos x)',
      tag: 'Logarithmic • Sum',
      question: R`If \(y = x^{\tan x} + (\sin x)^{\cos x}\), find \(\frac{dy}{dx}\).`,
      scene: curveScene(
        (x) => x ** Math.tan(x) + Math.sin(x) ** Math.cos(x),
        (x) => (x ** Math.tan(x)) * (Math.log(x) / Math.cos(x) ** 2 + Math.tan(x) / x) + (Math.sin(x) ** Math.cos(x)) * (Math.cos(x) / Math.tan(x) - Math.sin(x) * Math.log(Math.sin(x))),
        { minX: 0.15, maxX: 1.25, extent: 3, x0: 0.8 }
      ),
      legend: curveLegend('y = x^(tan x) + (sin x)^(cos x)'),
      toggles: curveToggles,
      quiz: {
        type: 'mcq',
        prompt: 'Why must we split y = u + v before taking logarithms?',
        options: ['log(u + v) ≠ log u + log v', 'tan x is undefined at 0', 'sin x is periodic', 'Product rule fails on sums'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Split y = u + v where u = x^(tan x), v = (sin x)^(cos x)',
          body: `Take natural logs of ${T('u')} and ${T('v')} separately.`
        },
        {
          title: 'Step 2: Differentiate u = x^(tan x)',
          body: D(R`\log u = \tan x \log x \;\Rightarrow\; \frac{1}{u}\frac{du}{dx} = \sec^2 x \log x + \frac{\tan x}{x}`)
            + D(R`\frac{du}{dx} = x^{\tan x}\!\left(\sec^2 x \log x + \frac{\tan x}{x}\right)`)
        },
        {
          title: 'Step 3: Differentiate v = (sin x)^(cos x)',
          body: D(R`\log v = \cos x \log(\sin x) \;\Rightarrow\; \frac{1}{v}\frac{dv}{dx} = -\sin x \log(\sin x) + \cos x \cot x`)
            + D(R`\frac{dv}{dx} = (\sin x)^{\cos x}\!\left(\cos x \cot x - \sin x \log(\sin x)\right)`)
        },
        {
          title: 'Step 4: Add du/dx + dv/dx',
          body: D(R`\frac{dy}{dx} = x^{\tan x}\!\left(\sec^2 x \log x + \frac{\tan x}{x}\right) + (\sin x)^{\cos x}\!\left(\cos x \cot x - \sin x \log(\sin x)\right)`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = x^{\tan x}\!\left(\sec^2 x \log x + \frac{\tan x}{x}\right) + (\sin x)^{\cos x}(\cos x\cot x - \sin x\log\sin x)`),
      intuition: `<strong>Never take log of a sum!</strong> Always name ${T('u')} and ${T('v')}, differentiate each via ${T(R`\log`)}, then add.`
    },
    {
      id: 4,
      ref: 'Q4',
      section: S1,
      shortTitle: 'x^y + y^x = a^b',
      tag: 'Implicit • Exponentials',
      question: R`If \(x^y + y^x = a^b\), then show that \(\frac{dy}{dx} = -\left[\frac{y x^{y-1} + y^x \log y}{x^y \log x + x y^{x-1}}\right]\).`,
      scene: {
        view: 'xy',
        extent: 2.5,
        axes: 2.2,
        grid: { halfSize: 2.2, step: 0.5, toggleId: 'grid' },
        curves2d: [
          {
            points: Array.from({ length: 30 }, (_, i) => {
              const x = 0.35 + (i / 29) * 1.45;
              // Newton solve x^y + y^x = 2 starting near y = 1
              let y = 1;
              for (let k = 0; k < 8; k++) {
                const f = x ** y + y ** x - 2;
                const df = (x ** y) * Math.log(x) + x * (y ** (x - 1));
                if (Math.abs(df) > 1e-6) y -= f / df;
              }
              return [x, y];
            }),
            colorKey: 'blue',
            width: 2.5
          }
        ],
        lines2d: [{ a: 1, b: 1, c: -2, colorKey: 'rose', width: 2, dash: [5, 4], toggleId: 'tangent', label: 'm=-1' }],
        points: [{ point: [1, 1, 0], colorKey: 'amber', label: '(1, 1)' }]
      },
      legend: curveLegend('x^y + y^x = 2'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'At x = 1, y = 1 (so a^b = 2), what is the value of dy/dx?',
        correct: -1,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Let u = x^y and v = y^x so u + v = a^b',
          body: D(R`\frac{du}{dx} + \frac{dv}{dx} = 0`)
        },
        {
          title: 'Step 2: Differentiate u = x^y via log u = y log x',
          body: D(R`\frac{du}{dx} = x^y\!\left(\frac{y}{x} + \log x\,\frac{dy}{dx}\right) = y x^{y-1} + x^y\log x\,\frac{dy}{dx}`)
        },
        {
          title: 'Step 3: Differentiate v = y^x via log v = x log y',
          body: D(R`\frac{dv}{dx} = y^x\!\left(\log y + \frac{x}{y}\frac{dy}{dx}\right) = y^x\log y + x y^{x-1}\frac{dy}{dx}`)
        },
        {
          title: 'Step 4: Collect dy/dx terms',
          body: D(R`(x^y\log x + x y^{x-1})\frac{dy}{dx} = -(y x^{y-1} + y^x\log y) \;\Rightarrow\; \frac{dy}{dx} = -\left[\frac{y x^{y-1} + y^x\log y}{x^y\log x + x y^{x-1}}\right]`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = -\left[\frac{y x^{y-1} + y^x\log y}{x^y\log x + x y^{x-1}}\right]`),
      intuition: `<strong>Symmetric check:</strong> Swapping ${T('x \\leftrightarrow y')} in the denominator produces the numerator (with a minus sign).`
    },
    {
      id: 5,
      ref: 'Q5',
      section: S1,
      shortTitle: 'x√(a²+x²) + a² log(x + √(a²+x²))',
      tag: 'Product & Chain Rule',
      question: R`If \(y = x\sqrt{a^2 + x^2} + a^2\log\!\left(x + \sqrt{a^2 + x^2}\right)\), then prove that \(\frac{dy}{dx} = 2\sqrt{a^2 + x^2}\).`,
      scene: curveScene(
        (x) => x * Math.sqrt(1 + x * x) + Math.log(x + Math.sqrt(1 + x * x)),
        (x) => 2 * Math.sqrt(1 + x * x),
        { minX: -1.4, maxX: 1.4, extent: 3.5, x0: 0.6 }
      ),
      legend: curveLegend('y(x) for a = 1'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'When a = 3 and x = 4, what is dy/dx?',
        correct: 10,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Differentiate the first term using product rule',
          body: D(R`\frac{d}{dx}\!\left(x\sqrt{a^2+x^2}\right) = \sqrt{a^2+x^2} + \frac{x^2}{\sqrt{a^2+x^2}}`)
        },
        {
          title: 'Step 2: Differentiate the log term',
          body: D(R`\frac{d}{dx}\!\left[a^2\log\!\left(x+\sqrt{a^2+x^2}\right)\right] = \frac{a^2}{x+\sqrt{a^2+x^2}}\left(1 + \frac{x}{\sqrt{a^2+x^2}}\right) = \frac{a^2}{\sqrt{a^2+x^2}}`)
        },
        {
          title: 'Step 3: Combine both terms',
          body: D(R`\frac{dy}{dx} = \sqrt{a^2+x^2} + \frac{x^2 + a^2}{\sqrt{a^2+x^2}} = 2\sqrt{a^2+x^2}`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = 2\sqrt{a^2 + x^2}`),
      intuition: `<strong>Integral connection:</strong> This is why ${T(R`\int \sqrt{a^2+x^2}\,dx`)} equals ${T(R`\tfrac{1}{2}y`)}.`
    },
    {
      id: 6,
      ref: 'Q6',
      section: S2,
      shortTitle: '(a²−b²)^(-1/2) cos⁻¹((a cos x+b)/(a+b cos x))',
      tag: 'Inverse Trig • Chain Rule',
      question: R`If \(a > b > 0\), \(0 < x < \pi\), and \(f(x) = (a^2 - b^2)^{-1/2}\cos^{-1}\!\left(\frac{a\cos x + b}{a + b\cos x}\right)\), then show that \(f'(x) = (a + b\cos x)^{-1}\).`,
      scene: curveScene(
        (x) => 0.25 * Math.acos((5 * Math.cos(x) + 3) / (5 + 3 * Math.cos(x))),
        (x) => 1 / (5 + 3 * Math.cos(x)),
        { minX: 0.1, maxX: 3.0, extent: 3.2, x0: Math.PI / 2 }
      ),
      legend: curveLegend('f(x) for a=5, b=3'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'For a = 5, b = 3, x = π/2, what is f\'(π/2)?',
        correct: 0.2,
        tolerance: 0.01,
        placeholder: 'e.g. 1/5'
      },
      steps: [
        {
          title: 'Step 1: Differentiate cos⁻¹(u)',
          body: `Let ${T(R`u = \frac{a\cos x + b}{a + b\cos x}`)}. First compute ${T(R`1 - u^2`)}:`
            + D(R`1 - u^2 = \frac{(a+b\cos x)^2 - (a\cos x+b)^2}{(a+b\cos x)^2} = \frac{(a^2 - b^2)\sin^2 x}{(a+b\cos x)^2}`)
        },
        {
          title: 'Step 2: Differentiate u w.r.t. x',
          body: D(R`\frac{du}{dx} = \frac{(a+b\cos x)(-a\sin x) - (a\cos x+b)(-b\sin x)}{(a+b\cos x)^2} = \frac{-(a^2 - b^2)\sin x}{(a+b\cos x)^2}`)
        },
        {
          title: 'Step 3: Combine into f\'(x) (using sin x > 0 on (0, π))',
          body: D(R`f'(x) = \frac{1}{\sqrt{a^2-b^2}} \cdot \frac{-1}{\frac{\sqrt{a^2-b^2}\sin x}{a+b\cos x}} \cdot \frac{-(a^2-b^2)\sin x}{(a+b\cos x)^2} = \frac{1}{a + b\cos x}`)
        }
      ],
      answer: T(R`f'(x) = (a + b\cos x)^{-1}`),
      intuition: `<strong>Everything cancels:</strong> Both ${T(R`\sqrt{a^2-b^2}`)} and ${T(R`\sin x`)} cancel cleanly, leaving just ${T(R`1/(a+b\cos x)`)}.`
    },
    {
      id: 7,
      ref: 'Q7',
      section: S2,
      shortTitle: 'Parametric: x = 3at/(1+t³), y = 3at²/(1+t³)',
      tag: 'Parametric • Folium',
      question: R`If \(x = \frac{3at}{1 + t^3}\) and \(y = \frac{3at^2}{1 + t^3}\), find \(\frac{dy}{dx}\).`,
      concept: {
        title: 'Why Parametric Differentiation Uses dy/dx = (dy/dt) / (dx/dt)',
        why: `Eliminating ${T('t')} between ${T('x(t)')} and ${T('y(t)')} gives the messy implicit curve ${T('x^3 + y^3 = 3axy')}. Instead, we differentiate ${T('x')} and ${T('y')} separately with respect to the parameter ${T('t')} and divide their rates.`,
        formulaWhy: `How is ${T(R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`)} derived? It is the Chain Rule for a moving point ${T('(x(t), y(t))')}:`,
        derivationSteps: [
          `As time ${T('t')} changes by ${T('\\Delta t')}, ${T('x')} changes by ${T('\\Delta x')} and ${T('y')} changes by ${T('\\Delta y')}.`,
          `Write the slope as ${T(R`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t}`)} (provided ${T(R`\Delta x \neq 0`)}).`,
          `Take ${T('\\Delta t \\to 0')} to get ${T(R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`)}.`
        ]
      },
      conceptVisual: {
        type: 'flow',
        title: 'Parametric Rate-Ratio Idea',
        nodes: [
          { title: 'Parameter t moves', expr: D(R`x(t),\; y(t)`), via: 'Differentiate both w.r.t. t', tone: 'blue' },
          { title: 'Horizontal & Vertical Speeds', expr: D(R`\frac{dx}{dt},\quad \frac{dy}{dt}`), via: 'Divide Δy/Δt by Δx/Δt', tone: 'green' },
          { title: 'Slope of Curve', expr: D(R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`), note: 'Common denominator (1+t³)² cancels!', tone: 'amber' }
        ]
      },
      scene: {
        view: 'xy',
        extent: 2.5,
        axes: 2.2,
        grid: { halfSize: 2.2, step: 0.5, toggleId: 'grid' },
        curves2d: [
          {
            points: Array.from({ length: 60 }, (_, i) => {
              const t = -0.65 + (i / 59) * 3.5;
              const d = 1 + t ** 3;
              return Math.abs(d) > 0.2 ? [(3 * t) / d, (3 * t * t) / d] : [NaN, NaN];
            }),
            colorKey: 'blue',
            width: 2.5
          }
        ],
        lines2d: [{ a: -1, b: -1, c: 3, colorKey: 'rose', width: 2, dash: [5, 4], toggleId: 'tangent', label: 't=1, m=-1' }],
        points: [{ point: [1.5, 1.5, 0], colorKey: 'amber', label: 't=1 (1.5, 1.5)' }]
      },
      legend: curveLegend('Folium (a = 1)'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'At parameter t = 1, what is dy/dx?',
        correct: -1,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Compute dx/dt',
          why: 'Measures how fast x changes per unit change in t using the quotient rule.',
          body: D(R`\frac{dx}{dt} = 3a\,\frac{(1+t^3)(1) - t(3t^2)}{(1+t^3)^2} = \frac{3a(1 - 2t^3)}{(1+t^3)^2}`)
        },
        {
          title: 'Step 2: Compute dy/dt',
          why: 'Measures how fast y changes per unit change in t.',
          body: D(R`\frac{dy}{dt} = 3a\,\frac{(1+t^3)(2t) - t^2(3t^2)}{(1+t^3)^2} = \frac{3a(2t - t^4)}{(1+t^3)^2}`)
        },
        {
          title: 'Step 3: Divide dy/dt by dx/dt',
          why: 'By the chain rule, dividing vertical rate by horizontal rate gives the geometric slope dy/dx.',
          body: D(R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{2t - t^4}{1 - 2t^3}`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = \frac{2t - t^4}{1 - 2t^3}`),
      intuition: `<strong>Folium of Descartes:</strong> Notice ${T('y/x = t')}, which gives a neat second way to solve by implicit differentiation of ${T('x^3 + y^3 = 3axy')}.`
    },
    {
      id: 8,
      ref: 'Q8',
      section: S2,
      shortTitle: 'Sin⁻¹√((x−β)/(α−β)) vs Tan⁻¹√((x−β)/(α−x))',
      tag: 'Inverse Trig • Equivalence',
      question: R`If \(f(x) = \operatorname{Sin}^{-1}\sqrt{\frac{x - \beta}{\alpha - \beta}}\) and \(g(x) = \operatorname{Tan}^{-1}\sqrt{\frac{x - \beta}{\alpha - x}}\), then show that \(f'(x) = g'(x)\) for \(\beta < x < \alpha\).`,
      concept: {
        title: 'Why f(x) and g(x) Are the Exact Same Angle',
        why: `Differentiating ${T('f(x)')} and ${T('g(x)')} separately with the chain rule works, but it hides *why* their derivatives match. Drawing one right triangle shows ${T('f(x)')} and ${T('g(x)')} are literally the same angle ${T('\\theta')}!`,
        formulaWhy: `With hypotenuse ${T(R`\sqrt{\alpha - \beta}`)} and opposite side ${T(R`\sqrt{x - \beta}`)}, Pythagoras gives the adjacent side:`,
        derivationSteps: [
          `${T(R`\text{adj} = \sqrt{(\alpha-\beta) - (x-\beta)} = \sqrt{\alpha - x}`)}.`,
          `From the triangle, ${T(R`\sin\theta = \sqrt{\frac{x-\beta}{\alpha-\beta}}`)} and ${T(R`\tan\theta = \sqrt{\frac{x-\beta}{\alpha-x}}`)}.`,
          `So ${T('f(x) = \\theta = g(x)')} for all ${T('\\beta < x < \\alpha')}, hence ${T("f'(x) = g'(x)")}.`
        ]
      },
      conceptVisual: {
        type: 'diagram',
        title: 'One Right Triangle → Two Inverse Trig Forms',
        svg: `<svg viewBox="0 0 330 155" width="330" height="155" role="img" aria-label="Right triangle with hypotenuse sqrt(alpha-beta), opposite sqrt(x-beta), adjacent sqrt(alpha-x)">
          <polygon points="45,125 255,125 255,30" fill="rgba(52,211,153,0.10)" stroke="var(--green)" stroke-width="2.2"/>
          <polyline points="241,125 241,111 255,111" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
          <path d="M 88,125 A 43,43 0 0 0 84,107" fill="none" stroke="var(--amber)" stroke-width="2.2"/>
          <text x="95" y="114" fill="var(--amber)" font-size="13" font-weight="700">θ</text>
          <text x="112" y="66" fill="var(--blue)" font-size="12.5" font-weight="700">√(α − β)</text>
          <text x="262" y="82" fill="var(--rose)" font-size="12.5" font-weight="700">√(x − β)</text>
          <text x="125" y="144" fill="var(--green)" font-size="12.5" font-weight="700">√(α − x)</text>
        </svg>`,
        callouts: [
          { label: 'f(x) = sin⁻¹(opp/hyp)', detail: 'Angle θ read using opposite & hypotenuse.', color: 'blue' },
          { label: 'g(x) = tan⁻¹(opp/adj)', detail: 'Same angle θ read using opposite & adjacent!', color: 'green' }
        ]
      },
      scene: curveScene(
        (x) => Math.asin(Math.sqrt(x / 2)),
        (x) => 1 / (2 * Math.sqrt(x * (2 - x))),
        { minX: 0.05, maxX: 1.95, extent: 2.5, x0: 1.0 }
      ),
      legend: curveLegend('f(x) = g(x) for β=0, α=2'),
      toggles: curveToggles,
      quiz: {
        type: 'mcq',
        prompt: 'What is the common value of f\'(x) and g\'(x)?',
        options: ['1 / [2√((x − β)(α − x))]', '1 / √((x − β)(α − x))', '1 / (α − β)', '2 / √((x − β)(α − x))'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Let sin θ = √((x − β)/(α − β))',
          body: D(R`\sin^2\theta = \frac{x - \beta}{\alpha - \beta} \;\Rightarrow\; \cos^2\theta = 1 - \frac{x - \beta}{\alpha - \beta} = \frac{\alpha - x}{\alpha - \beta}`)
        },
        {
          title: 'Step 2: Compute tan θ',
          body: D(R`\tan\theta = \frac{\sin\theta}{\cos\theta} = \sqrt{\frac{x - \beta}{\alpha - x}} \;\Rightarrow\; f(x) = \theta = g(x)`)
        },
        {
          title: 'Step 3: Differentiate',
          body: `Since ${T('f(x) = g(x)')} on ${T(R`(\beta, \alpha)`)}, their derivatives are equal:`
            + D(R`f'(x) = g'(x) = \frac{1}{2\sqrt{(x-\beta)(\alpha-x)}}`)
        }
      ],
      answer: T(R`f'(x) = g'(x) = \frac{1}{2\sqrt{(x-\beta)(\alpha-x)}}`),
      intuition: `<strong>Right-triangle check:</strong> Draw a right triangle with opposite ${T(R`\sqrt{x-\beta}`)} and hypotenuse ${T(R`\sqrt{\alpha-\beta}`)}; the adjacent side is ${T(R`\sqrt{\alpha-x}`)}, so ${T('f(x) = g(x)')}!`
    },
    {
      id: 9,
      ref: 'Q9',
      section: S2,
      shortTitle: 'Tan⁻¹(2x/(1−x²)) + Tan⁻¹((3x−x³)/(1−3x²)) − Tan⁻¹(...)',
      tag: 'Inverse Trig • Multiple Angles',
      question: R`If \(y = \operatorname{Tan}^{-1}\!\left(\frac{2x}{1-x^2}\right) + \operatorname{Tan}^{-1}\!\left(\frac{3x-x^3}{1-3x^2}\right) - \operatorname{Tan}^{-1}\!\left(\frac{4x-4x^3}{1-6x^2+x^4}\right)\), then show that \(\frac{dy}{dx} = \frac{1}{1+x^2}\).`,
      scene: curveScene(
        (x) => Math.atan(x),
        (x) => 1 / (1 + x * x),
        { minX: -2.2, maxX: 2.2, extent: 2.5, x0: 0.5 }
      ),
      legend: curveLegend('y = Tan⁻¹(x)'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'What is dy/dx at x = 0?',
        correct: 1,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Substitute x = tan θ',
          body: D(R`\frac{2x}{1-x^2} = \tan 2\theta,\quad \frac{3x-x^3}{1-3x^2} = \tan 3\theta,\quad \frac{4x-4x^3}{1-6x^2+x^4} = \tan 4\theta`)
        },
        {
          title: 'Step 2: Simplify y in terms of θ',
          body: D(R`y = 2\theta + 3\theta - 4\theta = \theta = \operatorname{Tan}^{-1} x`)
        },
        {
          title: 'Step 3: Differentiate w.r.t. x',
          body: D(R`\frac{dy}{dx} = \frac{1}{1 + x^2}`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = \frac{1}{1+x^2}`),
      intuition: `<strong>2θ + 3θ − 4θ = θ:</strong> All three fractions are exact multiple-angle tangent formulas.`
    },
    {
      id: 10,
      ref: 'Q10',
      section: S2,
      shortTitle: 'Derivative of Tan⁻¹(2x/(1−x²)) w.r.t. Sin⁻¹(2x/(1+x²))',
      tag: 'Parametric • w.r.t.',
      question: R`Find the derivative of \(f(x) = \operatorname{Tan}^{-1}\!\left(\frac{2x}{1-x^2}\right)\) with respect to \(g(x) = \operatorname{Sin}^{-1}\!\left(\frac{2x}{1+x^2}\right)\).`,
      scene: curveScene(
        (x) => x,
        () => 1,
        { minX: -1.4, maxX: 1.4, extent: 2, x0: 0.6 }
      ),
      legend: curveLegend('f vs g (slope = 1 for |x|<1)'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'For |x| < 1, what is df/dg?',
        correct: 1,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Substitute x = tan θ (for |x| < 1, θ ∈ (−π/4, π/4))',
          body: D(R`f(x) = \operatorname{Tan}^{-1}(\tan 2\theta) = 2\theta,\quad g(x) = \operatorname{Sin}^{-1}(\sin 2\theta) = 2\theta`)
        },
        {
          title: 'Step 2: Divide df/dx by dg/dx',
          body: D(R`\frac{df}{dg} = \frac{df/d\theta}{dg/d\theta} = \frac{2}{2} = 1 \quad (|x| < 1)`)
            + `<p>For ${T('|x| > 1')}, ${T('f(x) = 2\\theta - \\pi')} while ${T('g(x) = \\pi - 2\\theta')}, giving ${T('df/dg = -1')}.</p>`
        }
      ],
      answer: T(R`\frac{df}{dg} = 1 \text{ for } |x| < 1 \quad (\text{and } -1 \text{ for } |x| > 1)`),
      intuition: `<strong>Same angle 2θ:</strong> On the principal branch ${T('|x| < 1')}, both functions equal ${T('2\\operatorname{Tan}^{-1} x')}, so their ratio of rates is ${T('1')}.`
    },
    {
      id: 11,
      ref: 'Q11',
      section: S3,
      shortTitle: 'x^y = y^x',
      tag: 'Logarithmic • Implicit',
      question: R`If \(x^y = y^x\), then show that \(\frac{dy}{dx} = \frac{y(x\log y - y)}{x(y\log x - x)}\).`,
      scene: curveScene(
        (x) => x,
        () => 1,
        { minX: 0.2, maxX: 3.5, extent: 4, x0: Math.E }
      ),
      legend: curveLegend('y = x branch (passes through (e, e))'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'At the point (e, e), what is dy/dx?',
        correct: 1,
        tolerance: 0.01
      },
      steps: [
        {
          title: 'Step 1: Take natural logarithm on both sides',
          body: D(R`y\log x = x\log y`)
        },
        {
          title: 'Step 2: Differentiate implicitly w.r.t. x',
          body: D(R`\frac{y}{x} + \log x\,\frac{dy}{dx} = \log y + \frac{x}{y}\frac{dy}{dx}`)
        },
        {
          title: 'Step 3: Solve for dy/dx',
          body: D(R`\left(\log x - \frac{x}{y}\right)\frac{dy}{dx} = \log y - \frac{y}{x} \;\Rightarrow\; \frac{dy}{dx} = \frac{y(x\log y - y)}{x(y\log x - x)}`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = \frac{y(x\log y - y)}{x(y\log x - x)}`),
      intuition: `<strong>Clean log step:</strong> Taking ${T('\\log')} turns variable exponents into a simple product rule.`
    },
    {
      id: 12,
      ref: 'Q12',
      section: S3,
      shortTitle: 'x^(log y) = log x',
      tag: 'Logarithmic • Implicit',
      question: R`If \(x^{\log y} = \log x\), then show that \(\frac{dy}{dx} = \frac{y}{x} \cdot \frac{1 - \log x \log y}{(\log x)^2}\).`,
      concept: {
        title: 'Why Logarithmic Differentiation for Variable Exponents',
        why: `Here both the base ${T('x')} and the exponent ${T(R`\log y`)} depend on ${T('x')}. Neither the power rule ${T(R`\frac{d}{dx}x^n = nx^{n-1}`)} (requires constant ${T('n')}) nor the exponential rule ${T(R`\frac{d}{dx}a^u = a^u\ln a\cdot u'`)} (requires constant ${T('a')}) applies.`,
        formulaWhy: `Taking ${T(R`\log`)} of both sides uses ${T(R`\log(A^B) = B\log A`)} to pull the variable exponent down into an ordinary product, which we differentiate using the product rule and ${T(R`\frac{d}{dx}\log u = \frac{u'}{u}`)}.`,
        derivationSteps: [
          `Take ${T(R`\log`)}: ${T(R`x^{\log y} = \log x \implies (\log y)(\log x) = \log(\log x)`)}.`,
          `Differentiate the product ${T(R`(\log y)(\log x)`)} using ${T(R`(uv)' = u'v + uv'`)}.`,
          `Apply chain rule to ${T(R`\log(\log x)`)}: ${T(R`\frac{1}{\log x}\cdot \frac{1}{x}`)}.`
        ]
      },
      conceptVisual: {
        type: 'stack',
        blocks: [
          {
            type: 'split',
            title: 'Why Standard Rules Fail Here',
            left: {
              badge: 'Fails',
              tone: 'rose',
              title: 'Power Rule (nxⁿ⁻¹)',
              body: `Assumes the exponent ${T('n')} is a constant. Here the exponent ${T(R`\log y`)} changes with ${T('x')}.`
            },
            right: {
              badge: 'Works',
              tone: 'green',
              title: 'Logarithmic Rule',
              body: `${T(R`\log(x^{\log y}) = (\log y)(\log x)`)} converts the tower into a simple product.`
            }
          },
          {
            type: 'flow',
            title: 'Transformation Pipeline',
            nodes: [
              { title: 'Power Tower', expr: D(R`x^{\log y} = \log x`), via: 'Take log on both sides', tone: 'blue' },
              { title: 'Product Form', expr: D(R`(\log y)(\log x) = \log(\log x)`), via: 'Product + Chain Rule', tone: 'green' },
              { title: 'Isolate dy/dx', expr: D(R`\frac{\log x}{y}\frac{dy}{dx} + \frac{\log y}{x} = \frac{1}{x\log x}`), tone: 'amber' }
            ]
          }
        ]
      },
      scene: curveScene(
        (x) => Math.exp(Math.log(Math.log(x)) / Math.log(x)),
        (x) => {
          const lx = Math.log(x);
          const ly = Math.log(lx) / lx;
          return (Math.exp(ly) / x) * ((1 - lx * ly) / (lx * lx));
        },
        { minX: 1.35, maxX: 4.0, extent: 4, x0: 2.7 }
      ),
      legend: curveLegend('y = (log x)^(1 / log x)'),
      toggles: curveToggles,
      quiz: {
        type: 'mcq',
        prompt: 'What is the first step after taking log of both sides of x^(log y) = log x?',
        options: ['(log y)(log x) = log(log x)', '(log y) + (log x) = log(log x)', 'y log x = log x', 'x log y = log(log x)'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Take log on both sides',
          why: 'Brings the variable exponent log y down as a multiplier using log(Aᴮ) = B log A.',
          body: D(R`(\log y)(\log x) = \log(\log x)`)
        },
        {
          title: 'Step 2: Differentiate w.r.t. x',
          why: 'Apply the product rule to (log y)(log x) and chain rule to log(log x).',
          body: D(R`\frac{\log x}{y}\frac{dy}{dx} + \frac{\log y}{x} = \frac{1}{x\log x}`)
        },
        {
          title: 'Step 3: Isolate dy/dx',
          why: 'Collect the dy/dx term on the left and combine fractions over the common denominator x log x.',
          body: D(R`\frac{\log x}{y}\frac{dy}{dx} = \frac{1 - \log x\log y}{x\log x} \;\Rightarrow\; \frac{dy}{dx} = \frac{y}{x}\cdot\frac{1 - \log x\log y}{(\log x)^2}`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = \frac{y}{x}\cdot\frac{1 - \log x\log y}{(\log x)^2}`),
      intuition: `<strong>Double log:</strong> Notice ${T(R`\frac{d}{dx}\log(\log x) = \frac{1}{x\log x}`)}.`
    },
    {
      id: 13,
      ref: 'Q13',
      section: S3,
      shortTitle: 'y = (1−2x)^(2/3)(1+3x)^(-3/4) / [(1−6x)^(5/6)(1+7x)^(-6/7)]',
      tag: 'Logarithmic • Factors',
      question: R`Find \(\frac{dy}{dx}\) of the function \(y = \frac{(1-2x)^{2/3}(1+3x)^{-3/4}}{(1-6x)^{5/6}(1+7x)^{-6/7}}\).`,
      scene: curveScene(
        (x) => ((1 - 2 * x) ** (2 / 3) * (1 + 3 * x) ** (-3 / 4)) / ((1 - 6 * x) ** (5 / 6) * (1 + 7 * x) ** (-6 / 7)),
        (x) => {
          const y = ((1 - 2 * x) ** (2 / 3) * (1 + 3 * x) ** (-3 / 4)) / ((1 - 6 * x) ** (5 / 6) * (1 + 7 * x) ** (-6 / 7));
          return y * (-4 / (3 * (1 - 2 * x)) - 9 / (4 * (1 + 3 * x)) + 5 / (1 - 6 * x) + 6 / (1 + 7 * x));
        },
        { minX: -0.12, maxX: 0.14, extent: 2.5, x0: 0 }
      ),
      legend: curveLegend('y(x) near x = 0 (slope 49/12)'),
      toggles: curveToggles,
      quiz: {
        type: 'numeric',
        prompt: 'At x = 0 (where y = 1), what is dy/dx?',
        correct: 49 / 12,
        tolerance: 0.02,
        placeholder: 'e.g. 49/12'
      },
      steps: [
        {
          title: 'Step 1: Take natural log to turn products & quotients into sums',
          body: D(R`\log y = \frac{2}{3}\log(1-2x) - \frac{3}{4}\log(1+3x) - \frac{5}{6}\log(1-6x) + \frac{6}{7}\log(1+7x)`)
        },
        {
          title: 'Step 2: Differentiate term by term',
          body: D(R`\frac{1}{y}\frac{dy}{dx} = \frac{-4}{3(1-2x)} - \frac{9}{4(1+3x)} + \frac{5}{1-6x} + \frac{6}{1+7x}`)
        },
        {
          title: 'Step 3: Multiply by y',
          body: D(R`\frac{dy}{dx} = y\left[\frac{-4}{3(1-2x)} - \frac{9}{4(1+3x)} + \frac{5}{1-6x} + \frac{6}{1+7x}\right]`)
        }
      ],
      answer: T(R`\frac{dy}{dx} = \frac{(1-2x)^{2/3}(1+3x)^{-3/4}}{(1-6x)^{5/6}(1+7x)^{-6/7}}\left[\frac{-4}{3(1-2x)} - \frac{9}{4(1+3x)} + \frac{5}{1-6x} + \frac{6}{1+7x}\right]`),
      intuition: `<strong>Fractional powers made easy:</strong> Logarithmic differentiation turns a 4-factor quotient rule into 4 tiny linear derivatives.`
    }
  ]
};

// Attach movable tangent-point sliders to all 13 Differentiation questions
const q4SolveY = (x) => {
  let y = 1;
  for (let k = 0; k < 12; k++) {
    const f = x ** y + y ** x - 2;
    const df = (x ** y) * Math.log(x) + x * (y ** (x - 1));
    if (Math.abs(df) > 1e-6) y = Math.max(0.05, Math.min(4, y - f / df));
  }
  return y;
};
const q13Y = (x) => ((1 - 2 * x) ** (2 / 3) * (1 + 3 * x) ** (-3 / 4)) / ((1 - 6 * x) ** (5 / 6) * (1 + 7 * x) ** (-6 / 7));

const SANDBOX_SPECS = {
  1: [(x) => Math.sin(Math.asin(x) - 0.5), (x) => Math.sqrt(Math.max(0, (1 - Math.sin(Math.asin(x) - 0.5) ** 2) / (1 - x * x))), { minX: -0.95, maxX: 0.95, sMin: -0.8, sMax: 0.8, sStep: 0.2, extent: 1.5, x0: 0.4 }],
  2: [(x) => Math.PI / 4 + 0.5 * Math.acos(x * x), (x) => -x / Math.sqrt(1 - x ** 4), { minX: -0.95, maxX: 0.95, sMin: -0.8, sMax: 0.8, sStep: 0.2, extent: 2, x0: 0.6 }],
  3: [
    (x) => x ** Math.tan(x) + Math.sin(x) ** Math.cos(x),
    (x) => (x ** Math.tan(x)) * (Math.log(x) / Math.cos(x) ** 2 + Math.tan(x) / x) + (Math.sin(x) ** Math.cos(x)) * (Math.cos(x) / Math.tan(x) - Math.sin(x) * Math.log(Math.sin(x))),
    { minX: 0.15, maxX: 1.25, sMin: 0.2, sMax: 1.2, sStep: 0.2, extent: 3, x0: 0.8 }
  ],
  4: [
    q4SolveY,
    (x) => {
      const y = q4SolveY(x);
      return -((y * (x ** (y - 1)) + (y ** x) * Math.log(y)) / ((x ** y) * Math.log(x) + x * (y ** (x - 1))));
    },
    { minX: 0.5, maxX: 1.8, sMin: 0.6, sMax: 1.6, sStep: 0.2, extent: 2.5, x0: 1.0 }
  ],
  5: [(x) => x * Math.sqrt(1 + x * x) + Math.log(x + Math.sqrt(1 + x * x)), (x) => 2 * Math.sqrt(1 + x * x), { minX: -1.4, maxX: 1.4, sMin: -1.2, sMax: 1.2, sStep: 0.2, extent: 3.5, x0: 0.6 }],
  6: [(x) => 0.25 * Math.acos((5 * Math.cos(x) + 3) / (5 + 3 * Math.cos(x))), (x) => 1 / (5 + 3 * Math.cos(x)), { minX: 0.1, maxX: 3.0, sMin: 0.4, sMax: 2.8, sStep: 0.4, extent: 3.2, x0: 1.6 }],
  8: [(x) => Math.asin(Math.sqrt(x / 2)), (x) => 1 / (2 * Math.sqrt(x * (2 - x))), { minX: 0.05, maxX: 1.95, sMin: 0.2, sMax: 1.8, sStep: 0.2, extent: 2.5, x0: 1.0 }],
  9: [(x) => Math.atan(x), (x) => 1 / (1 + x * x), { minX: -2.2, maxX: 2.2, sMin: -2.0, sMax: 2.0, sStep: 0.4, extent: 2.5, x0: 0.4 }],
  10: [(x) => x, () => 1, { minX: -1.4, maxX: 1.4, sMin: -1.0, sMax: 1.0, sStep: 0.2, extent: 2, x0: 0.6 }],
  11: [(x) => x, () => 1, { minX: 0.2, maxX: 3.5, sMin: 0.5, sMax: 3.3, sStep: 0.4, extent: 4, x0: 2.5 }],
  12: [
    (x) => Math.exp(Math.log(Math.log(x)) / Math.log(x)),
    (x) => {
      const lx = Math.log(x);
      const ly = Math.log(lx) / lx;
      return (Math.exp(ly) / x) * ((1 - lx * ly) / (lx * lx));
    },
    { minX: 1.35, maxX: 4.0, sMin: 1.5, sMax: 3.5, sStep: 0.4, extent: 4, x0: 2.7 }
  ],
  13: [
    q13Y,
    (x) => q13Y(x) * (-4 / (3 * (1 - 2 * x)) - 9 / (4 * (1 + 3 * x)) + 5 / (1 - 6 * x) + 6 / (1 + 7 * x)),
    { minX: -0.12, maxX: 0.14, sMin: -0.1, sMax: 0.1, sStep: 0.05, extent: 2.5, x0: 0 }
  ]
};

MODULE_DATA.questions.forEach((q) => {
  // Step 1 shows the curve only; the last step reveals the tangent line + Rise/Run triangle
  if (q.steps.length >= 2) {
    q.steps[0] = { ...q.steps[0], layers: { tangent: false } };
    const last = q.steps.length - 1;
    q.steps[last] = { ...q.steps[last], layers: { tangent: true } };
  }
  if (q.id === 7) {
    const foliumPts = Array.from({ length: 60 }, (_, i) => {
      const t = -0.65 + (i / 59) * 3.5;
      const d = 1 + t ** 3;
      return Math.abs(d) > 0.2 ? [(3 * t) / d, (3 * t * t) / d] : [NaN, NaN];
    });
    q.sandbox = {
      params: [{ id: 't0', label: 'Param t₀', min: 0.2, max: 2.0, step: 0.2, default: 1.0 }],
      compute: ({ t0 }) => {
        const d = 1 + t0 ** 3;
        const x0 = (3 * t0) / d;
        const y0 = (3 * t0 * t0) / d;
        const denom = 1 - 2 * (t0 ** 3);
        const m = Math.abs(denom) > 1e-4 ? (2 * t0 - t0 ** 4) / denom : NaN;
        const lines2d = Number.isFinite(m)
          ? [{ a: m, b: -1, c: y0 - m * x0, colorKey: 'rose', width: 2, dash: [5, 4], toggleId: 'tangent', label: `m=${m.toFixed(2)}` }]
          : [];
        const readout = Number.isFinite(m)
          ? `At ${T(`t_0 = ${t0.toFixed(1)}`)}, ${T(`(${x0.toFixed(2)}, ${y0.toFixed(2)})`)} with slope ${T(`\\frac{dy}{dx} = ${m.toFixed(3)}`)}.`
          : `Vertical tangent at ${T(`t_0 = ${t0.toFixed(1)}`)}.`;
        return {
          scene: {
            view: 'xy',
            extent: 2.5,
            axes: 2.2,
            grid: { halfSize: 2.2, step: 0.5, toggleId: 'grid' },
            curves2d: [{ points: foliumPts, colorKey: 'blue', width: 2.5 }],
            lines2d,
            points: [{ point: [x0, y0, 0], colorKey: 'amber', label: `t=${t0.toFixed(1)}` }]
          },
          steps: [...q.steps, { title: 'Live Tangent Readout', body: readout }],
          answer: Number.isFinite(m) ? `${q.answer} &nbsp;|&nbsp; At t₀=${t0.toFixed(1)}: dy/dx ≈ ${m.toFixed(3)}` : q.answer
        };
      }
    };
    return;
  }
  const spec = SANDBOX_SPECS[q.id];
  if (spec) {
    if (q.id === 5 || q.id === 9) {
      // Secant -> Tangent (h -> 0) + movable x0 sandbox
      const [fn, df, opts] = spec;
      q.sandbox = {
        params: [
          { id: 'x0', label: 'Point x₀', min: opts.sMin, max: opts.sMax, step: opts.sStep, default: opts.x0 },
          { id: 'h', label: 'Secant step h', min: 0.05, max: 1.0, step: 0.15, default: 0.5 }
        ],
        compute: ({ x0, h }) => {
          const y0 = fn(x0);
          const y1 = fn(x0 + h);
          const mTan = df(x0);
          const mSec = (y1 - y0) / h;
          return {
            scene: curveScene(fn, df, { ...opts, x0, hSecant: h }),
            steps: [
              ...q.steps,
              {
                title: 'Secant → Tangent Limit (h → 0)',
                body: `At ${T(`x_0=${x0.toFixed(2)}`)}, secant slope ${T(`\\frac{\\Delta y}{h} = ${mSec.toFixed(3)}`)} approaches tangent slope ${T(`\\frac{dy}{dx} = ${mTan.toFixed(3)}`)} as ${T('h \\to 0')}.`
              }
            ],
            answer: `${q.answer} &nbsp;|&nbsp; Secant=${mSec.toFixed(3)} → Tangent=${mTan.toFixed(3)}`
          };
        }
      };
    } else {
      q.sandbox = curveSandbox(spec[0], spec[1], spec[2], q.steps, q.answer);
    }
  }
});
