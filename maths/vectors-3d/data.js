import { tex } from '../../core/math.js';

export const MODULE_DATA = {
  id: 'vectors-3d',
  title: '3D Vectors Lab',
  subtitle: 'Dot, Cross & Triple Products',
  questions: [
    {
      id: 1,
      shortTitle: 'Dot Product & Angle',
      tag: 'Dot Product • Angle',
      question: 'Find the angle θ between vectors a = (1, 1, 0) and b = (0, 1, 1).',
      concept: {
        title: 'How the Dot Product Formula Is Derived (Law of Cosines)',
        why: `The dot product ${tex('\\vec{a}\\cdot\\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3')} looks like an arbitrary sum of products—until you derive it from the <strong>Law of Cosines</strong> on the triangle formed by ${tex('\\vec{a}')}, ${tex('\\vec{b}')}, and ${tex('\\vec{a} - \\vec{b}')}!`,
        formulaWhy: `Why does ${tex('a_1 b_1 + a_2 b_2 + a_3 b_3 = |\\vec{a}||\\vec{b}|\\cos\\theta')}?`,
        derivationSteps: [
          `Law of Cosines on the triangle: ${tex('|\\vec{a}-\\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 - 2|\\vec{a}||\\vec{b}|\\cos\\theta')}.`,
          `Expand LHS in coordinates: ${tex('(a_1-b_1)^2 + (a_2-b_2)^2 + (a_3-b_3)^2 = |\\vec{a}|^2 + |\\vec{b}|^2 - 2(a_1b_1+a_2b_2+a_3b_3)')}.`,
          `Cancel ${tex('|\\vec{a}|^2 + |\\vec{b}|^2')} and divide by ${tex('-2')} to get ${tex('a_1b_1+a_2b_2+a_3b_3 = |\\vec{a}||\\vec{b}|\\cos\\theta')}.`
        ]
      },
      conceptVisual: {
        type: 'diagram',
        title: 'Triangle Behind the Dot Product',
        svg: `<svg viewBox="0 0 300 150" width="300" height="150" role="img" aria-label="Triangle formed by vectors a, b, and a - b with angle theta">
          <line x1="40" y1="120" x2="250" y2="120" stroke="var(--green)" stroke-width="2.5"/>
          <line x1="40" y1="120" x2="175" y2="35" stroke="var(--blue)" stroke-width="2.5"/>
          <line x1="175" y1="35" x2="250" y2="120" stroke="var(--amber)" stroke-width="2" stroke-dasharray="5 3"/>
          <path d="M 78,120 A 38,38 0 0 0 71,100" fill="none" stroke="var(--rose)" stroke-width="2.2"/>
          <text x="84" y="109" fill="var(--rose)" font-size="13" font-weight="700">θ</text>
          <text x="95" y="70" fill="var(--blue)" font-size="13" font-weight="700">a</text>
          <text x="145" y="138" fill="var(--green)" font-size="13" font-weight="700">b</text>
          <text x="218" y="74" fill="var(--amber)" font-size="13" font-weight="700">a − b</text>
        </svg>`,
        callouts: [
          { label: 'Algebraic side', detail: 'Expanding |a − b|² leaves −2(a₁b₁ + a₂b₂ + a₃b₃).', color: 'blue' },
          { label: 'Geometric side', detail: 'Law of Cosines leaves −2|a||b| cos θ.', color: 'green' }
        ]
      },
      quiz: {
        type: 'numeric',
        prompt: 'Enter the angle θ in degrees:',
        correct: 60,
        tolerance: 0.5
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        vectors: [
          { to: [1, 1, 0], colorKey: 'blue', label: 'a(1,1,0)' },
          { to: [0, 1, 1], colorKey: 'green', label: 'b(0,1,1)' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Vector a = (1, 1, 0)' },
        { color: '#34d399', label: 'Vector b = (0, 1, 1)' }
      ],
      toggles: [
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Compute the dot product a · b',
          body: `${tex('\\vec{a}\\cdot\\vec{b} = (1)(0) + (1)(1) + (0)(1) = 1', true)}`
        },
        {
          title: 'Step 2: Find magnitudes |a| and |b|',
          body: `${tex('|\\vec{a}| = \\sqrt{1^2+1^2+0^2} = \\sqrt{2}, \\quad |\\vec{b}| = \\sqrt{0^2+1^2+1^2} = \\sqrt{2}', true)}`
        },
        {
          title: 'Step 3: Solve for cos θ',
          body: `${tex('\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|} = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ', true)}`
        }
      ],
      answer: `${tex('\\theta = 60^\\circ \\;(\\tfrac{\\pi}{3}\\text{ rad})')}`,
      intuition: `<strong>Geometric Intuition:</strong> The dot product measures how much two vectors point in the same direction. Here half of ${tex('|\\vec{a}|')} aligns with ${tex('\\vec{b}')}, giving ${tex('\\cos 60^\\circ = 0.5')}.`
    },
    {
      id: 2,
      shortTitle: 'Vector Projection',
      tag: 'Dot Product • Projection',
      question: 'Find the scalar projection of a = (2, 1, 2) onto b = (1, 0, 0) and visualize the drop.',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the scalar projection of a onto b:',
        correct: 2,
        tolerance: 0.05
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        vectors: [
          { to: [1.2, 0.6, 1.2], colorKey: 'blue', label: 'a' },
          { to: [1.4, 0, 0], colorKey: 'green', label: 'b' },
          { to: [1.2, 0, 0], colorKey: 'amber', label: 'proj_b(a)', toggleId: 'proj' },
          { from: [1.2, 0.6, 1.2], to: [1.2, 0, 0], colorKey: 'rose', dashed: true, toggleId: 'proj' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Vector a' },
        { color: '#34d399', label: 'Vector b' },
        { color: '#fbbf24', label: 'Projection on b' }
      ],
      toggles: [
        { id: 'proj', label: 'Show Projection Drop', default: true },
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Recall scalar projection formula',
          body: `${tex('\\text{comp}_{\\vec{b}}\\vec{a} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}', true)}`
        },
        {
          title: 'Step 2: Substitute a = (2, 1, 2) and b = (1, 0, 0)',
          body: `${tex('\\vec{a}\\cdot\\vec{b} = 2(1) + 1(0) + 2(0) = 2, \\quad |\\vec{b}| = 1', true)}`
        },
        {
          title: 'Step 3: Compute projection',
          body: `${tex('\\text{comp}_{\\vec{b}}\\vec{a} = \\frac{2}{1} = 2', true)}`
        }
      ],
      answer: `Scalar projection = ${tex('2')}`,
      intuition: `<strong>Shadow Analogy:</strong> Shine a light perpendicular to ${tex('\\vec{b}')}; the dashed red segment drops straight down to show the exact shadow of ${tex('\\vec{a}')} along ${tex('\\vec{b}')}.`
    },
    {
      id: 3,
      shortTitle: 'Cross Product & Normal',
      tag: 'Cross Product • Normal',
      question: 'Find a × b for a = (1, 0, 0) and b = (0, 1, 0), and verify it is perpendicular to both.',
      quiz: {
        type: 'mcq',
        prompt: 'What is a × b?',
        options: ['(0, 0, 1)', '(0, 0, −1)', '(1, 1, 0)', '(0, 1, 1)'],
        correct: 0
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        parallelogram: { a: [1.1, 0, 0], b: [0, 1.1, 0], toggleId: 'para' },
        vectors: [
          { to: [1.1, 0, 0], colorKey: 'blue', label: 'a' },
          { to: [0, 1.1, 0], colorKey: 'green', label: 'b' },
          { to: [0, 0, 1.2], colorKey: 'rose', label: 'a × b', toggleId: 'cross' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Vector a' },
        { color: '#34d399', label: 'Vector b' },
        { color: '#fb7185', label: 'Normal a × b' }
      ],
      toggles: [
        { id: 'cross', label: 'Show a × b', default: true },
        { id: 'para', label: 'Span Plane', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Set up the determinant',
          body: `${tex('\\vec{a}\\times\\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{vmatrix}', true)}`
        },
        {
          title: 'Step 2: Expand along the top row',
          body: `${tex('\\vec{a}\\times\\vec{b} = \\hat{i}(0) - \\hat{j}(0) + \\hat{k}(1\\cdot 1 - 0) = (0, 0, 1)', true)}`
        }
      ],
      answer: `${tex('\\vec{a}\\times\\vec{b} = (0, 0, 1) = \\hat{k}')}`,
      intuition: `<strong>Right-Hand Rule:</strong> Curl your right-hand fingers from ${tex('\\vec{a}')} toward ${tex('\\vec{b}')}; your thumb points straight up along ${tex('+z')}!`
    },
    {
      id: 4,
      shortTitle: 'Parallelogram Area',
      tag: 'Cross Product • Area',
      question: 'Find the area of the parallelogram spanned by a = (2, 0, 0) and b = (1, 2, 0).',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the area of the parallelogram:',
        correct: 4,
        tolerance: 0.05
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        parallelogram: { a: [1.1, 0, 0], b: [0.55, 1.1, 0], toggleId: 'para' },
        vectors: [
          { to: [1.1, 0, 0], colorKey: 'blue', label: 'a(2,0,0)' },
          { to: [0.55, 1.1, 0], colorKey: 'green', label: 'b(1,2,0)' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Vector a = (2, 0, 0)' },
        { color: '#34d399', label: 'Vector b = (1, 2, 0)' },
        { color: '#a78bfa', label: 'Parallelogram Area = |a × b|' }
      ],
      toggles: [
        { id: 'para', label: 'Show Parallelogram', default: true },
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Compute a × b',
          body: `${tex('\\vec{a}\\times\\vec{b} = (2, 0, 0) \\times (1, 2, 0) = (0, 0, 2\\cdot 2 - 0) = (0, 0, 4)', true)}`
        },
        {
          title: 'Step 2: Take the magnitude |a × b|',
          body: `${tex('\\text{Area} = |\\vec{a}\\times\\vec{b}| = \\sqrt{0^2 + 0^2 + 4^2} = 4', true)}`
        }
      ],
      answer: `Area = ${tex('4')} square units (triangle area = ${tex('2')})`,
      intuition: `<strong>Base × Height:</strong> Base is ${tex('|\\vec{a}| = 2')} and height along y is ${tex('2')}, so ${tex('2 \\times 2 = 4')}!`
    },
    {
      id: 5,
      shortTitle: 'Parallelepiped Volume',
      tag: 'Triple Product • Volume',
      question: 'Find the volume of the parallelepiped spanned by a = (2, 0, 0), b = (0, 3, 0), and c = (0, 1, 2).',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the volume of the parallelepiped:',
        correct: 12,
        tolerance: 0.05
      },
      scene: {
        axes: 1.5,
        // One uniform scale (0.35 per unit) so the box keeps its true proportions
        parallelepiped: { a: [0.7, 0, 0], b: [0, 1.05, 0], v: [0, 0.35, 0.7], toggleId: 'box' },
        vectors: [
          { to: [0.7, 0, 0], colorKey: 'blue', label: 'a' },
          { to: [0, 1.05, 0], colorKey: 'green', label: 'b' },
          { to: [0, 0.35, 0.7], colorKey: 'amber', label: 'c' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'a = (2, 0, 0)' },
        { color: '#34d399', label: 'b = (0, 3, 0)' },
        { color: '#fbbf24', label: 'c = (0, 1, 2)' }
      ],
      toggles: [
        { id: 'box', label: 'Show Parallelepiped', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Recall scalar triple product formula',
          body: `${tex('V = |\\vec{a}\\cdot(\\vec{b}\\times\\vec{c})| = \\left|\\det\\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 1 & 2 \\end{pmatrix}\\right|', true)}`
        },
        {
          title: 'Step 2: Evaluate the determinant',
          body: `${tex('V = |2(3\\cdot 2 - 0\\cdot 1)| = |2 \\times 6| = 12', true)}`
        }
      ],
      answer: `Volume = ${tex('12')} cubic units`,
      intuition: `<strong>Base Area × Height:</strong> Base area in XY is ${tex('2\\times 3 = 6')} and vertical height is ${tex('c_z = 2')}, giving ${tex('6 \\times 2 = 12')}.`,
      sandbox: {
        params: [
          { id: 'ax', label: 'a_x', min: 1, max: 4, step: 1, default: 2 },
          { id: 'by', label: 'b_y', min: 1, max: 4, step: 1, default: 3 },
          { id: 'cz', label: 'c_z', min: 0, max: 4, step: 1, default: 2 }
        ],
        compute: ({ ax, by, cz }) => {
          const vol = Math.abs(ax * by * cz);
          const k = 0.35; // same scale on every axis
          const sa = ax * k, sb = by * k, sc = cz * k;
          return {
            question: `Find the volume of the parallelepiped spanned by a = (${ax}, 0, 0), b = (0, ${by}, 0), and c = (0, 1, ${cz}).`,
            quiz: { correct: vol },
            scene: {
              axes: 1.5,
              parallelepiped: { a: [sa, 0, 0], b: [0, sb, 0], v: [0, k, sc], toggleId: 'box' },
              vectors: [
                { to: [sa, 0, 0], colorKey: 'blue', label: `a(${ax},0,0)` },
                { to: [0, sb, 0], colorKey: 'green', label: `b(0,${by},0)` },
                { to: [0, k, sc], colorKey: 'amber', label: `c(0,1,${cz})` }
              ]
            },
            steps: [
              {
                title: 'Step 1: Determinant setup',
                body: `${tex(`V = \\left|\\det\\begin{pmatrix} ${ax} & 0 & 0 \\\\ 0 & ${by} & 0 \\\\ 0 & 1 & ${cz} \\end{pmatrix}\\right|`, true)}`
              },
              {
                title: 'Step 2: Multiply base area by height',
                body: `${tex(`V = |${ax} \\cdot ${by} \\cdot ${cz}| = ${vol}`, true)}`
              }
            ],
            answer: `Volume = ${tex(String(vol))} cubic units${vol === 0 ? ' (flat / coplanar!)' : ''}`
          };
        }
      }
    },
    {
      id: 6,
      shortTitle: 'Coplanarity Test',
      tag: 'Triple Product • Coplanar',
      question: 'Determine whether a = (1, 2, 0), b = (2, 1, 0), and c = (3, 3, 0) are coplanar.',
      quiz: {
        type: 'mcq',
        prompt: 'Are vectors a, b, and c coplanar?',
        options: ['Yes, because a·(b × c) = 0', 'No, because volume = 3', 'Only if a ⊥ b', 'Cannot be determined'],
        correct: 0
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        parallelogram: { a: [0.6, 1.2, 0], b: [1.2, 0.6, 0], toggleId: 'plane' },
        vectors: [
          { to: [0.6, 1.2, 0], colorKey: 'blue', label: 'a' },
          { to: [1.2, 0.6, 0], colorKey: 'green', label: 'b' },
          { to: [1.5, 1.5, 0], colorKey: 'amber', label: 'c = a+b' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'a = (1, 2, 0)' },
        { color: '#34d399', label: 'b = (2, 1, 0)' },
        { color: '#fbbf24', label: 'c = (3, 3, 0)' }
      ],
      toggles: [
        { id: 'plane', label: 'Shared Plane', default: true },
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Compute the scalar triple product',
          body: `${tex('\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = \\det\\begin{pmatrix} 1 & 2 & 0 \\\\ 2 & 1 & 0 \\\\ 3 & 3 & 0 \\end{pmatrix} = 0', true)}`
        },
        {
          title: 'Step 2: Interpret volume = 0',
          body: `Since the 3rd column is all zeros (and ${tex('\\vec{c} = \\vec{a} + \\vec{b}')}), the parallelepiped has zero volume—all three vectors lie in the same plane!`
        }
      ],
      answer: `Yes — they are coplanar (${tex('[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0')}).`,
      intuition: `<strong>Zero Volume = Flat:</strong> Whenever three vectors lie in a single 2D plane, the 3D box they form is completely squashed flat, so its volume is <strong>0</strong>.`
    }
  ]
};

// Step-synced visual progression: Step 1 shows base vectors, Step 2 reveals projection/cross/area/box
const VECTOR_STEP_LAYERS = {
  2: [{ proj: false }, { proj: true }],
  3: [{ cross: false, para: true }, { cross: true }],
  4: [{ para: false }, { para: true }],
  5: [{ box: false }, { box: true }],
  6: [{ plane: false }, { plane: true }]
};
MODULE_DATA.questions.forEach((q) => {
  const layers = VECTOR_STEP_LAYERS[q.id];
  if (layers && q.steps.length >= 2) {
    q.steps[0] = { ...q.steps[0], layers: layers[0] };
    q.steps[1] = { ...q.steps[1], layers: layers[1] };
  }
});
