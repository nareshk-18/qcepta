import { tex } from '../../core/math.js';

// LaTeX is written with String.raw so backslashes stay single: R`\frac{A}{2}`.
const R = String.raw;
const D = (expr) => tex(expr, true);
const T = (expr) => tex(expr);

const S1 = 'Conditional Identities I';
const S2 = 'Conditional Identities II';
const S3 = 'Compound Angles';
const S4 = 'Products of Sines & Cosines';
const S5 = 'Special-Angle Sums & Products';
const S6 = 'General Identities';

/** Numeric quiz with a sensible tolerance. */
const num = (prompt, correct, tolerance = 0.01, placeholder) => ({ type: 'numeric', prompt, correct, tolerance, ...(placeholder ? { placeholder } : {}) });

export const MODULE_DATA = {
  id: 'trigonometry-transformations',
  title: 'Trigonometry Lab',
  subtitle: 'Transformations & Conditional Identities',
  questions: [
    // ---------------------------------------------------------------- Q1–Q9
    {
      id: 1,
      ref: 'Q1',
      section: S1,
      shortTitle: 'cos A + cos B − cos C',
      tag: 'A + B + C = π',
      question: R`If A, B, C are angles in a triangle, then prove that \(\cos A + \cos B - \cos C = -1 + 4\cos\frac{A}{2}\cos\frac{B}{2}\sin\frac{C}{2}\).`,
      concept: {
        title: 'Where Sum-to-Product Comes From & Why We Pair Two Terms',
        why: `To turn a sum (${T(R`\cos A + \cos B - \cos C`)}) into a product (${T(R`4\cos\frac{A}{2}\cos\frac{B}{2}\sin\frac{C}{2}`)}), we need a common factor. Pairing ${T(R`\cos A + \cos B`)} creates ${T(R`\cos\frac{A+B}{2}`)}, which equals ${T(R`\sin\frac{C}{2}`)} because ${T('A+B+C=\\pi')}. Choosing ${T(R`\cos C = 1 - 2\sin^2\frac{C}{2}`)} exposes that exact same ${T(R`\sin\frac{C}{2}`)} factor!`,
        formulaWhy: `Why does ${T(R`\cos A + \cos B = 2\cos\frac{A+B}{2}\cos\frac{A-B}{2}`)}? Never memorize it blindly—it comes from adding two compound-angle expansions:`,
        derivationSteps: [
          `Write ${T(R`\cos(X+Y) = \cos X\cos Y - \sin X\sin Y`)} and ${T(R`\cos(X-Y) = \cos X\cos Y + \sin X\sin Y`)}.`,
          `Add them: ${T(R`\cos(X+Y) + \cos(X-Y) = 2\cos X\cos Y`)} (the ${T(R`\sin X\sin Y`)} terms cancel!).`,
          `Set ${T('A = X+Y, B = X-Y')} so ${T(R`X = \frac{A+B}{2}, Y = \frac{A-B}{2}`)}.`
        ]
      },
      conceptVisual: {
        type: 'stack',
        blocks: [
          {
            type: 'diagram',
            title: 'Triangle Constraint: (A+B)/2 and C/2 Are Complementary',
            svg: `<svg viewBox="0 0 300 140" width="300" height="140" role="img" aria-label="Right triangle showing complementary angles (A+B)/2 and C/2">
              <polygon points="40,115 240,115 240,30" fill="rgba(167,139,250,0.10)" stroke="var(--purple)" stroke-width="2.2"/>
              <polyline points="226,115 226,101 240,101" fill="none" stroke="var(--muted)" stroke-width="1.6"/>
              <text x="64" y="106" fill="var(--blue)" font-size="12" font-weight="700">(A+B)/2</text>
              <text x="200" y="58" fill="var(--amber)" font-size="12" font-weight="700">C/2</text>
              <text x="246" y="75" fill="var(--muted)" font-size="11">90°</text>
            </svg>`,
            callouts: [
              { label: 'Why cos((A+B)/2) = sin(C/2)', detail: 'Because (A+B)/2 + C/2 = 90° in every triangle!', color: 'blue' },
              { label: 'Why cos C = 1 − 2sin²(C/2)', detail: 'Matches the sin(C/2) factor so we can factor it out.', color: 'amber' }
            ]
          },
          {
            type: 'flow',
            title: 'Sum → Product Strategy',
            nodes: [
              { title: 'Pair First Two', expr: D(R`\cos A + \cos B = 2\sin\tfrac{C}{2}\cos\tfrac{A-B}{2}`), via: 'Sum-to-product + A+B = π−C', tone: 'blue' },
              { title: 'Match Third Term', expr: D(R`-1 + 2\sin\tfrac{C}{2}\!\left[\cos\tfrac{A-B}{2} + \sin\tfrac{C}{2}\right]`), via: 'cos C = 1 − 2sin²(C/2)', tone: 'green' },
              { title: 'Second Sum-to-Product', expr: D(R`-1 + 4\cos\tfrac{A}{2}\cos\tfrac{B}{2}\sin\tfrac{C}{2}`), note: 'Inside bracket, sin(C/2) = cos((A+B)/2)', tone: 'amber' }
            ]
          }
        ]
      },
      quiz: num('Check it: for an equilateral triangle (A = B = C = 60°), what is cos A + cos B − cos C?', 0.5, 0.005, 'e.g. 1/2'),
      steps: [
        {
          title: 'Step 1: Use the constraint',
          why: 'Converts (A+B)/2 into the complementary angle C/2 so all terms can share a C/2 factor.',
          body: D(R`A + B = \pi - C \;\Rightarrow\; \tfrac{A+B}{2} = \tfrac{\pi}{2} - \tfrac{C}{2} \;\Rightarrow\; \cos\tfrac{A+B}{2} = \sin\tfrac{C}{2},\quad \sin\tfrac{A+B}{2} = \cos\tfrac{C}{2}`)
        },
        {
          title: 'Step 2: Pair cos A + cos B (sum to product)',
          why: 'Replaces a sum of cosines with a product containing cos((A+B)/2) = sin(C/2).',
          body: D(R`\cos A + \cos B = 2\cos\tfrac{A+B}{2}\cos\tfrac{A-B}{2} = 2\sin\tfrac{C}{2}\cos\tfrac{A-B}{2}`)
        },
        {
          title: 'Step 3: Write cos C with a half angle',
          why: 'Out of the three cos C forms, 1 − 2sin²(C/2) is chosen because it produces sin(C/2) to factor out.',
          body: D(R`\cos C = 1 - 2\sin^2\tfrac{C}{2}`)
            + D(R`\text{LHS} = 2\sin\tfrac{C}{2}\cos\tfrac{A-B}{2} - 1 + 2\sin^2\tfrac{C}{2} = -1 + 2\sin\tfrac{C}{2}\Big[\cos\tfrac{A-B}{2} + \sin\tfrac{C}{2}\Big]`)
        },
        {
          title: 'Step 4: Replace sin(C/2) inside the bracket and combine',
          why: 'Turns sin(C/2) back into cos((A+B)/2) so sum-to-product separates A/2 and B/2.',
          body: D(R`\cos\tfrac{A-B}{2} + \cos\tfrac{A+B}{2} = 2\cos\tfrac{A}{2}\cos\tfrac{B}{2}`)
            + D(R`\text{LHS} = -1 + 4\cos\tfrac{A}{2}\cos\tfrac{B}{2}\sin\tfrac{C}{2} = \text{RHS}`)
        }
      ],
      answer: T(R`\cos A + \cos B - \cos C = -1 + 4\cos\tfrac{A}{2}\cos\tfrac{B}{2}\sin\tfrac{C}{2}`),
      intuition: `<strong>The pattern for Q1–Q14:</strong> pair two terms with sum-to-product, use the angle condition to turn ${T(R`\tfrac{A+B}{2}`)} into the third angle, write the third term with a double-angle formula so a common factor appears, then apply sum-to-product once more inside the bracket.`
    },
    {
      id: 2,
      ref: 'Q2',
      section: S1,
      shortTitle: 'cos²(A/2) + cos²(B/2) + cos²(C/2)',
      tag: 'A + B + C = 180°',
      question: R`If \(A + B + C = 180^\circ\), then prove that \(\cos^2\frac{A}{2} + \cos^2\frac{B}{2} + \cos^2\frac{C}{2} = 2\left(1 + \sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}\right)\).`,
      quiz: num('Check it: for A = B = C = 60°, what is the left-hand side?', 2.25, 0.005, 'e.g. 9/4'),
      steps: [
        {
          title: 'Step 1: Combine the first two squares',
          body: `<p>Use ${T(R`\cos^2 x - \sin^2 y = \cos(x+y)\cos(x-y)`)}:</p>`
            + D(R`\cos^2\tfrac{A}{2} + \cos^2\tfrac{B}{2} = 1 + \Big(\cos^2\tfrac{A}{2} - \sin^2\tfrac{B}{2}\Big) = 1 + \cos\tfrac{A+B}{2}\cos\tfrac{A-B}{2}`)
        },
        {
          title: 'Step 2: Use A + B = 180° − C',
          body: D(R`\cos\tfrac{A+B}{2} = \cos\big(90^\circ - \tfrac{C}{2}\big) = \sin\tfrac{C}{2}`)
            + D(R`\cos^2\tfrac{A}{2} + \cos^2\tfrac{B}{2} = 1 + \sin\tfrac{C}{2}\cos\tfrac{A-B}{2}`)
        },
        {
          title: 'Step 3: Add the third term',
          body: D(R`\text{LHS} = 1 + \sin\tfrac{C}{2}\cos\tfrac{A-B}{2} + 1 - \sin^2\tfrac{C}{2} = 2 + \sin\tfrac{C}{2}\Big[\cos\tfrac{A-B}{2} - \sin\tfrac{C}{2}\Big]`)
        },
        {
          title: 'Step 4: Replace sin(C/2) and use cos x − cos y',
          body: D(R`\cos\tfrac{A-B}{2} - \cos\tfrac{A+B}{2} = 2\sin\tfrac{A}{2}\sin\tfrac{B}{2}`)
            + D(R`\text{LHS} = 2 + 2\sin\tfrac{A}{2}\sin\tfrac{B}{2}\sin\tfrac{C}{2} = 2\Big(1 + \sin\tfrac{A}{2}\sin\tfrac{B}{2}\sin\tfrac{C}{2}\Big)`)
        }
      ],
      answer: T(R`\cos^2\tfrac{A}{2} + \cos^2\tfrac{B}{2} + \cos^2\tfrac{C}{2} = 2\left(1 + \sin\tfrac{A}{2}\sin\tfrac{B}{2}\sin\tfrac{C}{2}\right)`),
      intuition: `<strong>Shortcut:</strong> ${T(R`\cos^2\tfrac{x}{2} = \tfrac{1 + \cos x}{2}`)}, so the left side is ${T(R`\tfrac{3}{2} + \tfrac{1}{2}(\cos A + \cos B + \cos C)`)}. Q3 gives the bracket as ${T(R`1 + 4\sin\tfrac{A}{2}\sin\tfrac{B}{2}\sin\tfrac{C}{2}`)}, which leads to the same result.`
    },
    {
      id: 3,
      ref: 'Q3',
      section: S1,
      shortTitle: 'cos A + cos B + cos C',
      tag: 'A + B + C = π',
      question: R`If A, B, C are angles in a triangle, then prove that \(\cos A + \cos B + \cos C = 1 + 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}\).`,
      quiz: num('Check it: for A = B = C = 60°, what is cos A + cos B + cos C?', 1.5, 0.005, 'e.g. 3/2'),
      steps: [
        {
          title: 'Step 1: Pair cos A + cos B',
          body: D(R`\cos A + \cos B = 2\cos\tfrac{A+B}{2}\cos\tfrac{A-B}{2} = 2\sin\tfrac{C}{2}\cos\tfrac{A-B}{2}`)
            + `<p>since ${T(R`\tfrac{A+B}{2} = \tfrac{\pi}{2} - \tfrac{C}{2}`)}.</p>`
        },
        {
          title: 'Step 2: Write cos C = 1 − 2 sin²(C/2)',
          body: D(R`\text{LHS} = 1 + 2\sin\tfrac{C}{2}\Big[\cos\tfrac{A-B}{2} - \sin\tfrac{C}{2}\Big]`)
        },
        {
          title: 'Step 3: Replace sin(C/2) = cos((A + B)/2)',
          body: D(R`\cos\tfrac{A-B}{2} - \cos\tfrac{A+B}{2} = 2\sin\tfrac{A}{2}\sin\tfrac{B}{2}`)
            + D(R`\text{LHS} = 1 + 4\sin\tfrac{A}{2}\sin\tfrac{B}{2}\sin\tfrac{C}{2} = \text{RHS}`)
        }
      ],
      answer: T(R`\cos A + \cos B + \cos C = 1 + 4\sin\tfrac{A}{2}\sin\tfrac{B}{2}\sin\tfrac{C}{2}`),
      intuition: `<strong>Compare with Q1:</strong> changing the sign of ${T(R`\cos C`)} flips the sign inside the bracket, so ${T(R`\cos x + \cos y`)} becomes ${T(R`\cos x - \cos y`)} and the cosines of half-angles become sines.`
    },
    {
      id: 4,
      ref: 'Q4',
      section: S1,
      shortTitle: 'cos(A/2) + cos(B/2) − cos(C/2)',
      tag: 'Triangle • Quarter Angles',
      question: R`In triangle ABC, prove that \(\cos\frac{A}{2} + \cos\frac{B}{2} - \cos\frac{C}{2} = 4\cos\frac{\pi + A}{4}\cos\frac{\pi + B}{4}\cos\frac{\pi - C}{4}\).`,
      quiz: num('Check it: for A = B = C = 60°, what is the left-hand side? (2 decimals)', Math.sqrt(3) / 2, 0.01, 'e.g. 0.87'),
      steps: [
        {
          title: 'Step 1: Name the quarter angle',
          body: `<p>Let ${T(R`u = \tfrac{A+B}{4} = \tfrac{\pi - C}{4}`)}. Then ${T(R`\tfrac{C}{2} = \tfrac{\pi}{2} - 2u`)}, so</p>`
            + D(R`\cos\tfrac{C}{2} = \sin 2u = 2\sin u\cos u`)
        },
        {
          title: 'Step 2: Pair the first two terms',
          body: D(R`\cos\tfrac{A}{2} + \cos\tfrac{B}{2} = 2\cos\tfrac{A+B}{4}\cos\tfrac{A-B}{4} = 2\cos u\cos\tfrac{A-B}{4}`)
            + D(R`\text{LHS} = 2\cos u\Big[\cos\tfrac{A-B}{4} - \sin u\Big] = 2\cos u\Big[\cos\tfrac{A-B}{4} - \cos\big(\tfrac{\pi}{2} - u\big)\Big]`)
        },
        {
          title: 'Step 3: Difference of cosines',
          body: `<p>With ${T(R`\cos x - \cos y = 2\sin\tfrac{x+y}{2}\sin\tfrac{y-x}{2}`)}, ${T(R`x = \tfrac{A-B}{4}`)} and ${T(R`y = \tfrac{\pi}{2} - \tfrac{A+B}{4}`)}:</p>`
            + D(R`\tfrac{x+y}{2} = \tfrac{\pi - B}{4},\qquad \tfrac{y-x}{2} = \tfrac{\pi - A}{4}`)
            + D(R`\text{LHS} = 4\cos\tfrac{\pi - C}{4}\,\sin\tfrac{\pi - A}{4}\,\sin\tfrac{\pi - B}{4}`)
        },
        {
          title: 'Step 4: Turn the sines into cosines',
          body: D(R`\sin\tfrac{\pi - A}{4} = \cos\Big(\tfrac{\pi}{2} - \tfrac{\pi - A}{4}\Big) = \cos\tfrac{\pi + A}{4},\qquad \sin\tfrac{\pi - B}{4} = \cos\tfrac{\pi + B}{4}`)
            + D(R`\text{LHS} = 4\cos\tfrac{\pi + A}{4}\cos\tfrac{\pi + B}{4}\cos\tfrac{\pi - C}{4} = \text{RHS}`)
        }
      ],
      answer: T(R`\cos\tfrac{A}{2} + \cos\tfrac{B}{2} - \cos\tfrac{C}{2} = 4\cos\tfrac{\pi + A}{4}\cos\tfrac{\pi + B}{4}\cos\tfrac{\pi - C}{4}`),
      intuition: `<strong>Same pattern, half the angles:</strong> the constraint now reads ${T(R`\tfrac{A}{2} + \tfrac{B}{2} + \tfrac{C}{2} = \tfrac{\pi}{2}`)}, so the "half angles" in the answer become quarter angles. Naming ${T('u')} keeps the algebra readable.`
    },
    {
      id: 5,
      ref: 'Q5',
      section: S1,
      shortTitle: 'sin(S − A) + sin(S − B) + sin C',
      tag: 'A + B + C = 2S',
      question: R`If \(A + B + C = 2S\), then prove that \(\sin(S - A) + \sin(S - B) + \sin C = 4\cos\frac{S - A}{2}\cos\frac{S - B}{2}\sin\frac{C}{2}\).`,
      quiz: num('Check it: for A = B = C = 60° (so S = 90°), what is the left-hand side? (2 decimals)', 1 + Math.sqrt(3) / 2, 0.01, 'e.g. 1.87'),
      steps: [
        {
          title: 'Step 1: Pair the first two sines',
          body: D(R`\sin(S - A) + \sin(S - B) = 2\sin\tfrac{2S - A - B}{2}\cos\tfrac{B - A}{2} = 2\sin\tfrac{C}{2}\cos\tfrac{A - B}{2}`)
            + `<p>because ${T('2S - A - B = C')}.</p>`
        },
        {
          title: 'Step 2: Double angle for sin C',
          body: D(R`\sin C = 2\sin\tfrac{C}{2}\cos\tfrac{C}{2}`)
            + D(R`\text{LHS} = 2\sin\tfrac{C}{2}\Big[\cos\tfrac{A-B}{2} + \cos\tfrac{C}{2}\Big]`)
        },
        {
          title: 'Step 3: Sum of cosines in the bracket',
          body: D(R`\tfrac{1}{2}\Big(\tfrac{A-B}{2} + \tfrac{C}{2}\Big) = \tfrac{A - B + C}{4} = \tfrac{2S - 2B}{4} = \tfrac{S - B}{2},\qquad \tfrac{1}{2}\Big(\tfrac{A-B}{2} - \tfrac{C}{2}\Big) = \tfrac{A - S}{2}`)
            + D(R`\cos\tfrac{A-B}{2} + \cos\tfrac{C}{2} = 2\cos\tfrac{S-B}{2}\cos\tfrac{S-A}{2}`)
        },
        {
          title: 'Step 4: Conclude',
          body: D(R`\text{LHS} = 4\cos\tfrac{S-A}{2}\cos\tfrac{S-B}{2}\sin\tfrac{C}{2} = \text{RHS}`)
        }
      ],
      answer: T(R`\sin(S - A) + \sin(S - B) + \sin C = 4\cos\tfrac{S - A}{2}\cos\tfrac{S - B}{2}\sin\tfrac{C}{2}`),
      intuition: `<strong>Why 2S?</strong> In a triangle ${T('S = 90^\\circ')}, but the proof only uses ${T('A + B + C = 2S')}, so it holds for any three angles. Cosine is even, which is why ${T(R`\cos\tfrac{A-S}{2} = \cos\tfrac{S-A}{2}`)}.`
    },
    {
      id: 6,
      ref: 'Q6',
      section: S1,
      shortTitle: 'cos(S − A) + cos(S − B) + cos C',
      tag: 'A + B + C = 2S',
      question: R`If \(A + B + C = 2S\), then prove that \(\cos(S - A) + \cos(S - B) + \cos C = -1 + 4\cos\frac{S - A}{2}\cos\frac{S - B}{2}\cos\frac{C}{2}\).`,
      quiz: num('Check it: for A = B = C = 60° (S = 90°), what is the left-hand side? (2 decimals)', Math.sqrt(3) + 0.5, 0.01, 'e.g. 2.23'),
      steps: [
        {
          title: 'Step 1: Pair the first two cosines',
          body: D(R`\cos(S - A) + \cos(S - B) = 2\cos\tfrac{C}{2}\cos\tfrac{A - B}{2}`)
        },
        {
          title: 'Step 2: Double angle for cos C',
          body: D(R`\cos C = 2\cos^2\tfrac{C}{2} - 1`)
            + D(R`\text{LHS} = -1 + 2\cos\tfrac{C}{2}\Big[\cos\tfrac{A-B}{2} + \cos\tfrac{C}{2}\Big]`)
        },
        {
          title: 'Step 3: Same bracket as Q5',
          body: D(R`\cos\tfrac{A-B}{2} + \cos\tfrac{C}{2} = 2\cos\tfrac{S-A}{2}\cos\tfrac{S-B}{2}`)
            + D(R`\text{LHS} = -1 + 4\cos\tfrac{S-A}{2}\cos\tfrac{S-B}{2}\cos\tfrac{C}{2} = \text{RHS}`)
        }
      ],
      answer: T(R`\cos(S - A) + \cos(S - B) + \cos C = -1 + 4\cos\tfrac{S - A}{2}\cos\tfrac{S - B}{2}\cos\tfrac{C}{2}`),
      intuition: `<strong>Twin of Q5:</strong> the first pair gives the same ${T(R`\cos\tfrac{A-B}{2}`)}; only the double-angle formula for the third term changes, and with it the ${T('-1')} and the final ${T(R`\cos\tfrac{C}{2}`)}.`
    },
    {
      id: 7,
      ref: 'Q7',
      section: S1,
      shortTitle: 'cos 2A + cos 2B + cos 2C',
      tag: 'A + B + C = 3π/2',
      question: R`If \(A + B + C = \frac{3\pi}{2}\), prove that \(\cos 2A + \cos 2B + \cos 2C = 1 - 4\sin A\sin B\sin C\).`,
      quiz: num('Check it: A = B = C = 90° satisfies the condition. What is cos 2A + cos 2B + cos 2C?', -3, 0.005),
      steps: [
        {
          title: 'Step 1: Translate the condition',
          body: D(R`A + B = \tfrac{3\pi}{2} - C \;\Rightarrow\; \cos(A + B) = -\sin C,\quad \sin C = -\cos(A+B)`)
        },
        {
          title: 'Step 2: Pair cos 2A + cos 2B',
          body: D(R`\cos 2A + \cos 2B = 2\cos(A+B)\cos(A-B) = -2\sin C\cos(A-B)`)
        },
        {
          title: 'Step 3: cos 2C = 1 − 2 sin² C',
          body: D(R`\text{LHS} = 1 - 2\sin C\big[\cos(A - B) + \sin C\big] = 1 - 2\sin C\big[\cos(A - B) - \cos(A + B)\big]`)
        },
        {
          title: 'Step 4: Difference of cosines',
          body: D(R`\cos(A - B) - \cos(A + B) = 2\sin A\sin B`)
            + D(R`\text{LHS} = 1 - 4\sin A\sin B\sin C = \text{RHS}`)
        }
      ],
      answer: T(R`\cos 2A + \cos 2B + \cos 2C = 1 - 4\sin A\sin B\sin C`),
      intuition: `<strong>Compare with Q14:</strong> there ${T(R`A + B + C = \tfrac{\pi}{2}`)} and the sign in front of the product is ${T('+')}. Moving the total by ${T(R`\pi`)} flips ${T('\\cos(A+B)')} and with it the sign.`
    },
    {
      id: 8,
      ref: 'Q8',
      section: S1,
      shortTitle: 'sin(A/2) + sin(B/2) − sin(C/2)',
      tag: 'Triangle • Quarter Angles',
      question: R`In triangle ABC, prove that \(\sin\frac{A}{2} + \sin\frac{B}{2} - \sin\frac{C}{2} = -1 + 4\cos\frac{\pi - A}{4}\cos\frac{\pi - B}{4}\sin\frac{\pi - C}{4}\).`,
      quiz: num('Check it: for A = B = C = 60°, what is the left-hand side?', 0.5, 0.005, 'e.g. 1/2'),
      steps: [
        {
          title: 'Step 1: Name the quarter angle',
          body: `<p>Let ${T(R`u = \tfrac{A+B}{4} = \tfrac{\pi - C}{4}`)}. Then ${T(R`\tfrac{C}{2} = \tfrac{\pi}{2} - 2u`)}, so</p>`
            + D(R`\sin\tfrac{C}{2} = \cos 2u = 1 - 2\sin^2 u`)
        },
        {
          title: 'Step 2: Pair the first two terms',
          body: D(R`\sin\tfrac{A}{2} + \sin\tfrac{B}{2} = 2\sin\tfrac{A+B}{4}\cos\tfrac{A-B}{4} = 2\sin u\cos\tfrac{A-B}{4}`)
            + D(R`\text{LHS} = -1 + 2\sin u\Big[\cos\tfrac{A-B}{4} + \sin u\Big] = -1 + 2\sin u\Big[\cos\tfrac{A-B}{4} + \cos\big(\tfrac{\pi}{2} - u\big)\Big]`)
        },
        {
          title: 'Step 3: Sum of cosines',
          body: `<p>With ${T(R`x = \tfrac{A-B}{4}`)} and ${T(R`y = \tfrac{\pi}{2} - \tfrac{A+B}{4}`)}: ${T(R`\tfrac{x+y}{2} = \tfrac{\pi - B}{4}`)} and ${T(R`\tfrac{x-y}{2} = \tfrac{A - \pi}{4}`)}, so</p>`
            + D(R`\cos x + \cos y = 2\cos\tfrac{\pi - B}{4}\cos\tfrac{\pi - A}{4}`)
        },
        {
          title: 'Step 4: Conclude',
          body: D(R`\text{LHS} = -1 + 4\cos\tfrac{\pi - A}{4}\cos\tfrac{\pi - B}{4}\sin\tfrac{\pi - C}{4} = \text{RHS}`)
        }
      ],
      answer: T(R`\sin\tfrac{A}{2} + \sin\tfrac{B}{2} - \sin\tfrac{C}{2} = -1 + 4\cos\tfrac{\pi - A}{4}\cos\tfrac{\pi - B}{4}\sin\tfrac{\pi - C}{4}`),
      intuition: `<strong>Sine version of Q4:</strong> the third term now needs ${T(R`\cos 2u = 1 - 2\sin^2 u`)}, which brings in the ${T('-1')} and leaves ${T(R`\sin u`)} as the common factor.`
    },
    {
      id: 9,
      ref: 'Q9',
      section: S1,
      shortTitle: 'sin 2A − sin 2B + sin 2C',
      tag: 'A + B + C = π',
      question: R`If A, B, C are angles in a triangle, then prove that \(\sin 2A - \sin 2B + \sin 2C = 4\cos A\sin B\cos C\).`,
      quiz: num('Check it: for A = B = C = 60°, what is sin 2A − sin 2B + sin 2C? (2 decimals)', Math.sqrt(3) / 2, 0.01, 'e.g. 0.87'),
      steps: [
        {
          title: 'Step 1: Pair sin 2A − sin 2B',
          body: D(R`\sin 2A - \sin 2B = 2\cos(A + B)\sin(A - B) = -2\cos C\sin(A - B)`)
            + `<p>since ${T(R`\cos(A + B) = \cos(\pi - C) = -\cos C`)}.</p>`
        },
        {
          title: 'Step 2: sin 2C = 2 sin C cos C',
          body: D(R`\text{LHS} = 2\cos C\big[\sin C - \sin(A - B)\big] = 2\cos C\big[\sin(A + B) - \sin(A - B)\big]`)
            + `<p>using ${T(R`\sin C = \sin(\pi - C) = \sin(A + B)`)}.</p>`
        },
        {
          title: 'Step 3: Difference of sines',
          body: D(R`\sin(A + B) - \sin(A - B) = 2\cos A\sin B`)
            + D(R`\text{LHS} = 4\cos A\sin B\cos C = \text{RHS}`)
        }
      ],
      answer: T(R`\sin 2A - \sin 2B + \sin 2C = 4\cos A\sin B\cos C`),
      intuition: `<strong>Watch the minus sign:</strong> the subtracted angle B is the one that ends up as a sine on the right; the other two stay as cosines.`
    },

    // ---------------------------------------------------------------- Q10–Q14
    {
      id: 10,
      ref: 'Q10 (i)',
      section: S2,
      shortTitle: 'sin²A + sin²B + sin²C',
      tag: 'A + B + C = 90°',
      question: R`If \(A + B + C = 90^\circ\), then show that \(\sin^2 A + \sin^2 B + \sin^2 C = 1 - 2\sin A\sin B\sin C\).`,
      quiz: num('Check it: for A = B = C = 30°, what is sin²A + sin²B + sin²C?', 0.75, 0.005, 'e.g. 3/4'),
      steps: [
        {
          title: 'Step 1: Combine the first two squares',
          body: D(R`\sin^2 A + \sin^2 B = 1 - \big(\cos^2 A - \sin^2 B\big) = 1 - \cos(A + B)\cos(A - B)`)
        },
        {
          title: 'Step 2: Use A + B = 90° − C',
          body: D(R`\cos(A + B) = \sin C \;\Rightarrow\; \sin^2 A + \sin^2 B = 1 - \sin C\cos(A - B)`)
        },
        {
          title: 'Step 3: Add sin² C and factor',
          body: D(R`\text{LHS} = 1 - \sin C\big[\cos(A - B) - \sin C\big] = 1 - \sin C\big[\cos(A - B) - \cos(A + B)\big]`)
        },
        {
          title: 'Step 4: Difference of cosines',
          body: D(R`\cos(A - B) - \cos(A + B) = 2\sin A\sin B \;\Rightarrow\; \text{LHS} = 1 - 2\sin A\sin B\sin C`)
        }
      ],
      answer: T(R`\sin^2 A + \sin^2 B + \sin^2 C = 1 - 2\sin A\sin B\sin C`),
      intuition: `<strong>Key identity:</strong> ${T(R`\cos^2 A - \sin^2 B = \cos(A+B)\cos(A-B)`)} turns a sum of squares into a product, ready for the angle condition.`
    },
    {
      id: 11,
      ref: 'Q10 (ii)',
      section: S2,
      shortTitle: 'sin 2A + sin 2B + sin 2C',
      tag: 'A + B + C = 90°',
      question: R`If \(A + B + C = 90^\circ\), then show that \(\sin 2A + \sin 2B + \sin 2C = 4\cos A\cos B\cos C\).`,
      quiz: num('Check it: for A = B = C = 30°, what is sin 2A + sin 2B + sin 2C? (2 decimals)', (3 * Math.sqrt(3)) / 2, 0.01, 'e.g. 2.60'),
      steps: [
        {
          title: 'Step 1: Pair sin 2A + sin 2B',
          body: D(R`\sin 2A + \sin 2B = 2\sin(A + B)\cos(A - B) = 2\cos C\cos(A - B)`)
            + `<p>since ${T(R`\sin(A + B) = \sin(90^\circ - C) = \cos C`)}.</p>`
        },
        {
          title: 'Step 2: sin 2C = 2 sin C cos C',
          body: D(R`\text{LHS} = 2\cos C\big[\cos(A - B) + \sin C\big] = 2\cos C\big[\cos(A - B) + \cos(A + B)\big]`)
        },
        {
          title: 'Step 3: Sum of cosines',
          body: D(R`\cos(A - B) + \cos(A + B) = 2\cos A\cos B \;\Rightarrow\; \text{LHS} = 4\cos A\cos B\cos C`)
        }
      ],
      answer: T(R`\sin 2A + \sin 2B + \sin 2C = 4\cos A\cos B\cos C`),
      intuition: `<strong>Compare:</strong> for a triangle (${T('A + B + C = 180^\\circ')}) the same sum equals ${T(R`4\sin A\sin B\sin C`)}. The ${T('90^\\circ')} condition swaps every sine for a cosine.`
    },
    {
      id: 12,
      ref: 'Q11',
      section: S2,
      shortTitle: 'cos²A + cos²B + cos²C',
      tag: 'A + B + C = 0',
      question: R`If \(A + B + C = 0^\circ\), then prove that \(\cos^2 A + \cos^2 B + \cos^2 C = 1 + 2\cos A\cos B\cos C\).`,
      quiz: num('Check it: A = B = 60°, C = −120°. What is cos²A + cos²B + cos²C?', 0.75, 0.005, 'e.g. 3/4'),
      steps: [
        {
          title: 'Step 1: Combine the first two squares',
          body: D(R`\cos^2 A + \cos^2 B = 1 + \big(\cos^2 A - \sin^2 B\big) = 1 + \cos(A + B)\cos(A - B)`)
        },
        {
          title: 'Step 2: Use A + B = −C',
          body: D(R`\cos(A + B) = \cos(-C) = \cos C`)
            + D(R`\text{LHS} = 1 + \cos C\big[\cos(A - B) + \cos C\big] = 1 + \cos C\big[\cos(A - B) + \cos(A + B)\big]`)
        },
        {
          title: 'Step 3: Sum of cosines',
          body: D(R`\cos(A - B) + \cos(A + B) = 2\cos A\cos B \;\Rightarrow\; \text{LHS} = 1 + 2\cos A\cos B\cos C`)
        }
      ],
      answer: T(R`\cos^2 A + \cos^2 B + \cos^2 C = 1 + 2\cos A\cos B\cos C`),
      intuition: `<strong>Same identity, other condition:</strong> because cosine is even, ${T('\\cos C = \\cos(A+B)')} whether ${T('A + B + C = 0')} or ${T('A + B = C')}. That's all the proof uses.`
    },
    {
      id: 13,
      ref: 'Q12',
      section: S2,
      shortTitle: 'sin A + sin B + sin C',
      tag: 'A + B + C = π',
      question: R`If A, B, C are angles in a triangle, then prove that \(\sin A + \sin B + \sin C = 4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}\).`,
      quiz: num('Check it: for A = B = C = 60°, what is sin A + sin B + sin C? (2 decimals)', (3 * Math.sqrt(3)) / 2, 0.01, 'e.g. 2.60'),
      steps: [
        {
          title: 'Step 1: Pair sin A + sin B',
          body: D(R`\sin A + \sin B = 2\sin\tfrac{A+B}{2}\cos\tfrac{A-B}{2} = 2\cos\tfrac{C}{2}\cos\tfrac{A-B}{2}`)
        },
        {
          title: 'Step 2: Double angle for sin C',
          body: D(R`\sin C = 2\sin\tfrac{C}{2}\cos\tfrac{C}{2} = 2\cos\tfrac{C}{2}\cos\tfrac{A+B}{2}`)
            + D(R`\text{LHS} = 2\cos\tfrac{C}{2}\Big[\cos\tfrac{A-B}{2} + \cos\tfrac{A+B}{2}\Big]`)
        },
        {
          title: 'Step 3: Sum of cosines',
          body: D(R`\cos\tfrac{A-B}{2} + \cos\tfrac{A+B}{2} = 2\cos\tfrac{A}{2}\cos\tfrac{B}{2} \;\Rightarrow\; \text{LHS} = 4\cos\tfrac{A}{2}\cos\tfrac{B}{2}\cos\tfrac{C}{2}`)
        }
      ],
      answer: T(R`\sin A + \sin B + \sin C = 4\cos\tfrac{A}{2}\cos\tfrac{B}{2}\cos\tfrac{C}{2}`),
      intuition: `<strong>Reference result:</strong> this and Q3 are the two "standard" triangle identities; many others reduce to them.`
    },
    {
      id: 14,
      ref: 'Q13',
      section: S2,
      shortTitle: 'sin 2A + sin 2B + sin 2C (sum 0)',
      tag: 'A + B + C = 0',
      question: R`If \(A + B + C = 0\), then prove that \(\sin 2A + \sin 2B + \sin 2C = -4\sin A\sin B\sin C\).`,
      quiz: num('Check it: A = B = 60°, C = −120°. What is sin 2A + sin 2B + sin 2C? (2 decimals)', (3 * Math.sqrt(3)) / 2, 0.01, 'e.g. 2.60'),
      steps: [
        {
          title: 'Step 1: Pair sin 2A + sin 2B',
          body: D(R`\sin 2A + \sin 2B = 2\sin(A + B)\cos(A - B) = -2\sin C\cos(A - B)`)
            + `<p>since ${T(R`\sin(A + B) = \sin(-C) = -\sin C`)}.</p>`
        },
        {
          title: 'Step 2: sin 2C = 2 sin C cos C, with cos C = cos(A + B)',
          body: D(R`\text{LHS} = -2\sin C\big[\cos(A - B) - \cos(A + B)\big]`)
        },
        {
          title: 'Step 3: Difference of cosines',
          body: D(R`\cos(A - B) - \cos(A + B) = 2\sin A\sin B \;\Rightarrow\; \text{LHS} = -4\sin A\sin B\sin C`)
        }
      ],
      answer: T(R`\sin 2A + \sin 2B + \sin 2C = -4\sin A\sin B\sin C`),
      intuition: `<strong>Sign check:</strong> with A = B = 60° and C = −120°, ${T(R`\sin C < 0`)}, so ${T(R`-4\sin A\sin B\sin C`)} is positive, matching the quiz value ${T(R`\tfrac{3\sqrt{3}}{2}`)}.`
    },
    {
      id: 15,
      ref: 'Q14',
      section: S2,
      shortTitle: 'cos 2A + cos 2B + cos 2C (sum π/2)',
      tag: 'A + B + C = π/2',
      question: R`If \(A + B + C = \frac{\pi}{2}\), then prove that \(\cos 2A + \cos 2B + \cos 2C = 1 + 4\sin A\sin B\sin C\).`,
      quiz: num('Check it: for A = B = C = 30°, what is cos 2A + cos 2B + cos 2C?', 1.5, 0.005, 'e.g. 3/2'),
      steps: [
        {
          title: 'Step 1: Pair cos 2A + cos 2B',
          body: D(R`\cos 2A + \cos 2B = 2\cos(A + B)\cos(A - B) = 2\sin C\cos(A - B)`)
            + `<p>since ${T(R`\cos(A + B) = \cos\big(\tfrac{\pi}{2} - C\big) = \sin C`)}.</p>`
        },
        {
          title: 'Step 2: cos 2C = 1 − 2 sin² C',
          body: D(R`\text{LHS} = 1 + 2\sin C\big[\cos(A - B) - \sin C\big] = 1 + 2\sin C\big[\cos(A - B) - \cos(A + B)\big]`)
        },
        {
          title: 'Step 3: Difference of cosines',
          body: D(R`\cos(A - B) - \cos(A + B) = 2\sin A\sin B \;\Rightarrow\; \text{LHS} = 1 + 4\sin A\sin B\sin C`)
        }
      ],
      answer: T(R`\cos 2A + \cos 2B + \cos 2C = 1 + 4\sin A\sin B\sin C`),
      intuition: `<strong>See Q7:</strong> the same steps with ${T(R`A + B + C = \tfrac{3\pi}{2}`)} give ${T(R`1 - 4\sin A\sin B\sin C`)}.`
    },

    // ---------------------------------------------------------------- Q15–Q16
    {
      id: 16,
      ref: 'Q15',
      section: S3,
      shortTitle: 'tan(π/4 − α) = m tan(π/4 + β)',
      tag: 'Componendo–Dividendo',
      question: R`Suppose \(\alpha - \beta\) is not an odd multiple of \(\frac{\pi}{2}\), and m is a non-zero real number such that \(m \neq -1\) and \(\dfrac{\sin(\alpha + \beta)}{\cos(\alpha - \beta)} = \dfrac{1 - m}{1 + m}\). Then prove that \(\tan\left(\frac{\pi}{4} - \alpha\right) = m\tan\left(\frac{\pi}{4} + \beta\right)\).`,
      quiz: {
        type: 'mcq',
        prompt: 'Componendo–dividendo applied to the given ratio gives m = …',
        options: [
          'cos(α − β) − sin(α + β)  over  cos(α − β) + sin(α + β)',
          'cos(α − β) + sin(α + β)  over  cos(α − β) − sin(α + β)',
          'sin(α + β) − cos(α − β)  over  sin(α + β) + cos(α − β)',
          'sin(α + β) · cos(α − β)'
        ],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Solve for m (componendo–dividendo)',
          body: `<p>If ${T(R`\frac{s}{c} = \frac{1 - m}{1 + m}`)} then ${T(R`m = \frac{c - s}{c + s}`)}, so</p>`
            + D(R`m = \frac{\cos(\alpha - \beta) - \sin(\alpha + \beta)}{\cos(\alpha - \beta) + \sin(\alpha + \beta)}`)
        },
        {
          title: 'Step 2: Write the sine as a cosine',
          body: D(R`\sin(\alpha + \beta) = \cos\Big(\tfrac{\pi}{2} - \alpha - \beta\Big)`)
            + `<p>With ${T(R`x = \alpha - \beta`)} and ${T(R`y = \tfrac{\pi}{2} - \alpha - \beta`)}: ${T(R`\tfrac{x + y}{2} = \tfrac{\pi}{4} - \beta`)} and ${T(R`\tfrac{x - y}{2} = \alpha - \tfrac{\pi}{4}`)}.</p>`
        },
        {
          title: 'Step 3: Sum and difference to product',
          body: D(R`\cos x - \cos y = 2\sin\Big(\tfrac{\pi}{4} - \beta\Big)\sin\Big(\tfrac{\pi}{4} - \alpha\Big),\qquad \cos x + \cos y = 2\cos\Big(\tfrac{\pi}{4} - \beta\Big)\cos\Big(\tfrac{\pi}{4} - \alpha\Big)`)
            + D(R`m = \tan\Big(\tfrac{\pi}{4} - \alpha\Big)\tan\Big(\tfrac{\pi}{4} - \beta\Big)`)
        },
        {
          title: 'Step 4: Complementary angles',
          body: D(R`\tan\Big(\tfrac{\pi}{4} - \beta\Big) = \cot\Big(\tfrac{\pi}{4} + \beta\Big) = \frac{1}{\tan\big(\tfrac{\pi}{4} + \beta\big)}`)
            + D(R`m = \frac{\tan\big(\tfrac{\pi}{4} - \alpha\big)}{\tan\big(\tfrac{\pi}{4} + \beta\big)} \;\Rightarrow\; \tan\Big(\tfrac{\pi}{4} - \alpha\Big) = m\tan\Big(\tfrac{\pi}{4} + \beta\Big)`)
        }
      ],
      answer: T(R`\tan\left(\tfrac{\pi}{4} - \alpha\right) = m\tan\left(\tfrac{\pi}{4} + \beta\right)`),
      intuition: `<strong>Why the conditions:</strong> ${T(R`\alpha - \beta`)} not an odd multiple of ${T(R`\tfrac{\pi}{2}`)} keeps ${T(R`\cos(\alpha - \beta) \neq 0`)}, and ${T('m \\neq -1')} keeps ${T('1 + m \\neq 0')}, so the given ratio and the final tangents are defined.`
    },
    {
      id: 17,
      ref: 'Q16 (i)',
      section: S3,
      shortTitle: '(1 + tan A)(1 + tan B) = 2',
      tag: 'A + B = 45°',
      question: R`If \(A + B = 45^\circ\), then prove that \((1 + \tan A)(1 + \tan B) = 2\).`,
      concept: {
        title: 'Why A + B = 45° Forces (1 + tan A)(1 + tan B) = 2',
        why: `Expanding ${T('(1+\\tan A)(1+\\tan B)')} gives ${T('1 + (\\tan A + \\tan B + \\tan A\\tan B)')}. The expression ${T('\\tan A + \\tan B + \\tan A\\tan B')} comes directly from ${T('\\tan(A+B) = 1')}!`,
        formulaWhy: `How is ${T(R`\tan(A+B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}`)} derived?`,
        derivationSteps: [
          `Write ${T(R`\tan(A+B) = \frac{\sin(A+B)}{\cos(A+B)} = \frac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B}`)}.`,
          `Divide numerator and denominator by ${T('\\cos A\\cos B')} to convert every ratio into ${T('\\tan A, \\tan B')}.`,
          `Set ${T('A+B = 45^\\circ')} (${T('\\tan 45^\\circ = 1')}) and cross-multiply to get ${T('\\tan A + \\tan B + \\tan A\\tan B = 1')}.`
        ]
      },
      conceptVisual: {
        type: 'flow',
        title: 'From A + B = 45° to Product = 2',
        nodes: [
          { title: 'Angle Sum', expr: D(R`\tan(A+B) = \tan 45^\circ = 1`), via: 'Compound-angle tan formula', tone: 'blue' },
          { title: 'Cross-Multiply', expr: D(R`\tan A + \tan B + \tan A\tan B = 1`), via: 'Add 1 to both sides & factor', tone: 'green' },
          { title: 'Factor by Grouping', expr: D(R`(1 + \tan A)(1 + \tan B) = 1 + 1 = 2`), tone: 'amber' }
        ]
      },
      quiz: {
        type: 'mcq',
        prompt: 'tan(A + B) = 1 rearranges to…',
        options: ['tan A + tan B + tan A tan B = 1', 'tan A + tan B − tan A tan B = 1', 'tan A tan B = 1', 'tan A + tan B = 1'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Take tan of both sides',
          body: D(R`\tan(A + B) = \tan 45^\circ = 1 \;\Rightarrow\; \frac{\tan A + \tan B}{1 - \tan A\tan B} = 1`)
        },
        {
          title: 'Step 2: Clear the fraction',
          body: D(R`\tan A + \tan B + \tan A\tan B = 1`)
        },
        {
          title: 'Step 3: Expand the product',
          body: D(R`(1 + \tan A)(1 + \tan B) = 1 + (\tan A + \tan B + \tan A\tan B) = 1 + 1 = 2`)
        }
      ],
      answer: T(R`(1 + \tan A)(1 + \tan B) = 2`),
      intuition: `<strong>Famous consequence:</strong> with ${T('A = B = 22\\tfrac{1}{2}^\\circ')}, ${T(R`(1 + \tan 22\tfrac{1}{2}^\circ)^2 = 2`)}, so ${T(R`\tan 22\tfrac{1}{2}^\circ = \sqrt{2} - 1`)}.`
    },
    {
      id: 18,
      ref: 'Q16 (ii)',
      section: S3,
      shortTitle: '(cot A − 1)(cot B − 1) = 2',
      tag: 'A + B = 45°',
      question: R`If \(A + B = 45^\circ\), then prove that \((\cot A - 1)(\cot B - 1) = 2\).`,
      quiz: num('Check it with A = 15°, B = 30°: evaluate (cot A − 1)(cot B − 1). (2 decimals)', 2, 0.01),
      steps: [
        {
          title: 'Step 1: Take cot of both sides',
          body: D(R`\cot(A + B) = \cot 45^\circ = 1 \;\Rightarrow\; \frac{\cot A\cot B - 1}{\cot A + \cot B} = 1`)
        },
        {
          title: 'Step 2: Clear the fraction',
          body: D(R`\cot A\cot B - \cot A - \cot B = 1`)
        },
        {
          title: 'Step 3: Expand the product',
          body: D(R`(\cot A - 1)(\cot B - 1) = (\cot A\cot B - \cot A - \cot B) + 1 = 1 + 1 = 2`)
        }
      ],
      answer: T(R`(\cot A - 1)(\cot B - 1) = 2`),
      intuition: `<strong>Same idea as (i):</strong> pick the expansion formula whose rearrangement matches the product you need to expand.`
    },
    {
      id: 19,
      ref: 'Q16 (iii)',
      section: S3,
      shortTitle: '(1 − tan A)(1 + tan B) = 2',
      tag: 'A − B = 3π/4',
      question: R`If \(A - B = \frac{3\pi}{4}\), then show that \((1 - \tan A)(1 + \tan B) = 2\).`,
      quiz: {
        type: 'mcq',
        prompt: 'tan(A − B) = tan(3π/4) equals…',
        options: ['−1', '1', '√3', '0'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Take tan of both sides',
          body: D(R`\tan(A - B) = \tan\tfrac{3\pi}{4} = -1 \;\Rightarrow\; \frac{\tan A - \tan B}{1 + \tan A\tan B} = -1`)
        },
        {
          title: 'Step 2: Clear the fraction',
          body: D(R`\tan A - \tan B = -1 - \tan A\tan B \;\Rightarrow\; \tan B - \tan A = 1 + \tan A\tan B`)
        },
        {
          title: 'Step 3: Expand the product',
          body: D(R`(1 - \tan A)(1 + \tan B) = 1 + (\tan B - \tan A) - \tan A\tan B = 1 + 1 + \tan A\tan B - \tan A\tan B = 2`)
        }
      ],
      answer: T(R`(1 - \tan A)(1 + \tan B) = 2`),
      intuition: `<strong>Link to (i):</strong> ${T(R`A - \tfrac{3\pi}{4} = B`)} and ${T(R`\tan(\pi - x) = -\tan x`)}, so this is (i) in disguise, applied to the angles ${T(R`\pi - A`)} and ${T('B')}, which add up to ${T(R`\tfrac{\pi}{4}`)}.`
    },

    // ---------------------------------------------------------------- Q17–Q20
    {
      id: 20,
      ref: 'Q17',
      section: S4,
      shortTitle: '∏(1 + cos kπ/10) = 1/16',
      tag: 'Special Angles • Value',
      question: R`Prove that \(\left(1 + \cos\frac{\pi}{10}\right)\left(1 + \cos\frac{3\pi}{10}\right)\left(1 + \cos\frac{7\pi}{10}\right)\left(1 + \cos\frac{9\pi}{10}\right) = \frac{1}{16}\).`,
      quiz: num('Enter the value of the product:', 1 / 16, 0.001, 'e.g. 1/16'),
      steps: [
        {
          title: 'Step 1: Use supplementary angles',
          body: D(R`\cos\tfrac{9\pi}{10} = -\cos\tfrac{\pi}{10},\qquad \cos\tfrac{7\pi}{10} = -\cos\tfrac{3\pi}{10}`)
        },
        {
          title: 'Step 2: Pair into differences of squares',
          body: D(R`\text{LHS} = \Big(1 - \cos^2\tfrac{\pi}{10}\Big)\Big(1 - \cos^2\tfrac{3\pi}{10}\Big) = \sin^2\tfrac{\pi}{10}\,\sin^2\tfrac{3\pi}{10} = \sin^2 18^\circ\,\cos^2 36^\circ`)
        },
        {
          title: 'Step 3: Substitute the exact values',
          body: D(R`\sin 18^\circ = \frac{\sqrt{5} - 1}{4},\qquad \cos 36^\circ = \frac{\sqrt{5} + 1}{4}`)
            + D(R`\text{LHS} = \left(\frac{(\sqrt{5} - 1)(\sqrt{5} + 1)}{16}\right)^2 = \left(\frac{4}{16}\right)^2 = \frac{1}{16}`)
        }
      ],
      answer: T(R`\tfrac{1}{16}`),
      intuition: `<strong>Remember:</strong> ${T(R`\sin 54^\circ = \cos 36^\circ`)}, and the product ${T(R`\sin 18^\circ\cos 36^\circ = \tfrac{1}{4}`)} is worth knowing by heart.`
    },
    {
      id: 21,
      ref: 'Q18',
      section: S4,
      shortTitle: 'cos A cos 2A cos 4A cos 8A',
      tag: 'Doubling Trick • Hence',
      question: R`If A is not an integral multiple of \(\pi\), prove that \(\cos A\cos 2A\cos 4A\cos 8A = \dfrac{\sin 16A}{16\sin A}\) and hence deduce that \(\cos\frac{2\pi}{15}\cos\frac{4\pi}{15}\cos\frac{8\pi}{15}\cos\frac{16\pi}{15} = \frac{1}{16}\).`,
      quiz: num('Enter the value of cos(2π/15) cos(4π/15) cos(8π/15) cos(16π/15):', 1 / 16, 0.001, 'e.g. 1/16'),
      steps: [
        {
          group: 'Prove the identity',
          title: 'Step 1: Multiply by 2 sin A',
          body: `<p>${T(R`\sin A \neq 0`)} because A is not a multiple of ${T(R`\pi`)}. Use ${T(R`2\sin x\cos x = \sin 2x`)} four times:</p>`
            + D(R`2\sin A\cos A\cos 2A\cos 4A\cos 8A = \sin 2A\cos 2A\cos 4A\cos 8A`)
        },
        {
          group: 'Prove the identity',
          title: 'Step 2: Keep doubling',
          body: D(R`4\sin A\,(\ldots) = \sin 4A\cos 4A\cos 8A,\qquad 8\sin A\,(\ldots) = \sin 8A\cos 8A,\qquad 16\sin A\,(\ldots) = \sin 16A`)
            + D(R`\cos A\cos 2A\cos 4A\cos 8A = \frac{\sin 16A}{16\sin A}`)
        },
        {
          group: 'Hence deduce',
          title: 'Step 3: Put A = 2π/15',
          body: D(R`\cos\tfrac{2\pi}{15}\cos\tfrac{4\pi}{15}\cos\tfrac{8\pi}{15}\cos\tfrac{16\pi}{15} = \frac{\sin\tfrac{32\pi}{15}}{16\sin\tfrac{2\pi}{15}}`)
        },
        {
          group: 'Hence deduce',
          title: 'Step 4: Reduce the angle',
          body: D(R`\sin\tfrac{32\pi}{15} = \sin\Big(2\pi + \tfrac{2\pi}{15}\Big) = \sin\tfrac{2\pi}{15} \;\Rightarrow\; \text{product} = \frac{1}{16}`)
        }
      ],
      answer: `${T(R`\cos A\cos 2A\cos 4A\cos 8A = \dfrac{\sin 16A}{16\sin A}`)}; the product equals ${T(R`\tfrac{1}{16}`)}`,
      intuition: `<strong>The doubling trick:</strong> a product of cosines whose angles double is "telescoped" by one ${T(R`\sin A`)}. The same trick proves Q22 (i) and (ii).`
    },
    {
      id: 22,
      ref: 'Q19 (i)',
      section: S4,
      shortTitle: 'sin A sin(60° + A) sin(60° − A)',
      tag: 'Triple Angle',
      question: R`For \(A \in \mathbb{R}\), prove that \(\sin A\sin(60^\circ + A)\sin(60^\circ - A) = \frac{1}{4}\sin 3A\).`,
      quiz: num('Check it: with A = 30°, what is sin A sin(60° + A) sin(60° − A)?', 0.25, 0.005, 'e.g. 1/4'),
      steps: [
        {
          title: 'Step 1: Product of the outer two',
          body: D(R`\sin(60^\circ + A)\sin(60^\circ - A) = \sin^2 60^\circ - \sin^2 A = \tfrac{3}{4} - \sin^2 A`)
        },
        {
          title: 'Step 2: Multiply by sin A',
          body: D(R`\text{LHS} = \tfrac{3}{4}\sin A - \sin^3 A = \tfrac{1}{4}\big(3\sin A - 4\sin^3 A\big)`)
        },
        {
          title: 'Step 3: Triple-angle formula',
          body: D(R`3\sin A - 4\sin^3 A = \sin 3A \;\Rightarrow\; \text{LHS} = \tfrac{1}{4}\sin 3A`)
        }
      ],
      answer: T(R`\sin A\sin(60^\circ + A)\sin(60^\circ - A) = \tfrac{1}{4}\sin 3A`),
      intuition: `<strong>Tool used:</strong> ${T(R`\sin(x + y)\sin(x - y) = \sin^2 x - \sin^2 y`)}. Q19 (iii) applies this result at ${T('A = 20^\\circ')}.`
    },
    {
      id: 23,
      ref: 'Q19 (ii)',
      section: S4,
      shortTitle: 'cos A cos(60° + A) cos(60° − A)',
      tag: 'Triple Angle',
      question: R`For \(A \in \mathbb{R}\), prove that \(\cos A\cos(60^\circ + A)\cos(60^\circ - A) = \frac{1}{4}\cos 3A\).`,
      quiz: num('Check it: with A = 0°, what is cos A cos(60° + A) cos(60° − A)?', 0.25, 0.005, 'e.g. 1/4'),
      steps: [
        {
          title: 'Step 1: Product of the outer two',
          body: D(R`\cos(60^\circ + A)\cos(60^\circ - A) = \cos^2 A - \sin^2 60^\circ = \cos^2 A - \tfrac{3}{4}`)
        },
        {
          title: 'Step 2: Multiply by cos A',
          body: D(R`\text{LHS} = \cos^3 A - \tfrac{3}{4}\cos A = \tfrac{1}{4}\big(4\cos^3 A - 3\cos A\big)`)
        },
        {
          title: 'Step 3: Triple-angle formula',
          body: D(R`4\cos^3 A - 3\cos A = \cos 3A \;\Rightarrow\; \text{LHS} = \tfrac{1}{4}\cos 3A`)
        }
      ],
      answer: T(R`\cos A\cos(60^\circ + A)\cos(60^\circ - A) = \tfrac{1}{4}\cos 3A`),
      intuition: `<strong>Tool used:</strong> ${T(R`\cos(x + y)\cos(x - y) = \cos^2 x - \sin^2 y`)}. Dividing (i) by (ii) gives Q20.`
    },
    {
      id: 24,
      ref: 'Q19 (iii)',
      section: S4,
      shortTitle: 'sin 20° sin 40° sin 60° sin 80°',
      tag: 'Hence • Value',
      question: R`Hence deduce that \(\sin 20^\circ\sin 40^\circ\sin 60^\circ\sin 80^\circ = \frac{3}{16}\).`,
      quiz: num('Enter the value of sin 20° sin 40° sin 60° sin 80°:', 3 / 16, 0.001, 'e.g. 3/16'),
      steps: [
        {
          title: 'Step 1: Spot the pattern of Q19 (i)',
          body: D(R`\sin 40^\circ = \sin(60^\circ - 20^\circ),\qquad \sin 80^\circ = \sin(60^\circ + 20^\circ)`)
        },
        {
          title: 'Step 2: Apply Q19 (i) with A = 20°',
          body: D(R`\sin 20^\circ\sin 40^\circ\sin 80^\circ = \tfrac{1}{4}\sin 60^\circ = \tfrac{\sqrt{3}}{8}`)
        },
        {
          title: 'Step 3: Multiply by sin 60°',
          body: D(R`\text{LHS} = \tfrac{\sqrt{3}}{8}\cdot\tfrac{\sqrt{3}}{2} = \tfrac{3}{16}`)
        }
      ],
      answer: T(R`\tfrac{3}{16}`),
      intuition: `<strong>Recognising the pattern</strong> is the whole question: three angles ${T('A, 60^\\circ - A, 60^\\circ + A')} collapse to ${T(R`\tfrac{1}{4}\sin 3A`)}.`
    },
    {
      id: 25,
      ref: 'Q19 (iv)',
      section: S4,
      shortTitle: 'cos(π/9) cos(2π/9) cos(3π/9) cos(4π/9)',
      tag: 'Hence • Value',
      question: R`Hence deduce that \(\cos\frac{\pi}{9}\cos\frac{2\pi}{9}\cos\frac{3\pi}{9}\cos\frac{4\pi}{9} = \frac{1}{16}\).`,
      quiz: num('Enter the value of the product:', 1 / 16, 0.001, 'e.g. 1/16'),
      steps: [
        {
          title: 'Step 1: Convert to degrees',
          body: D(R`\cos\tfrac{\pi}{9}\cos\tfrac{2\pi}{9}\cos\tfrac{3\pi}{9}\cos\tfrac{4\pi}{9} = \cos 20^\circ\cos 40^\circ\cos 60^\circ\cos 80^\circ`)
        },
        {
          title: 'Step 2: Apply Q19 (ii) with A = 20°',
          body: D(R`\cos 20^\circ\cos(60^\circ - 20^\circ)\cos(60^\circ + 20^\circ) = \tfrac{1}{4}\cos 60^\circ = \tfrac{1}{8}`)
        },
        {
          title: 'Step 3: Multiply by cos 60°',
          body: D(R`\text{LHS} = \tfrac{1}{8}\cdot\tfrac{1}{2} = \tfrac{1}{16}`)
        }
      ],
      answer: T(R`\tfrac{1}{16}`),
      intuition: `<strong>Alternative:</strong> ${T(R`\cos 20^\circ\cos 40^\circ\cos 80^\circ`)} is also a doubling product (Q18 trick): ${T(R`\frac{\sin 160^\circ}{8\sin 20^\circ} = \tfrac{1}{8}`)}.`
    },
    {
      id: 26,
      ref: 'Q20',
      section: S4,
      shortTitle: 'tan A tan(60° + A) tan(60° − A)',
      tag: 'Triple Angle • Hence',
      question: R`If 3A is not an odd multiple of \(\frac{\pi}{2}\), prove that \(\tan A\tan(60^\circ + A)\tan(60^\circ - A) = \tan 3A\) and hence find the value of \(\tan 6^\circ\tan 42^\circ\tan 66^\circ\tan 78^\circ\).`,
      quiz: num('Enter the value of tan 6° tan 42° tan 66° tan 78°:', 1, 0.005),
      steps: [
        {
          group: 'Prove the identity',
          title: 'Step 1: Divide Q19 (i) by Q19 (ii)',
          body: D(R`\tan A\tan(60^\circ + A)\tan(60^\circ - A) = \frac{\sin A\sin(60^\circ + A)\sin(60^\circ - A)}{\cos A\cos(60^\circ + A)\cos(60^\circ - A)} = \frac{\tfrac{1}{4}\sin 3A}{\tfrac{1}{4}\cos 3A} = \tan 3A`)
            + `<p>${T(R`\cos 3A \neq 0`)} because 3A is not an odd multiple of ${T(R`\tfrac{\pi}{2}`)}.</p>`
        },
        {
          group: 'Hence find the value',
          title: 'Step 2: Use A = 6° and A = 18°',
          body: D(R`A = 6^\circ:\quad \tan 6^\circ\tan 66^\circ\tan 54^\circ = \tan 18^\circ \;\Rightarrow\; \tan 6^\circ\tan 66^\circ = \frac{\tan 18^\circ}{\tan 54^\circ}`)
            + D(R`A = 18^\circ:\quad \tan 18^\circ\tan 78^\circ\tan 42^\circ = \tan 54^\circ \;\Rightarrow\; \tan 42^\circ\tan 78^\circ = \frac{\tan 54^\circ}{\tan 18^\circ}`)
        },
        {
          group: 'Hence find the value',
          title: 'Step 3: Multiply',
          body: D(R`\tan 6^\circ\tan 42^\circ\tan 66^\circ\tan 78^\circ = \frac{\tan 18^\circ}{\tan 54^\circ}\cdot\frac{\tan 54^\circ}{\tan 18^\circ} = 1`)
        }
      ],
      answer: `${T(R`\tan A\tan(60^\circ + A)\tan(60^\circ - A) = \tan 3A`)}; ${T(R`\tan 6^\circ\tan 42^\circ\tan 66^\circ\tan 78^\circ = 1`)}`,
      intuition: `<strong>Finding the pairs:</strong> ${T('66^\\circ = 60^\\circ + 6^\\circ')} and ${T('78^\\circ = 60^\\circ + 18^\\circ')}, ${T('42^\\circ = 60^\\circ - 18^\\circ')}. The "missing" partners ${T('54^\\circ')} and ${T('18^\\circ')} appear in both triples and cancel.`
    },

    // ---------------------------------------------------------------- Q21–Q23
    {
      id: 27,
      ref: 'Q21 (i)',
      section: S5,
      shortTitle: 'Σ sin⁴(kπ/8) = 3/2',
      tag: 'Special Angles • Powers',
      question: R`Prove that \(\sin^4\frac{\pi}{8} + \sin^4\frac{3\pi}{8} + \sin^4\frac{5\pi}{8} + \sin^4\frac{7\pi}{8} = \frac{3}{2}\).`,
      quiz: num('Enter the value of the sum:', 1.5, 0.005, 'e.g. 3/2'),
      steps: [
        {
          title: 'Step 1: Fold the angles',
          body: D(R`\sin\tfrac{7\pi}{8} = \sin\tfrac{\pi}{8},\qquad \sin\tfrac{5\pi}{8} = \sin\tfrac{3\pi}{8} = \cos\tfrac{\pi}{8}`)
            + D(R`\text{LHS} = 2\Big(\sin^4\tfrac{\pi}{8} + \cos^4\tfrac{\pi}{8}\Big)`)
        },
        {
          title: 'Step 2: sin⁴x + cos⁴x = 1 − 2 sin²x cos²x',
          body: D(R`\sin^4 x + \cos^4 x = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x\cos^2 x = 1 - \tfrac{1}{2}\sin^2 2x`)
        },
        {
          title: 'Step 3: Put x = π/8',
          body: D(R`\text{LHS} = 2\Big(1 - \tfrac{1}{2}\sin^2\tfrac{\pi}{4}\Big) = 2\Big(1 - \tfrac{1}{4}\Big) = \tfrac{3}{2}`)
        }
      ],
      answer: T(R`\tfrac{3}{2}`),
      intuition: `<strong>Folding:</strong> ${T(R`\sin(\pi - x) = \sin x`)} and ${T(R`\sin(\tfrac{\pi}{2} - x) = \cos x`)} reduce the four angles to just ${T(R`\tfrac{\pi}{8}`)}.`
    },
    {
      id: 28,
      ref: 'Q21 (ii)',
      section: S5,
      shortTitle: 'Σ cos⁴(kπ/8) = 3/2',
      tag: 'Special Angles • Powers',
      question: R`Prove that \(\cos^4\frac{\pi}{8} + \cos^4\frac{3\pi}{8} + \cos^4\frac{5\pi}{8} + \cos^4\frac{7\pi}{8} = \frac{3}{2}\).`,
      quiz: num('Enter the value of the sum:', 1.5, 0.005, 'e.g. 3/2'),
      steps: [
        {
          title: 'Step 1: Fold the angles',
          body: D(R`\cos\tfrac{7\pi}{8} = -\cos\tfrac{\pi}{8},\qquad \cos\tfrac{5\pi}{8} = -\cos\tfrac{3\pi}{8},\qquad \cos\tfrac{3\pi}{8} = \sin\tfrac{\pi}{8}`)
            + `<p>Fourth powers remove the minus signs:</p>`
            + D(R`\text{LHS} = 2\Big(\cos^4\tfrac{\pi}{8} + \sin^4\tfrac{\pi}{8}\Big)`)
        },
        {
          title: 'Step 2: Same as Q21 (i)',
          body: D(R`\text{LHS} = 2\Big(1 - \tfrac{1}{2}\sin^2\tfrac{\pi}{4}\Big) = \tfrac{3}{2}`)
        }
      ],
      answer: T(R`\tfrac{3}{2}`),
      intuition: `<strong>Even powers:</strong> the negative cosines of obtuse angles don't matter once raised to the fourth power, so this sum is the same as (i).`
    },
    {
      id: 29,
      ref: 'Q21 (iii)',
      section: S5,
      shortTitle: 'cos²(π/10) + cos²(2π/5) + … = 2',
      tag: 'Special Angles • Squares',
      question: R`Show that \(\cos^2\frac{\pi}{10} + \cos^2\frac{2\pi}{5} + \cos^2\frac{3\pi}{5} + \cos^2\frac{9\pi}{10} = 2\).`,
      quiz: num('Enter the value of the sum:', 2, 0.005),
      steps: [
        {
          title: 'Step 1: Fold the angles',
          body: D(R`\cos\tfrac{9\pi}{10} = -\cos\tfrac{\pi}{10},\qquad \cos\tfrac{3\pi}{5} = -\cos\tfrac{2\pi}{5}`)
            + D(R`\text{LHS} = 2\Big(\cos^2\tfrac{\pi}{10} + \cos^2\tfrac{2\pi}{5}\Big)`)
        },
        {
          title: 'Step 2: Complementary angles',
          body: D(R`\tfrac{2\pi}{5} = \tfrac{\pi}{2} - \tfrac{\pi}{10} \;\Rightarrow\; \cos\tfrac{2\pi}{5} = \sin\tfrac{\pi}{10}`)
        },
        {
          title: 'Step 3: Pythagorean identity',
          body: D(R`\text{LHS} = 2\Big(\cos^2\tfrac{\pi}{10} + \sin^2\tfrac{\pi}{10}\Big) = 2`)
        }
      ],
      answer: T('2'),
      intuition: `<strong>In degrees:</strong> the angles are ${T('18^\\circ, 72^\\circ, 108^\\circ, 162^\\circ')}. ${T('18^\\circ')} and ${T('72^\\circ')} are complementary; the other two are their supplements.`
    },
    {
      id: 30,
      ref: 'Q22 (i)',
      section: S5,
      shortTitle: 'cos(2π/7) cos(4π/7) cos(8π/7) = 1/8',
      tag: 'Doubling Trick • Value',
      question: R`Prove that \(\cos\frac{2\pi}{7}\cos\frac{4\pi}{7}\cos\frac{8\pi}{7} = \frac{1}{8}\).`,
      quiz: num('Enter the value of the product:', 1 / 8, 0.001, 'e.g. 1/8'),
      steps: [
        {
          title: 'Step 1: The angles double',
          body: `<p>With ${T(R`A = \tfrac{2\pi}{7}`)} the product is ${T(R`\cos A\cos 2A\cos 4A`)}. Multiply and divide by ${T(R`2\sin A`)} three times (as in Q18):</p>`
            + D(R`\cos A\cos 2A\cos 4A = \frac{\sin 8A}{8\sin A}`)
        },
        {
          title: 'Step 2: Reduce the angle',
          body: D(R`\sin 8A = \sin\tfrac{16\pi}{7} = \sin\Big(2\pi + \tfrac{2\pi}{7}\Big) = \sin\tfrac{2\pi}{7} = \sin A`)
            + D(R`\text{LHS} = \frac{\sin A}{8\sin A} = \frac{1}{8}`)
        }
      ],
      answer: T(R`\tfrac{1}{8}`),
      intuition: `<strong>Why it works:</strong> doubling three times takes ${T(R`\tfrac{2\pi}{7}`)} to ${T(R`\tfrac{16\pi}{7}`)}, a full turn plus the original angle, so the sines cancel.`
    },
    {
      id: 31,
      ref: 'Q22 (ii)',
      section: S5,
      shortTitle: '∏ cos(kπ/11), k = 1…5 = 1/32',
      tag: 'Doubling Trick • Value',
      question: R`Prove that \(\cos\frac{\pi}{11}\cos\frac{2\pi}{11}\cos\frac{3\pi}{11}\cos\frac{4\pi}{11}\cos\frac{5\pi}{11} = \frac{1}{32}\).`,
      quiz: num('Enter the value of the product:', 1 / 32, 0.0005, 'e.g. 1/32'),
      steps: [
        {
          title: 'Step 1: Rewrite as a doubling product',
          body: `<p>Let ${T(R`A = \tfrac{\pi}{11}`)}. Then</p>`
            + D(R`\cos 8A = \cos\tfrac{8\pi}{11} = -\cos\tfrac{3\pi}{11},\qquad \cos 16A = \cos\tfrac{16\pi}{11} = \cos\tfrac{6\pi}{11} = -\cos\tfrac{5\pi}{11}`)
            + `<p>So ${T(R`\cos\tfrac{3\pi}{11} = -\cos 8A`)} and ${T(R`\cos\tfrac{5\pi}{11} = -\cos 16A`)}; the two minus signs cancel:</p>`
            + D(R`\text{LHS} = \cos A\cos 2A\cos 4A\cos 8A\cos 16A`)
        },
        {
          title: 'Step 2: Doubling trick with five factors',
          body: D(R`\cos A\cos 2A\cos 4A\cos 8A\cos 16A = \frac{\sin 32A}{32\sin A}`)
        },
        {
          title: 'Step 3: Reduce the angle',
          body: D(R`\sin 32A = \sin\tfrac{32\pi}{11} = \sin\Big(2\pi + \tfrac{10\pi}{11}\Big) = \sin\tfrac{10\pi}{11} = \sin\tfrac{\pi}{11} = \sin A`)
            + D(R`\text{LHS} = \frac{1}{32}`)
        }
      ],
      answer: T(R`\tfrac{1}{32}`),
      intuition: `<strong>The hard part</strong> is Step 1: the angles ${T(R`\tfrac{3\pi}{11}`)} and ${T(R`\tfrac{5\pi}{11}`)} hide inside ${T('8A')} and ${T('16A')}. The two minus signs cancel.`
    },
    {
      id: 32,
      ref: 'Q23',
      section: S5,
      shortTitle: '∏ sin(kπ/5), k = 1…4 = 5/16',
      tag: 'Special Angles • Value',
      question: R`Prove that \(\sin\frac{\pi}{5}\sin\frac{2\pi}{5}\sin\frac{3\pi}{5}\sin\frac{4\pi}{5} = \frac{5}{16}\).`,
      quiz: num('Enter the value of the product:', 5 / 16, 0.001, 'e.g. 5/16'),
      steps: [
        {
          title: 'Step 1: Fold the angles',
          body: D(R`\sin\tfrac{4\pi}{5} = \sin\tfrac{\pi}{5},\qquad \sin\tfrac{3\pi}{5} = \sin\tfrac{2\pi}{5}`)
            + D(R`\text{LHS} = \sin^2 36^\circ\,\sin^2 72^\circ`)
        },
        {
          title: 'Step 2: Exact values',
          body: D(R`\sin^2 36^\circ = 1 - \cos^2 36^\circ = 1 - \Big(\tfrac{\sqrt{5} + 1}{4}\Big)^2 = \frac{10 - 2\sqrt{5}}{16}`)
            + D(R`\sin^2 72^\circ = \cos^2 18^\circ = \frac{10 + 2\sqrt{5}}{16}`)
        },
        {
          title: 'Step 3: Multiply',
          body: D(R`\text{LHS} = \frac{(10 - 2\sqrt{5})(10 + 2\sqrt{5})}{256} = \frac{100 - 20}{256} = \frac{80}{256} = \frac{5}{16}`)
        }
      ],
      answer: T(R`\tfrac{5}{16}`),
      intuition: `<strong>Pattern:</strong> in general ${T(R`\prod_{k=1}^{n-1}\sin\tfrac{k\pi}{n} = \tfrac{n}{2^{n-1}}`)}; for ${T('n = 5')} that is ${T(R`\tfrac{5}{16}`)}.`
    },

    // ---------------------------------------------------------------- Q24–Q25
    {
      id: 33,
      ref: 'Q24',
      section: S6,
      shortTitle: 'Two n-th powers: 2 cotⁿ or 0',
      tag: 'Transformations • Parity of n',
      question: R`If none of the denominators is zero, then prove that \(\left(\dfrac{\cos A + \cos B}{\sin A - \sin B}\right)^n + \left(\dfrac{\sin A + \sin B}{\cos A - \cos B}\right)^n = \begin{cases} 2\cot^n\dfrac{A - B}{2}, & \text{if } n \text{ is even} \\ 0, & \text{if } n \text{ is odd} \end{cases}\)`,
      quiz: {
        type: 'mcq',
        prompt: '(cos A + cos B) / (sin A − sin B) simplifies to…',
        options: ['cot((A − B)/2)', '−cot((A − B)/2)', 'tan((A + B)/2)', 'cot((A + B)/2)'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Simplify the first fraction',
          body: D(R`\frac{\cos A + \cos B}{\sin A - \sin B} = \frac{2\cos\tfrac{A+B}{2}\cos\tfrac{A-B}{2}}{2\cos\tfrac{A+B}{2}\sin\tfrac{A-B}{2}} = \cot\tfrac{A-B}{2}`)
        },
        {
          title: 'Step 2: Simplify the second fraction',
          body: D(R`\frac{\sin A + \sin B}{\cos A - \cos B} = \frac{2\sin\tfrac{A+B}{2}\cos\tfrac{A-B}{2}}{-2\sin\tfrac{A+B}{2}\sin\tfrac{A-B}{2}} = -\cot\tfrac{A-B}{2}`)
        },
        {
          title: 'Step 3: Add the n-th powers',
          body: D(R`\text{LHS} = \cot^n\tfrac{A-B}{2} + (-1)^n\cot^n\tfrac{A-B}{2} = \big(1 + (-1)^n\big)\cot^n\tfrac{A-B}{2}`)
        },
        {
          title: 'Step 4: Split by parity',
          body: D(R`n \text{ even}: (-1)^n = 1 \Rightarrow 2\cot^n\tfrac{A-B}{2};\qquad n \text{ odd}: (-1)^n = -1 \Rightarrow 0`)
        }
      ],
      answer: `${T(R`2\cot^n\tfrac{A-B}{2}`)} if n is even, ${T('0')} if n is odd`,
      intuition: `<strong>Everything hinges on one sign:</strong> the two fractions are equal and opposite, so their n-th powers add for even n and cancel for odd n.`
    },
    {
      id: 34,
      ref: 'Q25',
      section: S6,
      shortTitle: 'Ratio = tan(α/2)',
      tag: 'Transformations • General n',
      question: R`If \(\cos n\alpha \neq 0\) and \(\cos\frac{\alpha}{2} \neq 0\), then show that \(\dfrac{\sin(n + 1)\alpha - \sin(n - 1)\alpha}{\cos(n + 1)\alpha + 2\cos n\alpha + \cos(n - 1)\alpha} = \tan\dfrac{\alpha}{2}\).`,
      quiz: {
        type: 'mcq',
        prompt: 'The numerator sin(n + 1)α − sin(n − 1)α simplifies to…',
        options: ['2 cos nα sin α', '2 sin nα cos α', '2 cos nα cos α', 'sin 2α'],
        correct: 0
      },
      steps: [
        {
          title: 'Step 1: Numerator',
          body: D(R`\sin(n + 1)\alpha - \sin(n - 1)\alpha = 2\cos n\alpha\,\sin\alpha`)
        },
        {
          title: 'Step 2: Denominator',
          body: D(R`\cos(n + 1)\alpha + \cos(n - 1)\alpha = 2\cos n\alpha\cos\alpha`)
            + D(R`\text{Denominator} = 2\cos n\alpha\cos\alpha + 2\cos n\alpha = 2\cos n\alpha\,(1 + \cos\alpha)`)
        },
        {
          title: 'Step 3: Cancel and use half angles',
          body: `<p>${T(R`\cos n\alpha \neq 0`)}, so it cancels:</p>`
            + D(R`\frac{\sin\alpha}{1 + \cos\alpha} = \frac{2\sin\tfrac{\alpha}{2}\cos\tfrac{\alpha}{2}}{2\cos^2\tfrac{\alpha}{2}} = \tan\tfrac{\alpha}{2}`)
            + `<p>(${T(R`\cos\tfrac{\alpha}{2} \neq 0`)} lets us divide.)</p>`
        }
      ],
      answer: T(R`\tan\tfrac{\alpha}{2}`),
      intuition: `<strong>Why the conditions:</strong> they are exactly the two factors cancelled in Step 3. The proof is just the sum-to-product formulas followed by the half-angle form of ${T(R`\tfrac{\sin\alpha}{1 + \cos\alpha}`)}.`
    }
  ]
};

