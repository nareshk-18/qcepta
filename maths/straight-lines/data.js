import { tex } from '../../core/math.js';

const R = String.raw;
const D = (expr) => tex(expr, true);
const T = (expr) => tex(expr);

const S1 = 'Triangle Centres (Q1–Q8)';
const S2 = 'Image, Foot & Orthocentre (Q9–Q12)';
const S3 = 'Concurrency & Line Forms (Q13–Q14)';
const S4 = 'Distances, Angles & Families (Q15–Q17)';

const seg = (from, to, colorKey, width = 2.2, dash = [], toggleId) => ({
  from: [from[0], from[1], 0],
  to: [to[0], to[1], 0],
  colorKey,
  width,
  dash,
  ...(toggleId ? { toggleId } : {})
});

const pt2 = (p, label, colorKey = 'rose', toggleId) => ({
  point: [p[0], p[1], 0],
  colorKey,
  label,
  ...(toggleId ? { toggleId } : {})
});

export const MODULE_DATA = {
  id: 'straight-lines',
  title: 'Straight Lines Lab',
  subtitle: 'Centres, Image, Concurrency & Angles',
  questions: [
    {
      id: 1,
      ref: 'Q1',
      section: S1,
      shortTitle: 'Circumcentre: (−2,3), (2,−1), (4,0)',
      tag: 'Circumcentre • Vertices',
      question: R`Find the circumcentre of the triangle with vertices \(A(-2, 3)\), \(B(2, -1)\) and \(C(4, 0)\).`,
      concept: {
        title: 'Why Equating SA² = SB² = SC² Finds the Circumcentre',
        why: `The circumcentre ${T('S(x, y)')} is the centre of the unique circle passing through ${T('A')}, ${T('B')}, and ${T('C')}. Every point on that circle has the exact same distance ${T('R')} from ${T('S')}, so ${T('SA = SB = SC')}.`,
        formulaWhy: `Why square the distances (${T('SA^2 = SB^2')})? By Pythagoras, ${T('SA = \\sqrt{(x-x_1)^2 + (y-y_1)^2}')}, so squaring removes the square roots and cancels ${T('x^2 + y^2')} on both sides—turning a quadratic equation into a straight line (the perpendicular bisector of ${T('AB')})!`,
        derivationSteps: [
          `Set ${T('SA^2 = SB^2')}: ${T('(x-x_1)^2+(y-y_1)^2 = (x-x_2)^2+(y-y_2)^2')}.`,
          `Expand: ${T('x^2 + y^2')} cancels on both sides, leaving a linear equation in ${T('x, y')}.`,
          `Intersecting two such lines (${T('SA^2=SB^2')} and ${T('SB^2=SC^2')}) pins down ${T('S')}.`
        ]
      },
      conceptVisual: {
        type: 'diagram',
        title: 'Circumcircle: Equal Radii from S',
        svg: `<svg viewBox="0 0 280 180" width="280" height="180" role="img" aria-label="Circle passing through A, B, C with centre S and equal radii R">
          <circle cx="140" cy="90" r="68" fill="rgba(56,189,248,0.06)" stroke="var(--blue)" stroke-width="1.8" stroke-dasharray="5 4"/>
          <polygon points="82,55 198,55 155,156" fill="rgba(99,102,241,0.10)" stroke="var(--blue)" stroke-width="2"/>
          <line x1="140" y1="90" x2="82" y2="55" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="140" y1="90" x2="198" y2="55" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="140" y1="90" x2="155" y2="156" stroke="var(--amber)" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="140" cy="90" r="4.5" fill="var(--rose)"/>
          <text x="147" y="88" fill="var(--rose)" font-size="12" font-weight="700">S</text>
          <text x="68" y="50" fill="var(--blue)" font-size="12" font-weight="700">A</text>
          <text x="202" y="50" fill="var(--blue)" font-size="12" font-weight="700">B</text>
          <text x="158" y="170" fill="var(--blue)" font-size="12" font-weight="700">C</text>
          <text x="103" y="82" fill="var(--amber)" font-size="11" font-weight="700">R</text>
          <text x="168" y="82" fill="var(--amber)" font-size="11" font-weight="700">R</text>
          <text x="150" y="128" fill="var(--amber)" font-size="11" font-weight="700">R</text>
        </svg>`,
        callouts: [
          { label: 'SA = SB = SC = R', detail: 'All three vertices lie on one circle centred at S.', color: 'amber' },
          { label: 'Why square first?', detail: 'x² + y² cancels, giving two simple linear equations.', color: 'green' }
        ]
      },
      quiz: {
        type: 'mcq',
        prompt: 'What is the circumcentre S?',
        options: ['(3/2, 5/2)', '(5/2, 3/2)', '(−3/2, 5/2)', '(1, 2)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 5,
        axes: 4.5,
        grid: { halfSize: 4.5, step: 1, toggleId: 'grid' },
        extraLines: [
          seg([-2, 3], [2, -1], 'blue', 2.2),
          seg([2, -1], [4, 0], 'blue', 2.2),
          seg([4, 0], [-2, 3], 'blue', 2.2),
          seg([1.5, 2.5], [-2, 3], 'amber', 1.6, [4, 4], 'radii'),
          seg([1.5, 2.5], [2, -1], 'amber', 1.6, [4, 4], 'radii'),
          seg([1.5, 2.5], [4, 0], 'amber', 1.6, [4, 4], 'radii')
        ],
        points: [
          pt2([-2, 3], 'A(-2,3)', 'blue'),
          pt2([2, -1], 'B(2,-1)', 'blue'),
          pt2([4, 0], 'C(4,0)', 'blue'),
          pt2([1.5, 2.5], 'S(3/2, 5/2)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Triangle ABC' },
        { color: '#fb7185', label: 'Circumcentre S' },
        { color: '#fbbf24', label: 'Equal Radii SA = SB = SC' }
      ],
      toggles: [
        { id: 'radii', label: 'Equal Radii', default: true },
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Equate SA² = SB²',
          why: 'Finds the perpendicular bisector of AB where every point is equidistant from A and B.',
          layers: { radii: false },
          body: D(R`(x+2)^2 + (y-3)^2 = (x-2)^2 + (y+1)^2 \;\Rightarrow\; 8x - 8y + 8 = 0 \;\Rightarrow\; x - y + 1 = 0`)
        },
        {
          title: 'Step 2: Equate SB² = SC²',
          why: 'Finds the perpendicular bisector of BC; its intersection with Step 1 is equidistant from all three.',
          body: D(R`(x-2)^2 + (y+1)^2 = (x-4)^2 + y^2 \;\Rightarrow\; 4x + 2y - 11 = 0`)
        },
        {
          title: 'Step 3: Solve the two linear equations',
          why: 'The common point satisfies SA = SB and SB = SC, so it is the circumcentre.',
          layers: { radii: true },
          body: D(R`y = x + 1 \;\Rightarrow\; 4x + 2(x+1) = 11 \;\Rightarrow\; 6x = 9 \;\Rightarrow\; x = \tfrac{3}{2},\; y = \tfrac{5}{2}`)
        }
      ],
      answer: T(R`S = \left(\tfrac{3}{2},\; \tfrac{5}{2}\right)`),
      intuition: `<strong>Equidistant from all 3 corners:</strong> Every point on the perpendicular bisector of ${T('AB')} has ${T('SA = SB')}; intersecting two bisectors locks in ${T('S')}.`
    },
    {
      id: 2,
      ref: 'Q2',
      section: S1,
      shortTitle: 'Circumcentre: (1,3), (0,−2), (−3,1)',
      tag: 'Circumcentre • Vertices',
      question: R`Find the circumcentre of the triangle whose vertices are \(A(1, 3)\), \(B(0, -2)\) and \(C(-3, 1)\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the circumcentre S?',
        options: ['(1/3, 2/3)', '(−1/3, 2/3)', '(−2/3, 1/3)', '(0, 1)'],
        correct: 1
      },
      scene: {
        view: 'xy',
        extent: 4,
        axes: 3.6,
        grid: { halfSize: 3.5, step: 1, toggleId: 'grid' },
        extraLines: [
          seg([1, 3], [0, -2], 'blue', 2.2),
          seg([0, -2], [-3, 1], 'blue', 2.2),
          seg([-3, 1], [1, 3], 'blue', 2.2)
        ],
        points: [
          pt2([1, 3], 'A(1,3)', 'blue'),
          pt2([0, -2], 'B(0,-2)', 'blue'),
          pt2([-3, 1], 'C(-3,1)', 'blue'),
          pt2([-1 / 3, 2 / 3], 'S(-1/3, 2/3)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Triangle ABC' },
        { color: '#fb7185', label: 'Circumcentre S' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Equate SA² = SB²',
          body: D(R`(x-1)^2 + (y-3)^2 = x^2 + (y+2)^2 \;\Rightarrow\; -2x - 10y + 6 = 0 \;\Rightarrow\; x + 5y - 3 = 0`)
        },
        {
          title: 'Step 2: Equate SB² = SC²',
          body: D(R`x^2 + (y+2)^2 = (x+3)^2 + (y-1)^2 \;\Rightarrow\; -6x + 6y - 6 = 0 \;\Rightarrow\; x - y + 1 = 0`)
        },
        {
          title: 'Step 3: Solve simultaneously',
          body: D(R`x = y - 1 \;\Rightarrow\; (y-1) + 5y = 3 \;\Rightarrow\; y = \tfrac{2}{3},\; x = -\tfrac{1}{3}`)
        }
      ],
      answer: T(R`S = \left(-\tfrac{1}{3},\; \tfrac{2}{3}\right)`),
      intuition: `<strong>Quick verification:</strong> ${T('SA^2 = SB^2 = SC^2 = 65/9')}.`
    },
    {
      id: 3,
      ref: 'Q3',
      section: S1,
      shortTitle: 'Orthocentre: (−2,−1), (6,−1), (2,5)',
      tag: 'Orthocentre • Vertices',
      question: R`Find the orthocentre of the triangle with vertices \(A(-2, -1)\), \(B(6, -1)\) and \(C(2, 5)\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the orthocentre H?',
        options: ['(2, 5/3)', '(2, 3/5)', '(−2, 5/3)', '(2, 2)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 7,
        axes: 6.5,
        grid: { halfSize: 6, step: 1, toggleId: 'grid' },
        extraLines: [
          seg([-2, -1], [6, -1], 'blue', 2.2),
          seg([6, -1], [2, 5], 'blue', 2.2),
          seg([2, 5], [-2, -1], 'blue', 2.2),
          seg([2, 5], [2, -1], 'rose', 1.8, [4, 4], 'alt'),
          seg([-2, -1], [4, 3], 'rose', 1.8, [4, 4], 'alt')
        ],
        points: [
          pt2([-2, -1], 'A', 'blue'),
          pt2([6, -1], 'B', 'blue'),
          pt2([2, 5], 'C', 'blue'),
          pt2([2, 5 / 3], 'H(2, 5/3)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Triangle ABC' },
        { color: '#fb7185', label: 'Altitudes & Orthocentre H' }
      ],
      toggles: [
        { id: 'alt', label: 'Show Altitudes', default: true },
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Altitude from C onto horizontal side AB (y = −1)',
          layers: { alt: false },
          body: `Since ${T('AB')} is horizontal, the altitude from ${T('C(2, 5)')} is vertical: ${T('x = 2')}.`
        },
        {
          title: 'Step 2: Altitude from A onto BC',
          layers: { alt: true },
          body: D(R`m_{BC} = \frac{5 - (-1)}{2 - 6} = -\frac{3}{2} \;\Rightarrow\; m_{\perp} = \frac{2}{3}`)
            + D(R`y + 1 = \frac{2}{3}(x + 2)`)
        },
        {
          title: 'Step 3: Substitute x = 2',
          body: D(R`y = \frac{2}{3}(4) - 1 = \frac{5}{3} \;\Rightarrow\; H = \left(2,\; \tfrac{5}{3}\right)`)
        }
      ],
      answer: T(R`H = \left(2,\; \tfrac{5}{3}\right)`),
      intuition: `<strong>Horizontal side shortcut:</strong> When two vertices share the same ${T('y')}, one altitude is just ${T('x = x_C')}!`
    },
    {
      id: 4,
      ref: 'Q4',
      section: S1,
      shortTitle: 'Orthocentre: (−5,−7), (13,2), (−5,6)',
      tag: 'Orthocentre • Vertices',
      question: R`Find the orthocentre of the triangle with vertices \(A(-5, -7)\), \(B(13, 2)\) and \(C(-5, 6)\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the orthocentre H?',
        options: ['(−3, 2)', '(2, −3)', '(−5, 2)', '(3, 2)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 14,
        axes: 13,
        grid: { halfSize: 13, step: 2, toggleId: 'grid' },
        extraLines: [
          seg([-5, -7], [13, 2], 'blue', 2.2),
          seg([13, 2], [-5, 6], 'blue', 2.2),
          seg([-5, 6], [-5, -7], 'blue', 2.2),
          seg([13, 2], [-5, 2], 'rose', 1.8, [4, 4], 'alt')
        ],
        points: [
          pt2([-5, -7], 'A(-5,-7)', 'blue'),
          pt2([13, 2], 'B(13,2)', 'blue'),
          pt2([-5, 6], 'C(-5,6)', 'blue'),
          pt2([-3, 2], 'H(-3,2)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Triangle ABC' },
        { color: '#fb7185', label: 'Orthocentre H(-3, 2)' }
      ],
      toggles: [
        { id: 'alt', label: 'Show Altitude', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Altitude from B onto vertical side AC (x = −5)',
          body: `Since ${T('AC')} is vertical, the altitude from ${T('B(13, 2)')} is horizontal: ${T('y = 2')}.`
        },
        {
          title: 'Step 2: Altitude from A onto BC',
          body: D(R`m_{BC} = \frac{6 - 2}{-5 - 13} = -\frac{2}{9} \;\Rightarrow\; m_{\perp} = \frac{9}{2}`)
            + D(R`y + 7 = \frac{9}{2}(x + 5)`)
        },
        {
          title: 'Step 3: Substitute y = 2',
          body: D(R`9 = \frac{9}{2}(x + 5) \;\Rightarrow\; x + 5 = 2 \;\Rightarrow\; x = -3 \;\Rightarrow\; H = (-3, 2)`)
        }
      ],
      answer: T(R`H = (-3, 2)`),
      intuition: `<strong>Vertical side shortcut:</strong> ${T('A')} and ${T('C')} share ${T('x = -5')}, so the altitude from ${T('B')} is immediately ${T('y = 2')}.`
    },
    {
      id: 5,
      ref: 'Q5',
      section: S1,
      shortTitle: 'Circumcentre: (1,3), (−3,5), (5,−1)',
      tag: 'Circumcentre • Vertices',
      question: R`Find the circumcentre of the triangle whose vertices are \(A(1, 3)\), \(B(-3, 5)\) and \(C(5, -1)\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the circumcentre S?',
        options: ['(−8, −10)', '(8, 10)', '(−4, −5)', '(1, 2)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 12,
        axes: 11,
        grid: { halfSize: 11, step: 2, toggleId: 'grid' },
        extraLines: [
          seg([1, 3], [-3, 5], 'blue', 2.2),
          seg([-3, 5], [5, -1], 'blue', 2.2),
          seg([5, -1], [1, 3], 'blue', 2.2)
        ],
        points: [
          pt2([1, 3], 'A(1,3)', 'blue'),
          pt2([-3, 5], 'B(-3,5)', 'blue'),
          pt2([5, -1], 'C(5,-1)', 'blue'),
          pt2([-8, -10], 'S(-8,-10)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Triangle ABC' },
        { color: '#fb7185', label: 'Circumcentre S(-8, -10)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: false }],
      steps: [
        {
          title: 'Step 1: Equate SA² = SB²',
          body: D(R`(x-1)^2 + (y-3)^2 = (x+3)^2 + (y-5)^2 \;\Rightarrow\; -8x + 4y - 24 = 0 \;\Rightarrow\; 2x - y + 6 = 0`)
        },
        {
          title: 'Step 2: Equate SA² = SC²',
          body: D(R`(x-1)^2 + (y-3)^2 = (x-5)^2 + (y+1)^2 \;\Rightarrow\; 8x - 8y - 16 = 0 \;\Rightarrow\; x - y - 2 = 0`)
        },
        {
          title: 'Step 3: Subtract the two equations',
          body: D(R`(2x - y + 6) - (x - y - 2) = 0 \;\Rightarrow\; x = -8,\; y = -10`)
        }
      ],
      answer: T(R`S = (-8, -10)`),
      intuition: `<strong>Obtuse triangle:</strong> Because ${T('S(-8,-10)')} lies far outside the triangle, the triangle is obtuse!`
    },
    {
      id: 6,
      ref: 'Q6',
      section: S1,
      shortTitle: 'Circumcentre from Sides I',
      tag: 'Circumcentre • Sides',
      question: R`Find the circumcentre of the triangle whose sides are \(3x - y - 5 = 0\), \(x + 2y - 4 = 0\) and \(5x + 3y + 1 = 0\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the circumcentre S?',
        options: ['(−6/7, 2/7)', '(6/7, 2/7)', '(−2/7, 6/7)', '(1, 1)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 4,
        axes: 3.6,
        grid: { halfSize: 3.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 3, b: -1, c: -5, colorKey: 'blue', label: '3x-y=5' },
          { a: 1, b: 2, c: -4, colorKey: 'green', label: 'x+2y=4' },
          { a: 5, b: 3, c: 1, colorKey: 'amber', label: '5x+3y=-1' }
        ],
        points: [
          pt2([2, 1], 'A(2,1)', 'blue'),
          pt2([-2, 3], 'B(-2,3)', 'green'),
          pt2([1, -2], 'C(1,-2)', 'amber'),
          pt2([-6 / 7, 2 / 7], 'S(-6/7, 2/7)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: '3x − y − 5 = 0' },
        { color: '#34d399', label: 'x + 2y − 4 = 0' },
        { color: '#fb7185', label: 'Circumcentre S' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Find the three vertices by pairwise intersection',
          body: D(R`A = (2, 1),\quad B = (-2, 3),\quad C = (1, -2)`)
        },
        {
          title: 'Step 2: Equate SA² = SB² and SA² = SC²',
          body: D(R`SA^2 = SB^2 \;\Rightarrow\; 2x - y + 2 = 0`)
            + D(R`SA^2 = SC^2 \;\Rightarrow\; x + 3y = 0`)
        },
        {
          title: 'Step 3: Solve for S',
          body: D(R`x = -3y \;\Rightarrow\; -7y + 2 = 0 \;\Rightarrow\; S = \left(-\tfrac{6}{7},\; \tfrac{2}{7}\right)`)
        }
      ],
      answer: T(R`S = \left(-\tfrac{6}{7},\; \tfrac{2}{7}\right)`),
      intuition: `<strong>Lines → Vertices → Circumcentre:</strong> Once you intersect the 3 lines to get ${T('A, B, C')}, it reduces to Q1!`
    },
    {
      id: 7,
      ref: 'Q7',
      section: S1,
      shortTitle: 'Circumcentre from Sides II',
      tag: 'Circumcentre • Sides',
      question: R`Find the circumcentre of the triangle whose sides are \(x + y + 2 = 0\), \(5x - y - 2 = 0\) and \(x - 2y + 5 = 0\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the circumcentre S?',
        options: ['(−1/3, 2/3)', '(1/3, −2/3)', '(0, 1)', '(−1, 2)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 4,
        axes: 3.6,
        grid: { halfSize: 3.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 1, b: 1, c: 2, colorKey: 'blue', label: 'x+y+2=0' },
          { a: 5, b: -1, c: -2, colorKey: 'green', label: '5x-y-2=0' },
          { a: 1, b: -2, c: 5, colorKey: 'amber', label: 'x-2y+5=0' }
        ],
        points: [
          pt2([0, -2], 'A(0,-2)', 'blue'),
          pt2([1, 3], 'B(1,3)', 'green'),
          pt2([-3, 1], 'C(-3,1)', 'amber'),
          pt2([-1 / 3, 2 / 3], 'S(-1/3, 2/3)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'x + y + 2 = 0' },
        { color: '#fb7185', label: 'Circumcentre S(-1/3, 2/3)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Intersect the sides pairwise',
          body: D(R`A = (0, -2),\quad B = (1, 3),\quad C = (-3, 1)`)
        },
        {
          title: 'Step 2: Equate SA² = SB² and SB² = SC²',
          body: D(R`x + 5y - 3 = 0,\quad x - y + 1 = 0 \;\Rightarrow\; S = \left(-\tfrac{1}{3},\; \tfrac{2}{3}\right)`)
        }
      ],
      answer: T(R`S = \left(-\tfrac{1}{3},\; \tfrac{2}{3}\right)`),
      intuition: `<strong>Same vertices as Q2!</strong> Only rotated/relabeled—notice the exact same circumcentre ${T('(-1/3, 2/3)')}.`
    },
    {
      id: 8,
      ref: 'Q8',
      section: S1,
      shortTitle: 'Orthocentre from Sides',
      tag: 'Orthocentre • Sides',
      question: R`If the equations of the sides of a triangle are \(7x + y - 10 = 0\), \(x - 2y + 5 = 0\) and \(x + y + 2 = 0\), find the orthocentre of the triangle.`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the orthocentre H?',
        options: ['(−2/3, 4/3)', '(2/3, −4/3)', '(1, 3)', '(−3, 1)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 5,
        axes: 4.5,
        grid: { halfSize: 4.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 7, b: 1, c: -10, colorKey: 'blue', label: '7x+y=10' },
          { a: 1, b: -2, c: 5, colorKey: 'green', label: 'x-2y=-5' },
          { a: 1, b: 1, c: 2, colorKey: 'amber', label: 'x+y=-2' }
        ],
        points: [
          pt2([1, 3], 'A(1,3)', 'blue'),
          pt2([-3, 1], 'B(-3,1)', 'green'),
          pt2([2, -4], 'C(2,-4)', 'amber'),
          pt2([-2 / 3, 4 / 3], 'H(-2/3, 4/3)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Triangle Sides' },
        { color: '#fb7185', label: 'Orthocentre H(-2/3, 4/3)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Find vertices A, B, C',
          body: D(R`A = (1, 3),\quad B = (-3, 1),\quad C = (2, -4)`)
        },
        {
          title: 'Step 2: Write two altitudes using perpendicular line form',
          body: `Altitude from ${T('A(1,3)')} to ${T('x + y + 2 = 0')}: ${T('x - y = -2')}.<br>`
            + `Altitude from ${T('B(-3,1)')} to ${T('7x + y - 10 = 0')}: ${T('x - 7y = -10')}.`
        },
        {
          title: 'Step 3: Solve for H',
          body: D(R`6y = 8 \;\Rightarrow\; y = \tfrac{4}{3},\; x = -\tfrac{2}{3} \;\Rightarrow\; H = \left(-\tfrac{2}{3},\; \tfrac{4}{3}\right)`)
        }
      ],
      answer: T(R`H = \left(-\tfrac{2}{3},\; \tfrac{4}{3}\right)`),
      intuition: `<strong>Perpendicular swap:</strong> A line perpendicular to ${T('ax + by + c = 0')} always has the form ${T('bx - ay = k')}.`
    },
    {
      id: 9,
      ref: 'Q9',
      section: S2,
      shortTitle: 'Image of Point w.r.t. Line',
      tag: 'Reflection • Theorem',
      question: R`If \(Q(h, k)\) is the image of \(P(x_1, y_1)\) w.r.t. \(ax + by + c = 0\), prove \(\frac{h - x_1}{a} = \frac{k - y_1}{b} = \frac{-2(ax_1 + by_1 + c)}{a^2 + b^2}\) and find the image of \((1, -2)\) w.r.t. \(2x - 3y + 5 = 0\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the image of (1, −2) w.r.t. 2x − 3y + 5 = 0?',
        options: ['(−3, 4)', '(3, −4)', '(−1, 1)', '(5, −8)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 5,
        axes: 4.5,
        grid: { halfSize: 4.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 2, b: -3, c: 5, colorKey: 'blue', label: '2x-3y+5=0' }
        ],
        extraLines: [
          seg([1, -2], [-3, 4], 'rose', 2, [4, 4])
        ],
        points: [
          pt2([1, -2], 'P(1,-2)', 'green'),
          pt2([-1, 1], 'M(-1,1)', 'amber'),
          pt2([-3, 4], 'Q(-3,4)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Mirror 2x − 3y + 5 = 0' },
        { color: '#34d399', label: 'Point P(1, −2)' },
        { color: '#fb7185', label: 'Image Q(−3, 4)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: PQ is perpendicular to the line',
          body: D(R`\frac{h - x_1}{a} = \frac{k - y_1}{b} = \lambda \;\Rightarrow\; h = x_1 + a\lambda,\; k = y_1 + b\lambda`)
        },
        {
          title: 'Step 2: Midpoint M of PQ lies on ax + by + c = 0',
          body: D(R`a\!\left(x_1 + \frac{a\lambda}{2}\right) + b\!\left(y_1 + \frac{b\lambda}{2}\right) + c = 0 \;\Rightarrow\; \lambda = \frac{-2(ax_1 + by_1 + c)}{a^2 + b^2}`)
        },
        {
          title: 'Step 3: Apply to P(1, −2) and 2x − 3y + 5 = 0',
          body: D(R`\lambda = \frac{-2(2(1) - 3(-2) + 5)}{2^2 + (-3)^2} = \frac{-26}{13} = -2`)
            + D(R`Q = (1 + 2(-2),\; -2 + (-3)(-2)) = (-3, 4)`)
        }
      ],
      answer: T(R`Q = (-3, 4)`),
      intuition: `<strong>Twice the foot step:</strong> The image ${T('Q')} is simply twice as far along the normal as the foot ${T('M')}.`
    },
    {
      id: 10,
      ref: 'Q10',
      section: S2,
      shortTitle: 'Foot of Perpendicular Theorem',
      tag: 'Foot of Perpendicular',
      question: R`If \(Q(h, k)\) is the foot of the perpendicular from \(P(x_1, y_1)\) on \(ax + by + c = 0\), prove that \(\frac{h - x_1}{a} = \frac{k - y_1}{b} = \frac{-(ax_1 + by_1 + c)}{a^2 + b^2}\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the only factor difference between the Foot formula and the Image formula?',
        options: ['Factor of 1 vs 2 in the numerator', 'Sign of a² + b²', 'Swapping a and b', 'No difference'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 4,
        axes: 3.5,
        grid: { halfSize: 3.5, step: 1, toggleId: 'grid' },
        lines2d: [{ a: 1, b: 1, c: -1, colorKey: 'blue', label: 'ax+by+c=0' }],
        extraLines: [seg([2, 2], [0.5, 0.5], 'rose', 2.2, [4, 4])],
        points: [
          pt2([2, 2], 'P(x₁,y₁)', 'green'),
          pt2([0.5, 0.5], 'Q(h,k)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Line ax + by + c = 0' },
        { color: '#fb7185', label: 'Foot Q(h, k)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: PQ is parallel to normal (a, b)',
          body: D(R`\frac{h - x_1}{a} = \frac{k - y_1}{b} = \lambda \;\Rightarrow\; h = x_1 + a\lambda,\; k = y_1 + b\lambda`)
        },
        {
          title: 'Step 2: Q(h, k) lies on ax + by + c = 0',
          body: D(R`a(x_1 + a\lambda) + b(y_1 + b\lambda) + c = 0 \;\Rightarrow\; \lambda = \frac{-(ax_1 + by_1 + c)}{a^2 + b^2}`)
        }
      ],
      answer: T(R`\frac{h - x_1}{a} = \frac{k - y_1}{b} = \frac{-(ax_1 + by_1 + c)}{a^2 + b^2}`),
      intuition: `<strong>Plug Q directly into the line:</strong> Unlike the image (where the midpoint lies on the line), here ${T('Q')} itself lies on the line—so there is no factor of 2.`
    },
    {
      id: 11,
      ref: 'Q11',
      section: S2,
      shortTitle: '4p² + q² = a²',
      tag: 'Perpendicular Distance',
      question: R`If \(p\) and \(q\) are the lengths of the perpendiculars from the origin to \(x\sec\alpha + y\operatorname{cosec}\alpha = a\) and \(x\cos\alpha - y\sin\alpha = a\cos 2\alpha\), then prove that \(4p^2 + q^2 = a^2\).`,
      quiz: {
        type: 'numeric',
        prompt: 'If a = 5, what is the value of 4p² + q²?',
        correct: 25,
        tolerance: 0.01
      },
      scene: {
        view: 'xy',
        extent: 5,
        axes: 4.5,
        grid: { halfSize: 4.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 2 / Math.sqrt(3), b: 2, c: -4, colorKey: 'blue', label: 'Line 1 (p)' },
          { a: Math.sqrt(3) / 2, b: -0.5, c: -2, colorKey: 'green', label: 'Line 2 (q)' }
        ],
        extraLines: [
          seg([0, 0], [1.5, Math.sqrt(3) / 2], 'rose', 2.2, [4, 4]),
          seg([0, 0], [Math.sqrt(3), -1], 'amber', 2.2, [4, 4])
        ],
        points: [
          pt2([0, 0], 'O(0,0)', 'fg'),
          pt2([1.5, Math.sqrt(3) / 2], 'p', 'rose'),
          pt2([Math.sqrt(3), -1], 'q', 'amber')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'x sec α + y csc α = a (α=30°, a=4)' },
        { color: '#34d399', label: 'x cos α − y sin α = a cos 2α' },
        { color: '#fb7185', label: 'p = √3' },
        { color: '#fbbf24', label: 'q = 2' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Compute p (distance from origin to line 1)',
          body: D(R`p = \frac{|a|}{\sqrt{\sec^2\alpha + \operatorname{cosec}^2\alpha}} = |a|\sin\alpha\cos\alpha = \frac{|a|}{2}\sin 2\alpha \;\Rightarrow\; 4p^2 = a^2\sin^2 2\alpha`)
        },
        {
          title: 'Step 2: Compute q (distance from origin to line 2)',
          body: D(R`q = \frac{|a\cos 2\alpha|}{\sqrt{\cos^2\alpha + \sin^2\alpha}} = |a\cos 2\alpha| \;\Rightarrow\; q^2 = a^2\cos^2 2\alpha`)
        },
        {
          title: 'Step 3: Add 4p² + q²',
          body: D(R`4p^2 + q^2 = a^2(\sin^2 2\alpha + \cos^2 2\alpha) = a^2`)
        }
      ],
      answer: T(R`4p^2 + q^2 = a^2`),
      intuition: `<strong>Pythagorean identity in disguise:</strong> ${T('2p = a\\sin 2\\alpha')} and ${T('q = a\\cos 2\\alpha')}.`
    },
    {
      id: 12,
      ref: 'Q12',
      section: S2,
      shortTitle: 'Orthocentre: (5,−2), (−1,2), (1,4)',
      tag: 'Orthocentre • Vertices',
      question: R`Find the orthocentre of the triangle with vertices \(A(5, -2)\), \(B(-1, 2)\) and \(C(1, 4)\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the orthocentre H?',
        options: ['(1/5, 14/5)', '(14/5, 1/5)', '(−1/5, 14/5)', '(1, 2)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 6,
        axes: 5.5,
        grid: { halfSize: 5.5, step: 1, toggleId: 'grid' },
        extraLines: [
          seg([5, -2], [-1, 2], 'blue', 2.2),
          seg([-1, 2], [1, 4], 'blue', 2.2),
          seg([1, 4], [5, -2], 'blue', 2.2)
        ],
        points: [
          pt2([5, -2], 'A(5,-2)', 'blue'),
          pt2([-1, 2], 'B(-1,2)', 'blue'),
          pt2([1, 4], 'C(1,4)', 'blue'),
          pt2([0.2, 2.8], 'H(1/5, 14/5)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Triangle ABC' },
        { color: '#fb7185', label: 'Orthocentre H(1/5, 14/5)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Altitude from A(5, −2) to BC',
          body: D(R`m_{BC} = \frac{4 - 2}{1 - (-1)} = 1 \;\Rightarrow\; m_{\perp} = -1 \;\Rightarrow\; x + y = 3`)
        },
        {
          title: 'Step 2: Altitude from B(−1, 2) to AC',
          body: D(R`m_{AC} = \frac{4 - (-2)}{1 - 5} = -\frac{3}{2} \;\Rightarrow\; m_{\perp} = \frac{2}{3} \;\Rightarrow\; 2x - 3y = -8`)
        },
        {
          title: 'Step 3: Solve for H',
          body: D(R`5x = 1 \;\Rightarrow\; x = \tfrac{1}{5},\; y = \tfrac{14}{5}`)
        }
      ],
      answer: T(R`H = \left(\tfrac{1}{5},\; \tfrac{14}{5}\right)`),
      intuition: `<strong>Two altitudes suffice:</strong> All three altitudes always concur at ${T('H')}.`
    },
    {
      id: 13,
      ref: 'Q13(i)',
      section: S3,
      shortTitle: 'Concurrency: Find k (2x−3y+k=0)',
      tag: 'Concurrency • Parameter k',
      question: R`Find the value of \(k\), if the lines \(2x - 3y + k = 0\), \(3x - 4y - 13 = 0\) and \(8x - 11y - 33 = 0\) are concurrent.`,
      quiz: {
        type: 'numeric',
        prompt: 'Enter the value of k:',
        correct: -7,
        tolerance: 0.01
      },
      scene: {
        view: 'xy',
        extent: 13,
        axes: 12,
        grid: { halfSize: 12, step: 2, toggleId: 'grid' },
        lines2d: [
          { a: 3, b: -4, c: -13, colorKey: 'blue', label: '3x-4y=13' },
          { a: 8, b: -11, c: -33, colorKey: 'green', label: '8x-11y=33' },
          { a: 2, b: -3, c: -7, colorKey: 'rose', label: '2x-3y-7=0' }
        ],
        points: [pt2([11, 5], 'P(11,5)', 'rose')]
      },
      legend: [
        { color: '#38bdf8', label: '3x − 4y = 13' },
        { color: '#34d399', label: '8x − 11y = 33' },
        { color: '#fb7185', label: 'Point (11, 5)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: false }],
      steps: [
        {
          title: 'Step 1: Intersect the two known lines',
          body: D(R`3x - 4y = 13,\quad 8x - 11y = 33 \;\Rightarrow\; x = 11,\; y = 5`)
        },
        {
          title: 'Step 2: Substitute (11, 5) into 2x − 3y + k = 0',
          body: D(R`2(11) - 3(5) + k = 0 \;\Rightarrow\; k = -7`)
        }
      ],
      answer: T('k = -7'),
      intuition: `<strong>Fastest method:</strong> Find where the two parameter-free lines meet, then plug that point into the 3rd line.`
    },
    {
      id: 14,
      ref: 'Q13(ii)',
      section: S3,
      shortTitle: 'Concurrency: Find p (px+4y=6)',
      tag: 'Concurrency • Parameter p',
      question: R`Find the value of \(p\), if the lines \(3x + 4y = 5\), \(2x + 3y = 4\) and \(px + 4y = 6\) are concurrent.`,
      quiz: {
        type: 'numeric',
        prompt: 'Enter the value of p:',
        correct: 2,
        tolerance: 0.01
      },
      scene: {
        view: 'xy',
        extent: 4,
        axes: 3.5,
        grid: { halfSize: 3.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 3, b: 4, c: -5, colorKey: 'blue', label: '3x+4y=5' },
          { a: 2, b: 3, c: -4, colorKey: 'green', label: '2x+3y=4' },
          { a: 2, b: 4, c: -6, colorKey: 'rose', label: '2x+4y=6' }
        ],
        points: [pt2([-1, 2], 'P(-1,2)', 'rose')]
      },
      legend: [
        { color: '#38bdf8', label: '3x + 4y = 5' },
        { color: '#fb7185', label: 'Point (−1, 2)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Solve 3x + 4y = 5 and 2x + 3y = 4',
          body: D(R`x = -1,\quad y = 2`)
        },
        {
          title: 'Step 2: Substitute (−1, 2) into px + 4y = 6',
          body: D(R`p(-1) + 4(2) = 6 \;\Rightarrow\; p = 2`)
        }
      ],
      answer: T('p = 2'),
      intuition: `<strong>Plug and solve:</strong> Concurrent lines share a single intersection point ${T('(-1, 2)')}.`
    },
    {
      id: 15,
      ref: 'Q13(iii)',
      section: S3,
      shortTitle: 'Cyclic Concurrency: a³ + b³ + c³ = 3abc',
      tag: 'Concurrency • Determinant',
      question: R`If the straight lines \(ax + by + c = 0\), \(bx + cy + a = 0\) and \(cx + ay + b = 0\) are concurrent, then prove that \(a^3 + b^3 + c^3 = 3abc\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What condition guarantees three lines a₁x+b₁y+c₁=0 are concurrent?',
        options: ['The 3×3 determinant of coefficients equals 0', 'a₁ + b₁ + c₁ = 0', 'Slopes are equal', 'Product of slopes is −1'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 4,
        axes: 3.5,
        grid: { halfSize: 3.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 1, b: 2, c: -3, colorKey: 'blue', label: 'x+2y-3=0' },
          { a: 2, b: -3, c: 1, colorKey: 'green', label: '2x-3y+1=0' },
          { a: -3, b: 1, c: 2, colorKey: 'amber', label: '-3x+y+2=0' }
        ],
        points: [pt2([1, 1], 'P(1,1)', 'rose')]
      },
      legend: [
        { color: '#38bdf8', label: 'Sample (a=1, b=2, c=−3)' },
        { color: '#fb7185', label: 'Concurrent at (1, 1)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Write the determinant condition for concurrency',
          body: D(R`\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = 0`)
        },
        {
          title: 'Step 2: Expand (or apply R₁ → R₁ + R₂ + R₃)',
          body: D(R`-(a^3 + b^3 + c^3 - 3abc) = 0 \;\Rightarrow\; a^3 + b^3 + c^3 = 3abc`)
        }
      ],
      answer: T('a^3 + b^3 + c^3 = 3abc'),
      intuition: `<strong>Algebraic link:</strong> This is the exact same circulant determinant from the Matrices module!`
    },
    {
      id: 16,
      ref: 'Q13(iv)',
      section: S3,
      shortTitle: 'Concurrency & Point: 2x+y−3=0, 3x+2y−2=0, 2x−3y−23=0',
      tag: 'Concurrency • Point',
      question: R`Show that the lines \(2x + y - 3 = 0\), \(3x + 2y - 2 = 0\) and \(2x - 3y - 23 = 0\) are concurrent and find the point of concurrency.`,
      quiz: {
        type: 'mcq',
        prompt: 'What is the point of concurrency?',
        options: ['(4, −5)', '(−4, 5)', '(5, −4)', '(2, −1)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 7,
        axes: 6.5,
        grid: { halfSize: 6.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 2, b: 1, c: -3, colorKey: 'blue', label: '2x+y=3' },
          { a: 3, b: 2, c: -2, colorKey: 'green', label: '3x+2y=2' },
          { a: 2, b: -3, c: -23, colorKey: 'amber', label: '2x-3y=23' }
        ],
        points: [pt2([4, -5], 'P(4,-5)', 'rose')]
      },
      legend: [
        { color: '#38bdf8', label: '2x + y − 3 = 0' },
        { color: '#fb7185', label: 'Point of Concurrency (4, −5)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Solve the first two equations',
          body: D(R`2x + y = 3,\quad 3x + 2y = 2 \;\Rightarrow\; x = 4,\; y = -5`)
        },
        {
          title: 'Step 2: Verify in the third equation',
          body: D(R`2(4) - 3(-5) - 23 = 8 + 15 - 23 = 0 \;\checkmark`)
        }
      ],
      answer: `Concurrent at ${T('(4, -5)')}`,
      intuition: `<strong>Satisfies all 3:</strong> Checking the intersection of the first two lines in the third proves concurrency and gives the point at once.`
    },
    {
      id: 17,
      ref: 'Q14',
      section: S3,
      shortTitle: 'Forms of 4x − 3y + 12 = 0',
      tag: 'Line Forms • 3 Conversions',
      question: R`Transform \(4x - 3y + 12 = 0\) into (i) slope-intercept form, (ii) intercept form, and (iii) normal form.`,
      quiz: {
        type: 'numeric',
        prompt: 'In normal form x cos α + y sin α = p, what is the perpendicular distance p from the origin?',
        correct: 2.4,
        tolerance: 0.02,
        placeholder: 'e.g. 12/5'
      },
      scene: {
        view: 'xy',
        extent: 5,
        axes: 4.5,
        grid: { halfSize: 4.5, step: 1, toggleId: 'grid' },
        lines2d: [{ a: 4, b: -3, c: 12, colorKey: 'blue', label: '4x-3y+12=0' }],
        points: [
          pt2([-3, 0], '(-3,0)', 'green'),
          pt2([0, 4], '(0,4)', 'amber')
        ]
      },
      legend: [
        { color: '#38bdf8', label: '4x − 3y + 12 = 0' },
        { color: '#34d399', label: 'x-intercept (−3, 0)' },
        { color: '#fbbf24', label: 'y-intercept (0, 4)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: (i) Slope-intercept form (y = mx + c)',
          body: D(R`3y = 4x + 12 \;\Rightarrow\; y = \tfrac{4}{3}x + 4`)
        },
        {
          title: 'Step 2: (ii) Intercept form (x/a + y/b = 1)',
          body: D(R`-4x + 3y = 12 \;\Rightarrow\; \frac{x}{-3} + \frac{y}{4} = 1`)
        },
        {
          title: 'Step 3: (iii) Normal form (x cos α + y sin α = p, p > 0)',
          body: `Divide ${T('-4x + 3y = 12')} by ${T(R`\sqrt{(-4)^2 + 3^2} = 5`)}:`
            + D(R`\left(-\tfrac{4}{5}\right)x + \left(\tfrac{3}{5}\right)y = \tfrac{12}{5}`)
        }
      ],
      answer: `(i) ${T('y = \\tfrac{4}{3}x + 4')}, (ii) ${T('\\tfrac{x}{-3} + \\tfrac{y}{4} = 1')}, (iii) ${T('-\\tfrac{4}{5}x + \\tfrac{3}{5}y = \\tfrac{12}{5}')}`,
      intuition: `<strong>Keep p positive:</strong> In normal form, always flip signs first so the RHS constant ${T('p')} is positive.`
    },
    {
      id: 18,
      ref: 'Q15(i)',
      section: S4,
      shortTitle: 'Parametric Line: Q(√3, 2), θ = π/6',
      tag: 'Distance Along Line',
      question: R`A straight line through \(Q(\sqrt{3}, 2)\) makes an angle \(\pi/6\) with the positive X-axis and intersects \(\sqrt{3}x - 4y + 8 = 0\) at \(P\). Find \(PQ\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Enter the distance PQ:',
        correct: 6,
        tolerance: 0.05
      },
      scene: {
        view: 'xy',
        extent: 8,
        axes: 7.5,
        grid: { halfSize: 7.5, step: 1, toggleId: 'grid' },
        lines2d: [{ a: Math.sqrt(3), b: -4, c: 8, colorKey: 'blue', label: '√3x-4y+8=0' }],
        extraLines: [seg([1.732, 2], [6.928, 5], 'rose', 2.4)],
        points: [
          pt2([1.732, 2], 'Q(√3,2)', 'green'),
          pt2([6.928, 5], 'P(4√3,5)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: '√3x − 4y + 8 = 0' },
        { color: '#fb7185', label: 'Segment PQ = 6' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Write P in parametric form at signed distance r from Q',
          body: D(R`x = \sqrt{3} + r\cos\tfrac{\pi}{6} = \sqrt{3} + \frac{\sqrt{3}}{2}r,\quad y = 2 + r\sin\tfrac{\pi}{6} = 2 + \frac{1}{2}r`)
        },
        {
          title: 'Step 2: Substitute P into √3 x − 4y + 8 = 0',
          body: D(R`\sqrt{3}\!\left(\sqrt{3} + \frac{\sqrt{3}}{2}r\right) - 4\!\left(2 + \frac{1}{2}r\right) + 8 = 0 \;\Rightarrow\; 3 - \frac{1}{2}r = 0 \;\Rightarrow\; r = 6`)
        }
      ],
      answer: T('PQ = |r| = 6'),
      intuition: `<strong>Symmetric parametric form:</strong> Using ${T('(x_1 + r\\cos\\theta, y_1 + r\\sin\\theta)')} makes ${T('|r|')} directly equal to the distance ${T('PQ')}.`
    },
    {
      id: 19,
      ref: 'Q15(ii)',
      section: S4,
      shortTitle: 'Points at Distance 5 on 3x − 4y − 1 = 0',
      tag: 'Distance Along Line',
      question: R`Find the points on the line \(3x - 4y - 1 = 0\) which are at a distance of \(5\) units from \((3, 2)\).`,
      quiz: {
        type: 'mcq',
        prompt: 'Which pair of points lies on the line at distance 5 from (3, 2)?',
        options: ['(7, 5) and (−1, −1)', '(6, 6) and (0, −2)', '(8, 2) and (−2, 2)', '(5, 4) and (1, 0)'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 8,
        axes: 7.5,
        grid: { halfSize: 7.5, step: 1, toggleId: 'grid' },
        lines2d: [{ a: 3, b: -4, c: -1, colorKey: 'blue', label: '3x-4y-1=0' }],
        points: [
          pt2([3, 2], 'Q(3,2)', 'amber'),
          pt2([7, 5], 'P₁(7,5)', 'rose'),
          pt2([-1, -1], 'P₂(-1,-1)', 'green')
        ]
      },
      legend: [
        { color: '#38bdf8', label: '3x − 4y − 1 = 0' },
        { color: '#fbbf24', label: 'Center Q(3, 2)' },
        { color: '#fb7185', label: 'P₁(7, 5) & P₂(−1, −1)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Verify (3, 2) lies on the line and find (cos θ, sin θ)',
          body: `Since ${T('3(3)-4(2)-1=0')}, ${T('(3,2)')} is on the line with slope ${T('3/4')}, so ${T('(\\cos\\theta, \\sin\\theta) = (4/5, 3/5)')}.`
        },
        {
          title: 'Step 2: Step r = ±5 along the line',
          body: D(R`(3 \pm 5\cdot\tfrac{4}{5},\; 2 \pm 5\cdot\tfrac{3}{5}) = (3 \pm 4,\; 2 \pm 3) = (7, 5) \text{ and } (-1, -1)`)
        }
      ],
      answer: T('(7, 5) \\text{ and } (-1, -1)'),
      intuition: `<strong>3-4-5 right triangle:</strong> Moving 5 units along a line of slope 3/4 shifts ${T('x')} by 4 and ${T('y')} by 3!`
    },
    {
      id: 20,
      ref: 'Q15(iii)',
      section: S4,
      shortTitle: 'Parametric Line: Slope 1 through Q(−3, 5)',
      tag: 'Distance Along Line',
      question: R`A straight line with slope \(1\) passes through \(Q(-3, 5)\) and meets \(x + y - 6 = 0\) at \(P\). Find the distance \(PQ\).`,
      quiz: {
        type: 'numeric',
        prompt: 'Enter PQ (approx 2.83):',
        correct: 2 * Math.SQRT2,
        tolerance: 0.03
      },
      scene: {
        view: 'xy',
        extent: 7,
        axes: 6.5,
        grid: { halfSize: 6.5, step: 1, toggleId: 'grid' },
        lines2d: [{ a: 1, b: 1, c: -6, colorKey: 'blue', label: 'x+y-6=0' }],
        extraLines: [seg([-3, 5], [-1, 7], 'rose', 2.4)],
        points: [
          pt2([-3, 5], 'Q(-3,5)', 'green'),
          pt2([-1, 7], 'P(-1,7)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'x + y − 6 = 0' },
        { color: '#fb7185', label: 'Segment PQ = 2√2' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Slope 1 means θ = 45°',
          body: D(R`x = -3 + \frac{r}{\sqrt{2}},\quad y = 5 + \frac{r}{\sqrt{2}}`)
        },
        {
          title: 'Step 2: Substitute into x + y − 6 = 0',
          body: D(R`\left(-3 + \frac{r}{\sqrt{2}}\right) + \left(5 + \frac{r}{\sqrt{2}}\right) - 6 = 0 \;\Rightarrow\; r\sqrt{2} = 4 \;\Rightarrow\; PQ = 2\sqrt{2}`)
        }
      ],
      answer: T(R`PQ = 2\sqrt{2}`),
      intuition: `<strong>45° line:</strong> Both ${T('\\cos 45^\\circ')} and ${T('\\sin 45^\\circ')} equal ${T('1/\\sqrt{2}')}.`
    },
    {
      id: 21,
      ref: 'Q16(i)',
      section: S4,
      shortTitle: 'Angle 45°: 4x−y+7=0 & kx−5y−9=0',
      tag: 'Angle Between Lines',
      question: R`Find the values of \(k\), if the angle between the straight lines \(4x - y + 7 = 0\) and \(kx - 5y - 9 = 0\) is \(45^\circ\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What are the two values of k?',
        options: ['3 and −25/3', '−3 and 25/3', '4 and −5', '1 and −1'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 6,
        axes: 5.5,
        grid: { halfSize: 5.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 4, b: -1, c: 7, colorKey: 'blue', label: '4x-y+7=0' },
          { a: 3, b: -5, c: -9, colorKey: 'green', label: 'k=3' },
          { a: -25 / 3, b: -5, c: -9, colorKey: 'rose', label: 'k=-25/3' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: '4x − y + 7 = 0' },
        { color: '#34d399', label: 'k = 3 (45°)' },
        { color: '#fb7185', label: 'k = −25/3 (45°)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Read slopes m₁ = 4 and m₂ = k/5',
          body: D(R`\tan 45^\circ = 1 = \left|\frac{4 - k/5}{1 + 4k/5}\right| = \left|\frac{20 - k}{5 + 4k}\right|`)
        },
        {
          title: 'Step 2: Solve both ± cases',
          body: D(R`20 - k = 5 + 4k \;\Rightarrow\; k = 3`)
            + D(R`20 - k = -(5 + 4k) \;\Rightarrow\; 3k = -25 \;\Rightarrow\; k = -\tfrac{25}{3}`)
        }
      ],
      answer: T(R`k = 3 \text{ or } k = -\tfrac{25}{3}`),
      intuition: `<strong>Always two lines at 45°:</strong> One rotates clockwise by 45° and the other counterclockwise.`
    },
    {
      id: 22,
      ref: 'Q16(ii)',
      section: S4,
      shortTitle: 'Angle π/4: kx+y+9=0 & 3x−y+4=0',
      tag: 'Angle Between Lines',
      question: R`Find the values of \(k\), if the angle between \(kx + y + 9 = 0\) and \(3x - y + 4 = 0\) is \(\frac{\pi}{4}\).`,
      quiz: {
        type: 'mcq',
        prompt: 'What are the two values of k?',
        options: ['2 and −1/2', '−2 and 1/2', '3 and −1/3', '1 and −1'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 8,
        axes: 7.5,
        grid: { halfSize: 7.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 3, b: -1, c: 4, colorKey: 'blue', label: '3x-y+4=0' },
          { a: 2, b: 1, c: 9, colorKey: 'green', label: 'k=2' },
          { a: -0.5, b: 1, c: 9, colorKey: 'rose', label: 'k=-1/2' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: '3x − y + 4 = 0' },
        { color: '#34d399', label: 'k = 2 (45°)' },
        { color: '#fb7185', label: 'k = −1/2 (45°)' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Read slopes m₁ = −k and m₂ = 3',
          body: D(R`\tan\frac{\pi}{4} = 1 = \left|\frac{-k - 3}{1 - 3k}\right|`)
        },
        {
          title: 'Step 2: Solve both ± cases',
          body: D(R`k + 3 = 1 - 3k \;\Rightarrow\; 4k = -2 \;\Rightarrow\; k = -\tfrac{1}{2}`)
            + D(R`k + 3 = -(1 - 3k) \;\Rightarrow\; 2k = 4 \;\Rightarrow\; k = 2`)
        }
      ],
      answer: T(R`k = 2 \text{ or } k = -\tfrac{1}{2}`),
      intuition: `<strong>Perpendicular pair!</strong> Notice ${T('(2)(-1/2) = -1')} because the two lines at ±45° to a given line are always perpendicular to each other!`
    },
    {
      id: 23,
      ref: 'Q16(iii)',
      section: S4,
      shortTitle: 'Normal Form of x/a + y/b = 1 ⇒ 1/p² = 1/a² + 1/b²',
      tag: 'Normal Form • Deduction',
      question: R`Transform \(\frac{x}{a} + \frac{y}{b} = 1\) (\(a > 0, b > 0\)) into normal form. If its perpendicular distance from the origin is \(p\), deduce that \(\frac{1}{p^2} = \frac{1}{a^2} + \frac{1}{b^2}\).`,
      quiz: {
        type: 'numeric',
        prompt: 'If a = 3 and b = 4, what is p?',
        correct: 2.4,
        tolerance: 0.02,
        placeholder: 'e.g. 12/5'
      },
      scene: {
        view: 'xy',
        extent: 5,
        axes: 4.5,
        grid: { halfSize: 4.5, step: 1, toggleId: 'grid' },
        lines2d: [{ a: 4, b: 3, c: -12, colorKey: 'blue', label: 'x/3+y/4=1' }],
        extraLines: [seg([0, 0], [1.92, 1.44], 'rose', 2.4, [4, 4])],
        points: [
          pt2([3, 0], '(a,0)', 'green'),
          pt2([0, 4], '(0,b)', 'amber'),
          pt2([1.92, 1.44], 'p', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'x/a + y/b = 1' },
        { color: '#fb7185', label: 'Origin distance p' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Divide by √(1/a² + 1/b²)',
          body: D(R`\frac{x/a + y/b}{\sqrt{\frac{1}{a^2} + \frac{1}{b^2}}} = \frac{1}{\sqrt{\frac{1}{a^2} + \frac{1}{b^2}}}`)
        },
        {
          title: 'Step 2: Equate RHS to p and square',
          body: D(R`p = \frac{1}{\sqrt{\frac{1}{a^2} + \frac{1}{b^2}}} \;\Rightarrow\; \frac{1}{p^2} = \frac{1}{a^2} + \frac{1}{b^2}`)
        }
      ],
      answer: T(R`\frac{1}{p^2} = \frac{1}{a^2} + \frac{1}{b^2}`),
      intuition: `<strong>Right-triangle altitude:</strong> Comparing area ${T('\\tfrac{1}{2}ab = \\tfrac{1}{2}p\\sqrt{a^2+b^2}')} gives the exact same identity!`
    },
    {
      id: 24,
      ref: 'Q17(i)',
      section: S4,
      shortTitle: 'Parallel to 3x+4y=7 through Intersection',
      tag: 'Family of Lines',
      question: R`Find the equation of the line parallel to \(3x + 4y = 7\) and passing through the intersection of \(x - 2y - 3 = 0\) and \(x + 3y - 6 = 0\).`,
      quiz: {
        type: 'mcq',
        prompt: 'Which equation represents the required line?',
        options: ['3x + 4y − 15 = 0', '3x + 4y + 15 = 0', '4x − 3y − 15 = 0', '3x − 4y − 15 = 0'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 6,
        axes: 5.5,
        grid: { halfSize: 5.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 1, b: -2, c: -3, colorKey: 'blue', label: 'x-2y=3' },
          { a: 1, b: 3, c: -6, colorKey: 'green', label: 'x+3y=6' },
          { a: 3, b: 4, c: -15, colorKey: 'rose', label: '3x+4y=15' }
        ],
        points: [pt2([4.2, 0.6], 'P(21/5, 3/5)', 'rose')]
      },
      legend: [
        { color: '#38bdf8', label: 'x − 2y − 3 = 0' },
        { color: '#34d399', label: 'x + 3y − 6 = 0' },
        { color: '#fb7185', label: '3x + 4y − 15 = 0' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Find the intersection point',
          body: D(R`5y = 3 \;\Rightarrow\; y = \tfrac{3}{5},\quad x = 3 + \tfrac{6}{5} = \tfrac{21}{5}`)
        },
        {
          title: 'Step 2: Use parallel form 3x + 4y = k',
          body: D(R`k = 3\!\left(\tfrac{21}{5}\right) + 4\!\left(\tfrac{3}{5}\right) = \tfrac{75}{5} = 15 \;\Rightarrow\; 3x + 4y - 15 = 0`)
        }
      ],
      answer: T('3x + 4y - 15 = 0'),
      intuition: `<strong>Parallel keeps (3, 4):</strong> Only the constant term changes.`
    },
    {
      id: 25,
      ref: 'Q17(ii)',
      section: S4,
      shortTitle: 'Through Origin & Intersection of 2x−y+5=0, x+y+1=0',
      tag: 'Family of Lines',
      question: R`Find the equation of the straight line passing through the origin and the intersection of \(2x - y + 5 = 0\) and \(x + y + 1 = 0\).`,
      quiz: {
        type: 'mcq',
        prompt: 'Which equation represents the required line?',
        options: ['x + 2y = 0', '2x + y = 0', 'x − 2y = 0', '2x − y = 0'],
        correct: 0
      },
      scene: {
        view: 'xy',
        extent: 4,
        axes: 3.6,
        grid: { halfSize: 3.5, step: 1, toggleId: 'grid' },
        lines2d: [
          { a: 2, b: -1, c: 5, colorKey: 'blue', label: '2x-y+5=0' },
          { a: 1, b: 1, c: 1, colorKey: 'green', label: 'x+y+1=0' },
          { a: 1, b: 2, c: 0, colorKey: 'rose', label: 'x+2y=0' }
        ],
        points: [
          pt2([0, 0], 'O(0,0)', 'amber'),
          pt2([-2, 1], 'P(-2,1)', 'rose')
        ]
      },
      legend: [
        { color: '#38bdf8', label: '2x − y + 5 = 0' },
        { color: '#34d399', label: 'x + y + 1 = 0' },
        { color: '#fb7185', label: 'x + 2y = 0' }
      ],
      toggles: [{ id: 'grid', label: 'XY Grid', default: true }],
      steps: [
        {
          title: 'Step 1: Find the intersection point',
          body: D(R`(2x - y + 5) + (x + y + 1) = 0 \;\Rightarrow\; 3x + 6 = 0 \;\Rightarrow\; x = -2,\; y = 1`)
        },
        {
          title: 'Step 2: Line through (0, 0) and (−2, 1)',
          body: D(R`y - 0 = \frac{1 - 0}{-2 - 0}(x - 0) \;\Rightarrow\; x + 2y = 0`)
        }
      ],
      answer: T('x + 2y = 0'),
      intuition: `<strong>Eliminate the constant directly:</strong> ${T('(2x-y+5) - 5(x+y+1) = -3x - 6y = 0 \\implies x + 2y = 0')}!`
    }
  ]
};
