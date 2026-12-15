import { tex } from '../../core/math.js';

export const MODULE_DATA = {
  id: 'lines-and-planes',
  title: 'Lines & Planes Lab',
  subtitle: 'Intersections, Distances & Angles',
  questions: [
    {
      id: 1,
      shortTitle: 'Angle Between Two Planes',
      tag: 'Planes • Angle',
      question: 'Find the acute angle between the planes x + y + z = 1 and x − y + z = 2.',
      quiz: {
        type: 'mcq',
        prompt: 'Select the acute angle between the two planes:',
        options: ['cos⁻¹(1/3)', 'cos⁻¹(1/2) = 60°', 'cos⁻¹(2/3)', '90°'],
        correct: 0
      },
      scene: {
        axes: 1.5,
        planes: [
          { normal: [1, 1, 1], size: 1.25, toggleId: 'p1' },
          { normal: [1, -1, 1], size: 1.25, fill: 'rgba(56,189,248,0.12)', stroke: 'rgba(56,189,248,0.45)', toggleId: 'p2' }
        ],
        vectors: [
          { to: [0.65, 0.65, 0.65], colorKey: 'amber', label: 'n₁(1,1,1)', toggleId: 'normals' },
          { to: [0.65, -0.65, 0.65], colorKey: 'blue', label: 'n₂(1,-1,1)', toggleId: 'normals' }
        ]
      },
      legend: [
        { color: '#a78bfa', label: 'Plane 1 (n₁)' },
        { color: '#38bdf8', label: 'Plane 2 (n₂)' },
        { color: '#fbbf24', label: 'Normal vectors' }
      ],
      toggles: [
        { id: 'p1', label: 'Plane 1', default: true },
        { id: 'p2', label: 'Plane 2', default: true },
        { id: 'normals', label: 'Normal Vectors', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Read the normal vectors',
          body: `${tex('\\vec{n}_1 = (1, 1, 1), \\quad \\vec{n}_2 = (1, -1, 1)', true)}`
        },
        {
          title: 'Step 2: Apply the angle between normals formula',
          body: `${tex('\\cos\\theta = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|} = \\frac{|1(1) + 1(-1) + 1(1)|}{\\sqrt{3}\\cdot\\sqrt{3}} = \\frac{1}{3}', true)}`
        }
      ],
      answer: `${tex('\\theta = \\cos^{-1}\\!\\left(\\tfrac{1}{3}\\right) \\approx 70.53^\\circ')}`,
      intuition: `<strong>Planes Match Normals:</strong> The angle between two planes is always identical to the angle between their perpendicular normal vectors!`
    },
    {
      id: 2,
      shortTitle: 'Line–Plane Intersection',
      tag: 'Line & Plane • Intersection',
      question: 'Find the point where the line (x, y, z) = (1, 0, 2) + t(1, 2, −1) intersects the plane x + y + z = 5.',
      quiz: {
        type: 'mcq',
        prompt: 'What is the intersection point?',
        options: ['(1, 0, 2)', '(2, 2, 1)', '(3, 4, 0)', '(0, −2, 3)'],
        correct: 1
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        plane: { normal: [1, 1, 1], origin: [0.4, 0.4, 0.4], size: 1.3, toggleId: 'plane' },
        extraLines: [
          { from: [0, -0.8, 1.0], to: [1.0, 1.2, 0.0], colorKey: 'blue', width: 2.8 }
        ],
        points: [
          { point: [0.5, 0.2, 0.5], colorKey: 'rose', label: 'P(2,2,1)' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Line r(t)' },
        { color: '#a78bfa', label: 'Plane x+y+z=5' },
        { color: '#fb7185', label: 'Intersection P(2,2,1)' }
      ],
      toggles: [
        { id: 'plane', label: 'Show Plane', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Write parametric coordinates of the line',
          body: `${tex('x = 1 + t, \\quad y = 2t, \\quad z = 2 - t', true)}`
        },
        {
          title: 'Step 2: Substitute into the plane equation',
          body: `${tex('(1 + t) + 2t + (2 - t) = 5 \\implies 3 + 2t = 5 \\implies t = 1', true)}`
        },
        {
          title: 'Step 3: Evaluate at t = 1',
          body: `${tex('P = (1 + 1,\\; 2(1),\\; 2 - 1) = (2, 2, 1)', true)}`
        }
      ],
      answer: `Intersection point: ${tex('P(2, 2, 1)')}`,
      intuition: `<strong>1D Parameter in 3D:</strong> Substituting ${tex('x(t), y(t), z(t)')} into the plane turns a 3D intersection into a simple 1-variable linear equation for ${tex('t')}.`
    },
    {
      id: 3,
      shortTitle: 'Foot of Perpendicular',
      tag: 'Point to Plane • Distance',
      question: 'Find the foot of the perpendicular from P(1, 2, 3) to the XY-plane (z = 0) and the perpendicular distance.',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the perpendicular distance from P(1, 2, 3) to z = 0:',
        correct: 3,
        tolerance: 0.05
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        plane: { normal: [0, 0, 1], size: 1.35, toggleId: 'plane' },
        extraLines: [
          { from: [0.35, 0.7, 1.05], to: [0.35, 0.7, 0], colorKey: 'rose', width: 2.4, dash: [4, 4] }
        ],
        points: [
          { point: [0.35, 0.7, 1.05], colorKey: 'blue', label: 'P(1,2,3)' },
          { point: [0.35, 0.7, 0], colorKey: 'green', label: 'Foot M(1,2,0)' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Point P' },
        { color: '#34d399', label: 'Foot M on Plane' },
        { color: '#fb7185', label: 'Perpendicular PM' }
      ],
      toggles: [
        { id: 'plane', label: 'Plane z = 0', default: true },
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Direction of perpendicular',
          body: `The normal to ${tex('z = 0')} is ${tex('(0, 0, 1)')}, so dropping straight down keeps ${tex('x')} and ${tex('y')} unchanged.`
        },
        {
          title: 'Step 2: Foot of perpendicular & distance',
          body: `${tex('M = (1, 2, 0), \\quad d = |3 - 0| = 3', true)}`
        }
      ],
      answer: `Foot ${tex('M(1, 2, 0)')}, Distance = ${tex('3')}`,
      intuition: `<strong>Straight Drop:</strong> The shortest path from any point to a plane always travels along the plane's normal vector.`,
      sandbox: {
        params: [
          { id: 'pz', label: 'Point P z', min: -4, max: 4, step: 1, default: 3 }
        ],
        compute: ({ pz }) => {
          const zScaled = pz * 0.35;
          const dist = Math.abs(pz);
          return {
            question: `Find the foot of the perpendicular from P(1, 2, ${pz}) to the XY-plane (z = 0) and the perpendicular distance.`,
            quiz: { correct: dist },
            scene: {
              axes: 1.5,
              grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
              plane: { normal: [0, 0, 1], size: 1.35, toggleId: 'plane' },
              extraLines: [
                { from: [0.35, 0.7, zScaled], to: [0.35, 0.7, 0], colorKey: 'rose', width: 2.4, dash: [4, 4] }
              ],
              points: [
                { point: [0.35, 0.7, zScaled], colorKey: 'blue', label: `P(1,2,${pz})` },
                { point: [0.35, 0.7, 0], colorKey: 'green', label: 'M(1,2,0)' }
              ]
            },
            steps: [
              {
                title: 'Step 1: Drop along normal (0, 0, 1)',
                body: `From ${tex(`P(1, 2, ${pz})`)}, keep ${tex('x=1, y=2')} and set ${tex('z=0')}.`
              },
              {
                title: 'Step 2: Perpendicular distance',
                body: `${tex(`M = (1, 2, 0), \\quad d = |${pz}| = ${dist}`, true)}`
              }
            ],
            answer: `Foot ${tex('M(1, 2, 0)')}, Distance = ${tex(String(dist))}`
          };
        }
      }
    },
    {
      id: 4,
      shortTitle: 'Parallel Planes Distance',
      tag: 'Planes • Distance',
      question: 'Find the distance between the parallel planes 2x + 2y + z = 3 and 2x + 2y + z = 9.',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the distance between the parallel planes:',
        correct: 2,
        tolerance: 0.05
      },
      scene: {
        axes: 1.5,
        planes: [
          { normal: [2, 2, 1], origin: [0, 0, 0.2], size: 1.2, toggleId: 'planes' },
          { normal: [2, 2, 1], origin: [0, 0, 0.85], size: 1.2, fill: 'rgba(52,211,153,0.12)', stroke: 'rgba(52,211,153,0.45)', toggleId: 'planes' }
        ],
        extraLines: [
          { from: [0, 0, 0.2], to: [0.43, 0.43, 0.42], colorKey: 'rose', width: 2.5 }
        ]
      },
      legend: [
        { color: '#a78bfa', label: '2x+2y+z = 3' },
        { color: '#34d399', label: '2x+2y+z = 9' },
        { color: '#fb7185', label: 'Distance d = 2' }
      ],
      toggles: [
        { id: 'planes', label: 'Show Both Planes', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Recall distance between parallel planes',
          body: `${tex('d = \\frac{|d_2 - d_1|}{\\sqrt{a^2 + b^2 + c^2}}', true)}`
        },
        {
          title: 'Step 2: Substitute a=2, b=2, c=1, d₁=3, d₂=9',
          body: `${tex('d = \\frac{|9 - 3|}{\\sqrt{2^2 + 2^2 + 1^2}} = \\frac{6}{\\sqrt{9}} = 2', true)}`
        }
      ],
      answer: `Distance between planes = ${tex('2')} units`,
      intuition: `<strong>Normalize the Normal:</strong> Dividing ${tex('|d_2 - d_1|')} by ${tex('|\\vec{n}| = 3')} converts the offset difference into true perpendicular 3D distance.`
    },
    {
      id: 5,
      shortTitle: 'Shortest Distance: Skew Lines',
      tag: 'Skew Lines • Distance',
      question: 'Find the shortest distance between the skew lines r₁ = (0,0,0) + s(1,0,0) and r₂ = (0,0,2) + t(0,1,0).',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the shortest distance between the skew lines:',
        correct: 2,
        tolerance: 0.05
      },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        extraLines: [
          { from: [-1.2, 0, 0], to: [1.2, 0, 0], colorKey: 'blue', width: 2.8 },
          { from: [0, -1.2, 0.8], to: [0, 1.2, 0.8], colorKey: 'green', width: 2.8 },
          { from: [0, 0, 0], to: [0, 0, 0.8], colorKey: 'rose', width: 2.6, dash: [4, 4], toggleId: 'dist' }
        ],
        points: [
          { point: [0, 0, 0], colorKey: 'blue', label: 'L₁' },
          { point: [0, 0, 0.8], colorKey: 'green', label: 'L₂' }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Line 1 (x-axis)' },
        { color: '#34d399', label: 'Line 2 (z = 2)' },
        { color: '#fb7185', label: 'Shortest Distance = 2' }
      ],
      toggles: [
        { id: 'dist', label: 'Common Perpendicular', default: true },
        { id: 'grid', label: 'XY Grid', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Compute common perpendicular direction b₁ × b₂',
          body: `${tex('\\vec{b}_1 \\times \\vec{b}_2 = (1,0,0) \\times (0,1,0) = (0,0,1)', true)}`
        },
        {
          title: 'Step 2: Project (a₂ − a₁) onto b₁ × b₂',
          body: `${tex('d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|} = \\frac{|(0,0,2)\\cdot(0,0,1)|}{1} = 2', true)}`
        }
      ],
      answer: `Shortest distance = ${tex('2')} units`,
      intuition: `<strong>Common Perpendicular:</strong> Skew lines never intersect or run parallel—their closest bridge is the unique segment perpendicular to both lines.`
    }
  ]
};

// Step-synced visual progression
const LP_STEP_LAYERS = {
  1: [{ p1: true, p2: true, normals: false }, { normals: true }],
  5: [{ dist: false }, { dist: true }]
};
MODULE_DATA.questions.forEach((q) => {
  const layers = LP_STEP_LAYERS[q.id];
  if (layers && q.steps.length >= 2) {
    q.steps[0] = { ...q.steps[0], layers: layers[0] };
    q.steps[1] = { ...q.steps[1], layers: layers[1] };
  }
});