/** Unit-circle inscribed triangle scene where vertex angles are A°, B°, C° = 180° − A° − B°. */
function triangleCircleScene(Adeg = 50, Bdeg = 60) {
  const Cdeg = 180 - Adeg - Bdeg;
  // Inscribed angle theorem: central angles are 2A, 2B, 2C
  const thA = 0;
  const thB = (2 * Cdeg * Math.PI) / 180;
  const thC = ((2 * Cdeg + 2 * Adeg) * Math.PI) / 180;
  const pt = (th) => [Math.cos(th), Math.sin(th)];
  const pA = pt(thA), pB = pt(thB), pC = pt(thC);
  const circlePts = Array.from({ length: 49 }, (_, i) => {
    const th = (i / 48) * Math.PI * 2;
    return [Math.cos(th), Math.sin(th)];
  });

  return {
    view: 'xy',
    extent: 1.4,
    axes: 1.25,
    grid: { halfSize: 1.2, step: 0.5, toggleId: 'grid' },
    curves2d: [{ points: circlePts, colorKey: 'muted', width: 1.5, toggleId: 'circle' }],
    extraLines: [
      { from: [pA[0], pA[1], 0], to: [pB[0], pB[1], 0], colorKey: 'blue', width: 2.4 },
      { from: [pB[0], pB[1], 0], to: [pC[0], pC[1], 0], colorKey: 'green', width: 2.4 },
      { from: [pC[0], pC[1], 0], to: [pA[0], pA[1], 0], colorKey: 'amber', width: 2.4 }
    ],
    points: [
      { point: [pA[0], pA[1], 0], colorKey: 'blue', label: `A(${Adeg}°)` },
      { point: [pB[0], pB[1], 0], colorKey: 'green', label: `B(${Bdeg}°)` },
      { point: [pC[0], pC[1], 0], colorKey: 'amber', label: `C(${Cdeg}°)` }
    ]
  };
}

const trigToggles = [
  { id: 'circle', label: 'Unit Circle', default: true },
  { id: 'grid', label: 'XY Grid', default: false }
];

const trigLegend = [
  { color: '#38bdf8', label: 'Vertex A' },
  { color: '#34d399', label: 'Vertex B' },
  { color: '#fbbf24', label: 'Vertex C = 180° − A − B' }
];

MODULE_DATA.questions.forEach((q) => {
  if (q.id <= 15) {
    q.scene = triangleCircleScene(50, 60);
    q.toggles = trigToggles;
    q.legend = trigLegend;
  }
  if (q.id === 1 || q.id === 13) {
    q.sandbox = {
      params: [
        { id: 'A', label: 'Angle A (°)', min: 20, max: 80, step: 10, default: 50 },
        { id: 'B', label: 'Angle B (°)', min: 20, max: 80, step: 10, default: 60 }
      ],
      compute: ({ A, B }) => {
        const C = 180 - A - B;
        const r = Math.PI / 180;
        const lhs = q.id === 1
          ? Math.cos(A * r) + Math.cos(B * r) - Math.cos(C * r)
          : Math.sin(A * r) + Math.sin(B * r) + Math.sin(C * r);
        const rhs = q.id === 1
          ? -1 + 4 * Math.cos((A * r) / 2) * Math.cos((B * r) / 2) * Math.sin((C * r) / 2)
          : 4 * Math.cos((A * r) / 2) * Math.cos((B * r) / 2) * Math.cos((C * r) / 2);
        return {
          scene: triangleCircleScene(A, B),
          steps: [
            ...q.steps,
            {
              title: 'Live Angle Check (A + B + C = 180°)',
              body: `For ${T(`A=${A}^\\circ, B=${B}^\\circ \\Rightarrow C=${C}^\\circ`)}: ${T(`\\text{LHS} = ${lhs.toFixed(4)} = \\text{RHS} = ${rhs.toFixed(4)}`)}.`
            }
          ],
          answer: `${q.answer} &nbsp;|&nbsp; Value at (${A}°, ${B}°, ${C}°) = ${lhs.toFixed(4)}`
        };
      }
    };
  }
});
