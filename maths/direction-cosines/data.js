import { tex } from '../../core/math.js';

export const MODULE_DATA = {
  id: 'direction-cosines',
  title: '3D Geometry Lab',
  subtitle: 'Direction Cosines & Ratios',
  questions: [
    {
      id: 1,
      shortTitle: 'Ray & 4 Cube Diagonals',
      tag: 'Cube Geometry • Identity',
      question: 'If a ray makes the angles α, β, γ and δ with four diagonals of a cube, then find cos²α + cos²β + cos²γ + cos²δ.',
      concept: {
        title: 'Why l² + m² + n² = 1 & Why Dot Product Gives cos θ',
        why: `Instead of memorizing ${tex('\\cos\\theta = l_1 l_2 + m_1 m_2 + n_1 n_2')}, remember that direction cosines ${tex('(l, m, n)')} are literally the coordinates of a <strong>unit vector</strong> along the ray!`,
        formulaWhy: `Both formulas follow from 3D Pythagoras and the Law of Cosines:`,
        derivationSteps: [
          `A unit vector ${tex('\\hat{u} = (l, m, n)')} has length ${tex('1')}, so 3D Pythagoras gives ${tex('l^2 + m^2 + n^2 = 1')}.`,
          `The angle ${tex('\\theta')} between two unit vectors ${tex('\\hat{u}_1, \\hat{u}_2')} satisfies ${tex('\\cos\\theta = \\hat{u}_1 \\cdot \\hat{u}_2 = l_1 l_2 + m_1 m_2 + n_1 n_2')}.`,
          `For a cube's 4 diagonals, ${tex('(\\pm 1, \\pm 1, \\pm 1)/\\sqrt{3}')} are unit vectors whose mixed sign terms cancel when squared and added.`
        ]
      },
      conceptVisual: {
        type: 'flow',
        title: 'Why Symmetry Locks the Sum at 4/3',
        nodes: [
          { title: 'Unit Ray Vector', expr: tex('l^2 + m^2 + n^2 = 1', true), via: '3D Pythagoras on unit length', tone: 'blue' },
          { title: '4 Unit Diagonals', expr: tex('\\frac{(\\pm 1,\\; \\pm 1,\\; \\pm 1)}{\\sqrt{3}}', true), via: 'Dot product gives cos α, cos β, cos γ, cos δ', tone: 'green' },
          { title: 'Square & Add', expr: tex('\\frac{4(l^2+m^2+n^2)}{3} = \\frac{4}{3}', true), note: 'Cross terms 2lm, 2mn, 2nl appear twice with + and twice with −', tone: 'amber' }
        ]
      },
      quiz: { type: 'numeric', prompt: 'Enter cos²α + cos²β + cos²γ + cos²δ (e.g. 4/3):', correct: 4 / 3, tolerance: 0.02 },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        cube: { scale: 1.4, offset: [-0.5, -0.5, -0.5], toggleId: 'cube' },
        cubeDiagonals: { halfSize: 0.7, toggleId: 'diags' },
        ray: { point: [0.4, 0.9, 1.1], label: 'Ray (l,m,n)' }
      },
      legend: [
        { color: '#fbbf24', label: '4 Cube Diagonals' },
        { color: '#38bdf8', label: 'Ray (l, m, n)' }
      ],
      toggles: [
        { id: 'cube', label: 'Show Cube', default: true },
        { id: 'diags', label: 'Show 4 Diagonals', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Place the cube on 3D axes',
          body: `Imagine a unit cube with one corner at the origin ${tex('O(0, 0, 0)')} and edges of length ${tex('1')} along the x, y, and z axes.<br>
          Its 4 space diagonals connect opposite corners, so their direction ratios are:
          ${tex('d_1 = (1, 1, 1), \\quad d_2 = (-1, 1, 1), \\quad d_3 = (1, -1, 1), \\quad d_4 = (1, 1, -1)', true)}`
        },
        {
          title: 'Step 2: Find direction cosines of the 4 diagonals',
          body: `Each diagonal has length ${tex('\\sqrt{1^2 + 1^2 + 1^2} = \\sqrt{3}')}. Dividing by ${tex('\\sqrt{3}')} gives their direction cosines:
          ${tex('\\begin{aligned} &\\left(\\tfrac{1}{\\sqrt{3}}, \\tfrac{1}{\\sqrt{3}}, \\tfrac{1}{\\sqrt{3}}\\right), \\quad \\left(\\tfrac{-1}{\\sqrt{3}}, \\tfrac{1}{\\sqrt{3}}, \\tfrac{1}{\\sqrt{3}}\\right), \\\\ &\\left(\\tfrac{1}{\\sqrt{3}}, \\tfrac{-1}{\\sqrt{3}}, \\tfrac{1}{\\sqrt{3}}\\right), \\quad \\left(\\tfrac{1}{\\sqrt{3}}, \\tfrac{1}{\\sqrt{3}}, \\tfrac{-1}{\\sqrt{3}}\\right) \\end{aligned}', true)}`
        },
        {
          title: 'Step 3: Write cos α, cos β, cos γ, cos δ for the ray',
          body: `Let the ray have direction cosines ${tex('(l, m, n)')}, where ${tex('l^2 + m^2 + n^2 = 1')}. Using the dot product:
          ${tex('\\cos\\alpha = \\frac{l + m + n}{\\sqrt{3}}, \\quad \\cos\\beta = \\frac{-l + m + n}{\\sqrt{3}}, \\quad \\cos\\gamma = \\frac{l - m + n}{\\sqrt{3}}, \\quad \\cos\\delta = \\frac{l + m - n}{\\sqrt{3}}', true)}`
        },
        {
          title: 'Step 4: Square and add all four terms',
          body: `Expand each square and add them together:
          ${tex('\\begin{aligned} (l + m + n)^2 &= l^2 + m^2 + n^2 + 2lm + 2mn + 2nl \\\\ (-l + m + n)^2 &= l^2 + m^2 + n^2 - 2lm + 2mn - 2nl \\\\ (l - m + n)^2 &= l^2 + m^2 + n^2 - 2lm - 2mn + 2nl \\\\ (l + m - n)^2 &= l^2 + m^2 + n^2 + 2lm - 2mn - 2nl \\end{aligned}', true)}
          Notice every cross term (${tex('2lm, 2mn, 2nl')}) has two ${tex('+')} signs and two ${tex('-')} signs, so they all cancel out!
          ${tex('\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\frac{4(l^2 + m^2 + n^2)}{3} = \\frac{4(1)}{3} = \\frac{4}{3}', true)}`
        }
      ],
      answer: `${tex('\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\tfrac{4}{3}')}`,
      intuition: `<strong>15-Year-Old Intuition:</strong> Because the 4 diagonals of a cube are completely symmetric in 3D space, no matter which way you point a flashlight (ray) from the center of the cube, the sum of the squared cosines of the angles to all 4 corners is always locked at <strong>${tex('\\tfrac{4}{3} \\approx 1.333')}</strong>! Rotate the 3D cube on the left to see all 4 diagonals.`,
      sandbox: {
        params: [
          { id: 'rx', label: 'Ray x', min: -2, max: 2, step: 0.5, default: 0.5 },
          { id: 'ry', label: 'Ray y', min: -2, max: 2, step: 0.5, default: 1.0 },
          { id: 'rz', label: 'Ray z', min: -2, max: 2, step: 0.5, default: 1.0 }
        ],
        compute: ({ rx, ry, rz }) => {
          const mag = Math.hypot(rx, ry, rz);
          const safe = mag < 1e-6 ? [0, 0, 1] : [rx / mag, ry / mag, rz / mag];
          const [l, m, n] = safe;
          const ca = (l + m + n) / Math.sqrt(3);
          const cb = (-l + m + n) / Math.sqrt(3);
          const cg = (l - m + n) / Math.sqrt(3);
          const cd = (l + m - n) / Math.sqrt(3);
          const sum = ca * ca + cb * cb + cg * cg + cd * cd;
          const rayPt = mag < 1e-6 ? [0, 0, 1.2] : [l * 1.35, m * 1.35, n * 1.35];
          const note = mag < 1e-6 ? ' (0,0,0 has zero length; using unit z-axis)' : '';

          return {
            scene: {
              axes: 1.5,
              grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
              cube: { scale: 1.4, offset: [-0.5, -0.5, -0.5], toggleId: 'cube' },
              cubeDiagonals: { halfSize: 0.7, toggleId: 'diags' },
              ray: { point: rayPt, label: `(${l.toFixed(2)}, ${m.toFixed(2)}, ${n.toFixed(2)})` }
            },
            steps: [
              {
                title: 'Step 1: Place the cube on 3D axes',
                layers: { cube: true, diags: false },
                body: `Imagine a unit cube with one corner at ${tex('O(0, 0, 0)')}. Its 4 space diagonals have direction ratios:
                ${tex('d_1 = (1, 1, 1), \\quad d_2 = (-1, 1, 1), \\quad d_3 = (1, -1, 1), \\quad d_4 = (1, 1, -1)', true)}`
              },
              {
                title: 'Step 2: Normalize your chosen ray',
                layers: { diags: true },
                body: `For ray ${tex(`(${rx}, ${ry}, ${rz})`)}${note}, the unit direction cosines are:
                ${tex(`(l, m, n) = (${l.toFixed(3)}, ${m.toFixed(3)}, ${n.toFixed(3)})`, true)}`
              },
              {
                title: 'Step 3: Compute cos²α, cos²β, cos²γ, cos²δ',
                body: `${tex(`\\cos^2\\alpha = ${(ca * ca).toFixed(4)}, \\quad \\cos^2\\beta = ${(cb * cb).toFixed(4)}, \\quad \\cos^2\\gamma = ${(cg * cg).toFixed(4)}, \\quad \\cos^2\\delta = ${(cd * cd).toFixed(4)}`, true)}`
              },
              {
                title: 'Step 4: Sum all four squared cosines',
                body: `${tex(`\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = ${sum.toFixed(4)} = \\frac{4}{3}`, true)}
                Even as you move the ray, the total stays locked at <strong>${tex('\\tfrac{4}{3}')}</strong>!`
              }
            ],
            answer: `${tex('\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\tfrac{4}{3}')} (live sum: ${tex(sum.toFixed(4))})`
          };
        }
      }
    },
    {
      id: 2,
      shortTitle: 'l+m+n=0 & l²+m²−n²=0',
      tag: 'Plane & Cone • 60°',
      question: 'Find the angle between the lines whose direction cosines satisfy the equations l + m + n = 0 and l² + m² − n² = 0.',
      quiz: { type: 'numeric', prompt: 'Enter the angle θ in degrees:', correct: 60, tolerance: 0.5 },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        cone: { radius: 1.15, steps: 24, toggleId: 'cone' },
        plane: { normal: [1, 1, 1], toggleId: 'plane' },
        twoLines: { d1: [0, 1, -1], d2: [1, 0, -1], angleLabel: '60°', angleToggleId: 'tri' },
        extraLines: [
          {
            from: [0, 1 / Math.SQRT2 * 1.15, -1 / Math.SQRT2 * 1.15],
            to: [1 / Math.SQRT2 * 1.15, 0, -1 / Math.SQRT2 * 1.15],
            colorKey: 'rose',
            width: 2,
            dash: [4, 4],
            toggleId: 'tri'
          }
        ]
      },
      legend: [
        { color: '#38bdf8', label: 'Line 1: (0, 1, −1)' },
        { color: '#34d399', label: 'Line 2: (1, 0, −1)' },
        { color: '#fb7185', label: '60° Equilateral Triangle' }
      ],
      toggles: [
        { id: 'plane', label: 'Plane (l+m+n=0)', default: true },
        { id: 'cone', label: 'Cone (l²+m²=n²)', default: true },
        { id: 'tri', label: '60° Triangle', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Eliminate n using the first equation',
          layers: { plane: true, cone: false, tri: false },
          body: `From ${tex('l + m + n = 0')}, we get:
          ${tex('n = -(l + m)', true)}`
        },
        {
          title: 'Step 2: Substitute into the second equation',
          layers: { cone: true },
          body: `Plug ${tex('n = -(l + m)')} into ${tex('l^2 + m^2 - n^2 = 0')}:
          ${tex('\\begin{aligned} l^2 + m^2 - (l + m)^2 &= 0 \\\\ l^2 + m^2 - (l^2 + 2lm + m^2) &= 0 \\\\ -2lm &= 0 \\;\\Rightarrow\\; lm = 0 \\end{aligned}', true)}
          So either ${tex('l = 0')} or ${tex('m = 0')}.`
        },
        {
          title: 'Step 3: Find direction cosines of both lines',
          body: `<strong>Case 1 (${tex('l = 0')}):</strong> ${tex('0 + m + n = 0 \\Rightarrow n = -m')}. Direction ratios: ${tex('(0, 1, -1)')}.<br>
          Direction cosines: ${tex('\\left(0, \\tfrac{1}{\\sqrt{2}}, \\tfrac{-1}{\\sqrt{2}}\\right)')}.<br><br>
          <strong>Case 2 (${tex('m = 0')}):</strong> ${tex('l + 0 + n = 0 \\Rightarrow n = -l')}. Direction ratios: ${tex('(1, 0, -1)')}.<br>
          Direction cosines: ${tex('\\left(\\tfrac{1}{\\sqrt{2}}, 0, \\tfrac{-1}{\\sqrt{2}}\\right)')}.`
        },
        {
          title: 'Step 4: Calculate the angle θ',
          layers: { tri: true },
          body: `Using ${tex('\\cos\\theta = |l_1 l_2 + m_1 m_2 + n_1 n_2|')}:
          ${tex('\\cos\\theta = \\left|0\\cdot\\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}\\cdot 0 + \\left(\\frac{-1}{\\sqrt{2}}\\right)\\left(\\frac{-1}{\\sqrt{2}}\\right)\\right| = \\frac{1}{2}', true)}
          Therefore, ${tex('\\theta = \\cos^{-1}\\left(\\tfrac{1}{2}\\right) = 60^\\circ')} (or ${tex('\\tfrac{\\pi}{3}')} radians).`
        }
      ],
      answer: `Angle between the lines: ${tex('\\theta = 60^\\circ')} (${tex('\\tfrac{\\pi}{3}')} radians)`,
      intuition: `<strong>Cube Corner Trick:</strong> The points ${tex('O(0,0,0)')}, ${tex('A(0,1,-1)')}, and ${tex('B(1,0,-1)')} form a triangle where all three sides are ${tex('\\sqrt{2}')}! An equilateral triangle always has <strong>60°</strong> angles.`
    },
    {
      id: 3,
      shortTitle: '3l+m+5n=0 & 6mn−2nl+5lm=0',
      tag: 'Plane & Cone • Factoring',
      question: 'Find the angle between the lines whose direction cosines are given by the equations 3l + m + 5n = 0 and 6mn − 2nl + 5lm = 0.',
      quiz: { type: 'mcq', prompt: 'Select the angle θ between the two lines:', options: ['cos⁻¹(1/3)', 'cos⁻¹(1/6)', 'cos⁻¹(1/2)', '90°'], correct: 1 },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        plane: { normal: [3, 1, 5], toggleId: 'plane' },
        twoLines: { d1: [1, 2, -1], d2: [-2, 1, 1], angleLabel: '80.4°' }
      },
      legend: [
        { color: '#38bdf8', label: 'Line 1: (1, 2, −1)' },
        { color: '#34d399', label: 'Line 2: (−2, 1, 1)' },
        { color: '#fb7185', label: 'Angle θ ≈ 80.41°' }
      ],
      toggles: [
        { id: 'plane', label: 'Plane (3l+m+5n=0)', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Express m in terms of l and n',
          body: `From ${tex('3l + m + 5n = 0')}:
          ${tex('m = -(3l + 5n)', true)}`
        },
        {
          title: 'Step 2: Substitute into 6mn − 2nl + 5lm = 0',
          body: `${tex('\\begin{aligned} 6[-(3l + 5n)]n - 2nl + 5l[-(3l + 5n)] &= 0 \\\\ -18ln - 30n^2 - 2nl - 15l^2 - 25ln &= 0 \\\\ -15l^2 - 45ln - 30n^2 &= 0 \\end{aligned}', true)}
          Divide both sides by ${tex('-15')}:
          ${tex('l^2 + 3ln + 2n^2 = 0 \\;\\Rightarrow\\; (l + n)(l + 2n) = 0', true)}
          So either ${tex('l = -n')} or ${tex('l = -2n')}.`
        },
        {
          title: 'Step 3: Find direction ratios of both lines',
          body: `<strong>Case 1 (${tex('l = -n')}):</strong> ${tex('m = -(3(-n) + 5n) = -2n')}.<br>
          Direction ratios: ${tex('(-n, -2n, n) \\propto (1, 2, -1)')}.<br><br>
          <strong>Case 2 (${tex('l = -2n')}):</strong> ${tex('m = -(3(-2n) + 5n) = n')}.<br>
          Direction ratios: ${tex('(-2n, n, n) \\propto (-2, 1, 1)')}.`
        },
        {
          title: 'Step 4: Find the angle θ',
          body: `Using the dot product formula for direction ratios ${tex('(1, 2, -1)')} and ${tex('(-2, 1, 1)')}:
          ${tex('\\cos\\theta = \\frac{|(1)(-2) + (2)(1) + (-1)(1)|}{\\sqrt{1^2 + 2^2 + (-1)^2}\\cdot\\sqrt{(-2)^2 + 1^2 + 1^2}} = \\frac{|-2 + 2 - 1|}{\\sqrt{6}\\cdot\\sqrt{6}} = \\frac{1}{6}', true)}
          Therefore, ${tex('\\theta = \\cos^{-1}\\left(\\tfrac{1}{6}\\right) \\approx 80.41^\\circ')}.`
        }
      ],
      answer: `Angle between the lines: ${tex('\\theta = \\cos^{-1}\\left(\\tfrac{1}{6}\\right) \\approx 80.41^\\circ')}`,
      intuition: `<strong>Tip for Exams:</strong> Always pick the variable with coefficient ${tex('1')} (here ${tex('m')} in ${tex('3l + m + 5n = 0')}) to eliminate first—it avoids fractions during substitution!`
    },
    {
      id: 4,
      shortTitle: 'Angle Between 2 Cube Diagonals',
      tag: 'Cube Geometry • Angle',
      question: 'Find the angle between two diagonals of a cube.',
      quiz: { type: 'mcq', prompt: 'Select the acute angle between two cube diagonals:', options: ['cos⁻¹(1/2)', 'cos⁻¹(1/√3)', 'cos⁻¹(1/3)', 'cos⁻¹(2/3)'], correct: 2 },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        cube: { scale: 1.4, offset: [-0.5, -0.5, -0.5], toggleId: 'cube' },
        twoLines: { d1: [1, 1, 1], d2: [-1, 1, 1], angleLabel: '70.5°' }
      },
      legend: [
        { color: '#38bdf8', label: 'Diagonal 1: (1, 1, 1)' },
        { color: '#34d399', label: 'Diagonal 2: (−1, 1, 1)' },
        { color: '#fb7185', label: 'Angle ≈ 70.53°' }
      ],
      toggles: [
        { id: 'cube', label: 'Show Cube', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Set up a unit cube',
          body: `Place a cube of side ${tex('1')} with one corner at the origin ${tex('(0, 0, 0)')} and edges along the axes.`
        },
        {
          title: 'Step 2: Pick any two space diagonals',
          body: `<ul>
            <li>Diagonal 1 joins ${tex('(0, 0, 0)')} to ${tex('(1, 1, 1)')} → Direction ratios: ${tex('(1, 1, 1)')}</li>
            <li>Diagonal 2 joins ${tex('(1, 0, 0)')} to ${tex('(0, 1, 1)')} → Direction ratios: ${tex('(-1, 1, 1)')}</li>
          </ul>`
        },
        {
          title: 'Step 3: Apply the angle formula',
          body: `${tex('\\cos\\theta = \\frac{|(1)(-1) + (1)(1) + (1)(1)|}{\\sqrt{1^2 + 1^2 + 1^2}\\cdot\\sqrt{(-1)^2 + 1^2 + 1^2}} = \\frac{|-1 + 1 + 1|}{\\sqrt{3}\\cdot\\sqrt{3}} = \\frac{1}{3}', true)}
          Therefore, the acute angle is ${tex('\\theta = \\cos^{-1}\\left(\\tfrac{1}{3}\\right) \\approx 70.53^\\circ')} (and the obtuse angle is ${tex('180^\\circ - 70.53^\\circ \\approx 109.47^\\circ')}).`
        }
      ],
      answer: `Acute angle between two diagonals of a cube: ${tex('\\theta = \\cos^{-1}\\left(\\tfrac{1}{3}\\right) \\approx 70.53^\\circ')}`,
      intuition: `<strong>Fun Fact:</strong> Every pair of space diagonals inside a cube crosses at this exact same angle (${tex('70.53^\\circ')} / ${tex('109.47^\\circ')}), which is also the famous tetrahedral bond angle in a methane (${tex('\\text{CH}_4')}) molecule!`,
      sandbox: {
        params: [
          { id: 'dx', label: 'Diag 2 x', min: -1, max: 1, step: 2, default: -1 },
          { id: 'dy', label: 'Diag 2 y', min: -1, max: 1, step: 2, default: 1 },
          { id: 'dz', label: 'Diag 2 z', min: -1, max: 1, step: 2, default: 1 }
        ],
        compute: ({ dx, dy, dz }) => {
          const d2 = Math.hypot(dx, dy, dz) < 1e-6 ? [-1, 1, 1] : [dx, dy, dz];
          const dot = Math.abs(1 * d2[0] + 1 * d2[1] + 1 * d2[2]);
          const mag2 = Math.hypot(...d2);
          const cosVal = Math.min(1, dot / (Math.sqrt(3) * mag2));
          const deg = (Math.acos(cosVal) * 180) / Math.PI;
          const isSameLine = Math.abs(cosVal - 1) < 1e-6;
          const magSq = d2.reduce((sum, x) => sum + x * x, 0); // exact integer, avoids √2.9999…

          return {
            // The MCQ asks for the acute angle between two different diagonals
            ...(isSameLine ? { quiz: null } : {}),
            scene: {
              axes: 1.5,
              grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
              cube: { scale: 1.4, offset: [-0.5, -0.5, -0.5], toggleId: 'cube' },
              twoLines: { d1: [1, 1, 1], d2, angleLabel: `${deg.toFixed(1)}°` }
            },
            legend: [
              { color: '#38bdf8', label: 'Diagonal 1: (1, 1, 1)' },
              { color: '#34d399', label: `Diagonal 2: (${d2.join(', ')})` },
              { color: '#fb7185', label: `Angle ≈ ${deg.toFixed(2)}°` }
            ],
            steps: [
              {
                title: 'Step 1: Set up a unit cube',
                body: `Place a cube of side ${tex('1')} with one corner at ${tex('(0, 0, 0)')}.`
              },
              {
                title: 'Step 2: Compare Diagonal 1 & Diagonal 2',
                body: `<ul>
                  <li>Diagonal 1: ${tex('(1, 1, 1)')}</li>
                  <li>Diagonal 2: ${tex(`(${d2.join(', ')})`)}</li>
                </ul>`
              },
              {
                title: 'Step 3: Apply the angle formula',
                body: `${tex(`\\cos\\theta = \\frac{|1(${d2[0]}) + 1(${d2[1]}) + 1(${d2[2]})|}{\\sqrt{3}\\cdot\\sqrt{${magSq}}} = ${cosVal.toFixed(4)}`, true)}
                ${isSameLine ? `These lie along the <strong>same diagonal</strong> (${tex('\\theta = 0^\\circ')}).` : `Acute angle: ${tex(`\\theta \\approx ${deg.toFixed(2)}^\\circ`)}.`}`
              }
            ],
            answer: isSameLine
              ? `Same diagonal selected: ${tex('\\theta = 0^\\circ')}`
              : `Acute angle between diagonals: ${tex(`\\theta = \\cos^{-1}\\left(\\tfrac{1}{3}\\right) \\approx ${deg.toFixed(2)}^\\circ`)}`
          };
        }
      }
    },
    {
      id: 5,
      shortTitle: 'l+m+n=0 & mn−2nl−2lm=0',
      tag: 'Direction Cosines • System',
      question: 'Find the direction cosines of two lines which are connected by the relations l + m + n = 0 and mn − 2nl − 2lm = 0.',
      quiz: { type: 'mcq', prompt: 'Which pair of direction ratios satisfies both relations?', options: ['(1, 1, −2) & (1, −2, 1)', '(1, 1, 1) & (1, −1, 0)', '(1, 2, 3) & (−1, 1, 2)', '(2, 1, 0) & (0, 1, 2)'], correct: 0 },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        plane: { normal: [1, 1, 1], toggleId: 'plane' },
        twoLines: { d1: [1, 1, -2], d2: [1, -2, 1], angleLabel: '60°' }
      },
      legend: [
        { color: '#38bdf8', label: 'Line 1: (1, 1, −2)' },
        { color: '#34d399', label: 'Line 2: (1, −2, 1)' }
      ],
      toggles: [
        { id: 'plane', label: 'Plane (l+m+n=0)', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Substitute l = −(m + n)',
          body: `From ${tex('l + m + n = 0')}, write ${tex('l = -(m + n)')} and plug it into ${tex('mn - 2nl - 2lm = 0')}:
          ${tex('\\begin{aligned} mn - 2n[-(m + n)] - 2[-(m + n)]m &= 0 \\\\ mn + 2mn + 2n^2 + 2m^2 + 2mn &= 0 \\\\ 2m^2 + 5mn + 2n^2 &= 0 \\end{aligned}', true)}`
        },
        {
          title: 'Step 2: Factor the quadratic equation',
          body: `${tex('(2m + n)(m + 2n) = 0', true)}
          So either ${tex('n = -2m')} or ${tex('m = -2n')}.`
        },
        {
          title: 'Step 3: Find direction cosines of Line 1 (n = −2m)',
          body: `${tex('l = -(m - 2m) = m')}. So direction ratios are ${tex('(m, m, -2m) \\propto (1, 1, -2)')}.<br>
          Length = ${tex('\\sqrt{1^2 + 1^2 + (-2)^2} = \\sqrt{6}')}.
          ${tex('(l_1, m_1, n_1) = \\pm\\left(\\frac{1}{\\sqrt{6}}, \\frac{1}{\\sqrt{6}}, \\frac{-2}{\\sqrt{6}}\\right)', true)}`
        },
        {
          title: 'Step 4: Find direction cosines of Line 2 (m = −2n)',
          body: `${tex('l = -(-2n + n) = n')}. So direction ratios are ${tex('(n, -2n, n) \\propto (1, -2, 1)')}.<br>
          Length = ${tex('\\sqrt{1^2 + (-2)^2 + 1^2} = \\sqrt{6}')}.
          ${tex('(l_2, m_2, n_2) = \\pm\\left(\\frac{1}{\\sqrt{6}}, \\frac{-2}{\\sqrt{6}}, \\frac{1}{\\sqrt{6}}\\right)', true)}`
        }
      ],
      answer: `Line 1: ${tex('\\pm\\left(\\tfrac{1}{\\sqrt{6}}, \\tfrac{1}{\\sqrt{6}}, \\tfrac{-2}{\\sqrt{6}}\\right)')} &nbsp;&amp;&nbsp; Line 2: ${tex('\\pm\\left(\\tfrac{1}{\\sqrt{6}}, \\tfrac{-2}{\\sqrt{6}}, \\tfrac{1}{\\sqrt{6}}\\right)')}`,
      intuition: `<strong>Double-check trick:</strong> Plug ${tex('(1, 1, -2)')} back into both equations: ${tex('1 + 1 - 2 = 0')} ✓ and ${tex('(1)(-2) - 2(-2)(1) - 2(1)(1) = -2 + 4 - 2 = 0')} ✓.`
    },
    {
      id: 6,
      shortTitle: 'l−5m+3n=0 & 7l²+5m²−3n²=0',
      tag: 'Direction Cosines • System',
      question: 'Find the direction cosines of two lines which are connected by the relations l − 5m + 3n = 0 and 7l² + 5m² − 3n² = 0.',
      quiz: { type: 'mcq', prompt: 'Which pair of direction ratios satisfies both relations?', options: ['(1, 1, −2) & (1, −2, 1)', '(−1, 1, 2) & (1, 2, 3)', '(3, 1, 5) & (1, 2, −1)', '(1, 0, −1) & (0, 1, −1)'], correct: 1 },
      scene: {
        axes: 1.5,
        grid: { halfSize: 1.5, step: 0.5, toggleId: 'grid' },
        plane: { normal: [1, -5, 3], toggleId: 'plane' },
        twoLines: { d1: [-1, 1, 2], d2: [1, 2, 3], angleLabel: '40.2°' }
      },
      legend: [
        { color: '#38bdf8', label: 'Line 1: (−1, 1, 2)' },
        { color: '#34d399', label: 'Line 2: (1, 2, 3)' }
      ],
      toggles: [
        { id: 'plane', label: 'Plane (l−5m+3n=0)', default: true },
        { id: 'grid', label: 'XY Grid', default: false }
      ],
      steps: [
        {
          title: 'Step 1: Express l in terms of m and n',
          body: `From ${tex('l - 5m + 3n = 0')}:
          ${tex('l = 5m - 3n', true)}`
        },
        {
          title: 'Step 2: Substitute into 7l² + 5m² − 3n² = 0',
          body: `${tex('\\begin{aligned} 7(5m - 3n)^2 + 5m^2 - 3n^2 &= 0 \\\\ 7(25m^2 - 30mn + 9n^2) + 5m^2 - 3n^2 &= 0 \\\\ 180m^2 - 210mn + 60n^2 &= 0 \\end{aligned}', true)}
          Divide by ${tex('30')}:
          ${tex('6m^2 - 7mn + 2n^2 = 0 \\;\\Rightarrow\\; (2m - n)(3m - 2n) = 0', true)}`
        },
        {
          title: 'Step 3: Line 1 (2m = n ⇒ n = 2m)',
          body: `${tex('l = 5m - 3(2m) = -m')}. Direction ratios: ${tex('(-m, m, 2m) \\propto (-1, 1, 2)')}.<br>
          Length = ${tex('\\sqrt{(-1)^2 + 1^2 + 2^2} = \\sqrt{6}')}.
          ${tex('(l_1, m_1, n_1) = \\pm\\left(\\frac{-1}{\\sqrt{6}}, \\frac{1}{\\sqrt{6}}, \\frac{2}{\\sqrt{6}}\\right)', true)}`
        },
        {
          title: 'Step 4: Line 2 (3m = 2n ⇒ m = 2k, n = 3k)',
          body: `${tex('l = 5(2k) - 3(3k) = k')}. Direction ratios: ${tex('(k, 2k, 3k) \\propto (1, 2, 3)')}.<br>
          Length = ${tex('\\sqrt{1^2 + 2^2 + 3^2} = \\sqrt{14}')}.
          ${tex('(l_2, m_2, n_2) = \\pm\\left(\\frac{1}{\\sqrt{14}}, \\frac{2}{\\sqrt{14}}, \\frac{3}{\\sqrt{14}}\\right)', true)}`
        }
      ],
      answer: `Line 1: ${tex('\\pm\\left(\\tfrac{-1}{\\sqrt{6}}, \\tfrac{1}{\\sqrt{6}}, \\tfrac{2}{\\sqrt{6}}\\right)')} &nbsp;&amp;&nbsp; Line 2: ${tex('\\pm\\left(\\tfrac{1}{\\sqrt{14}}, \\tfrac{2}{\\sqrt{14}}, \\tfrac{3}{\\sqrt{14}}\\right)')}`,
      intuition: `<strong>Why the ± sign?</strong> A line extends infinitely in both opposite directions, so both ${tex('(l, m, n)')} and ${tex('(-l, -m, -n)')} represent the exact same line!`
    },
    {
      id: 7,
      shortTitle: 'Angles of Triangle A, B, C',
      tag: '3D Triangle • Right-Angled',
      question: 'The vertices of a triangle are A(1, 4, 2), B(−2, 1, 2), C(2, 3, −4). Find ∠A, ∠B, ∠C.',
      quiz: { type: 'numeric', prompt: 'Enter ∠A in degrees:', correct: 90, tolerance: 0.5 },
      scene: {
        triangle: {
          vertices: [[1, 4, 2], [-2, 1, 2], [2, 3, -4]],
          rightIdx: 0,
          labels: ['A(90°)', 'B', 'C', '3√2', '2√14', '√38'],
          lengthsToggleId: 'lengths'
        }
      },
      legend: [
        { color: '#fb7185', label: 'Right angle at A (∠A = 90°)' },
        { color: '#38bdf8', label: 'AB = 3√2' },
        { color: '#34d399', label: 'BC = 2√14' },
        { color: '#fbbf24', label: 'CA = √38' }
      ],
      toggles: [
        { id: 'lengths', label: 'Show Side Lengths', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Find direction ratios & lengths of the sides',
          body: `<ul>
            <li>${tex('AB = (-2-1, 1-4, 2-2) = (-3, -3, 0)')}, length ${tex('AB = \\sqrt{9 + 9 + 0} = \\sqrt{18} = 3\\sqrt{2}')}</li>
            <li>${tex('AC = (2-1, 3-4, -4-2) = (1, -1, -6)')}, length ${tex('AC = \\sqrt{1 + 1 + 36} = \\sqrt{38}')}</li>
            <li>${tex('BC = (2-(-2), 3-1, -4-2) = (4, 2, -6)')}, length ${tex('BC = \\sqrt{16 + 4 + 36} = \\sqrt{56} = 2\\sqrt{14}')}</li>
          </ul>`
        },
        {
          title: 'Step 2: Find ∠A (between AB and AC)',
          body: `${tex('AB \\cdot AC = (-3)(1) + (-3)(-1) + (0)(-6) = -3 + 3 + 0 = 0', true)}
          Since the dot product is ${tex('0')}, ${tex('\\cos A = 0 \\Rightarrow \\angle A = 90^\\circ')}!`
        },
        {
          title: 'Step 3: Find ∠B (between BA and BC)',
          body: `Using ${tex('BA = (3, 3, 0)')} and ${tex('BC = (4, 2, -6)')}:
          ${tex('\\cos B = \\frac{3(4) + 3(2) + 0(-6)}{\\sqrt{18}\\cdot\\sqrt{56}} = \\frac{18}{\\sqrt{18}\\cdot\\sqrt{56}} = \\sqrt{\\frac{9}{28}} = \\frac{3}{2\\sqrt{7}}', true)}
          So ${tex('\\angle B = \\cos^{-1}\\left(\\tfrac{3}{2\\sqrt{7}}\\right) \\approx 55.46^\\circ')}.`
        },
        {
          title: 'Step 4: Find ∠C (between CA and CB)',
          body: `Using ${tex('CA = (-1, 1, 6)')} and ${tex('CB = (-4, -2, 6)')}:
          ${tex('\\cos C = \\frac{(-1)(-4) + (1)(-2) + (6)(6)}{\\sqrt{38}\\cdot\\sqrt{56}} = \\frac{38}{\\sqrt{38}\\cdot\\sqrt{56}} = \\sqrt{\\frac{19}{28}}', true)}
          So ${tex('\\angle C = \\cos^{-1}\\left(\\sqrt{\\tfrac{19}{28}}\\right) \\approx 34.54^\\circ')}.`
        }
      ],
      answer: `${tex('\\angle A = 90^\\circ')}, &nbsp; ${tex('\\angle B = \\cos^{-1}\\left(\\tfrac{3}{2\\sqrt{7}}\\right) \\approx 55.46^\\circ')}, &nbsp; ${tex('\\angle C = \\cos^{-1}\\left(\\sqrt{\\tfrac{19}{28}}\\right) \\approx 34.54^\\circ')}`,
      intuition: `<strong>Quick Check:</strong> ${tex('90^\\circ + 55.46^\\circ + 34.54^\\circ = 180^\\circ')} ✓! Also ${tex('AB^2 + AC^2 = 18 + 38 = 56 = BC^2')}, confirming it's a right triangle at ${tex('A')}.`,
      sandbox: {
        params: [
          { id: 'bx', label: 'Vertex B x', min: -5, max: 3, step: 1, default: -2 },
          { id: 'cz', label: 'Vertex C z', min: -6, max: 4, step: 1, default: -4 }
        ],
        compute: ({ bx, cz }) => {
          const A = [1, 4, 2];
          const B = [bx, 1, 2];
          const C = [2, 3, cz];
          const vec = (p, q) => [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
          const AB = vec(A, B), AC = vec(A, C), BC = vec(B, C);
          const lenAB = Math.hypot(...AB) || 1;
          const lenAC = Math.hypot(...AC) || 1;
          const lenBC = Math.hypot(...BC) || 1;
          const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
          const angleDeg = (u, v) => {
            const lu = Math.hypot(...u), lv = Math.hypot(...v);
            if (lu < 1e-6 || lv < 1e-6) return 0;
            const c = Math.max(-1, Math.min(1, dot(u, v) / (lu * lv)));
            return (Math.acos(c) * 180) / Math.PI;
          };
          const degA = angleDeg(AB, AC);
          const degB = angleDeg(vec(B, A), BC);
          const degC = angleDeg(vec(C, A), vec(C, B));
          const isRight = (d) => d > 89.5 && d < 90.5;
          // null = no right angle, so no right-angle marker is drawn
          const rightIdx = isRight(degA) ? 0 : isRight(degB) ? 1 : isRight(degC) ? 2 : null;
          const rightName = rightIdx === null ? null : ['A', 'B', 'C'][rightIdx];

          return {
            question: `The vertices of a triangle are A(1, 4, 2), B(${bx}, 1, 2), C(2, 3, ${cz}). Find ∠A, ∠B, ∠C.`,
            quiz: { correct: degA },
            scene: {
              triangle: {
                vertices: [A, B, C],
                rightIdx,
                labels: [
                  `A(${degA.toFixed(1)}°)`,
                  `B(${degB.toFixed(1)}°)`,
                  `C(${degC.toFixed(1)}°)`,
                  lenAB.toFixed(2),
                  lenBC.toFixed(2),
                  lenAC.toFixed(2)
                ],
                lengthsToggleId: 'lengths'
              }
            },
            legend: [
              ...(rightName ? [{ color: '#fb7185', label: `Right angle at ${rightName}` }] : []),
              { color: '#38bdf8', label: `AB ≈ ${lenAB.toFixed(2)}` },
              { color: '#34d399', label: `BC ≈ ${lenBC.toFixed(2)}` },
              { color: '#fbbf24', label: `CA ≈ ${lenAC.toFixed(2)}` }
            ],
            steps: [
              {
                title: 'Step 1: Side vectors & lengths',
                body: `<ul>
                  <li>${tex(`AB = (${AB.join(', ')})`)}, length ${tex(lenAB.toFixed(2))}</li>
                  <li>${tex(`AC = (${AC.join(', ')})`)}, length ${tex(lenAC.toFixed(2))}</li>
                  <li>${tex(`BC = (${BC.join(', ')})`)}, length ${tex(lenBC.toFixed(2))}</li>
                </ul>`
              },
              {
                title: 'Step 2: Compute ∠A',
                body: `${tex(`AB \\cdot AC = ${dot(AB, AC)} \\;\\Rightarrow\\; \\angle A \\approx ${degA.toFixed(2)}^\\circ`, true)}`
              },
              {
                title: 'Step 3: Compute ∠B & ∠C',
                body: `${tex(`\\angle B \\approx ${degB.toFixed(2)}^\\circ, \\quad \\angle C \\approx ${degC.toFixed(2)}^\\circ`, true)}`
              }
            ],
            answer: `${tex(`\\angle A \\approx ${degA.toFixed(2)}^\\circ`)}, &nbsp; ${tex(`\\angle B \\approx ${degB.toFixed(2)}^\\circ`)}, &nbsp; ${tex(`\\angle C \\approx ${degC.toFixed(2)}^\\circ`)}`
          };
        }
      }
    },
    {
      id: 8,
      shortTitle: 'Classify Triangle by Sides',
      tag: '3D Triangle • Classification',
      question: 'If (6, 10, 10), (1, 0, −5), (6, −10, 0) are the vertices of a triangle, find the direction ratios of sides. Determine whether it is a right-angled triangle or isosceles.',
      quiz: { type: 'mcq', prompt: 'How is triangle ABC classified?', options: ['Equilateral', 'Isosceles (not right-angled)', 'Right-angled and NOT isosceles', 'Right-angled and isosceles'], correct: 2 },
      scene: {
        triangle: {
          vertices: [[6, 10, 10], [1, 0, -5], [6, -10, 0]],
          rightIdx: 1,
          labels: ['A', 'B(90°)', 'C', '5√14', '5√6', '10√5'],
          lengthsToggleId: 'lengths'
        }
      },
      legend: [
        { color: '#fb7185', label: '∠B = 90° (Right Angle)' },
        { color: '#38bdf8', label: 'AB = 5√14' },
        { color: '#34d399', label: 'BC = 5√6' },
        { color: '#fbbf24', label: 'CA = 10√5' }
      ],
      toggles: [
        { id: 'lengths', label: 'Show Side Lengths', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Label vertices & find direction ratios of sides',
          body: `Let ${tex('A(6, 10, 10)')}, ${tex('B(1, 0, -5)')}, ${tex('C(6, -10, 0)')}:
          <ul>
            <li><strong>Side AB:</strong> ${tex('(1-6, 0-10, -5-10) = (-5, -10, -15)')} &nbsp;(simplified: ${tex('(1, 2, 3)')})</li>
            <li><strong>Side BC:</strong> ${tex('(6-1, -10-0, 0-(-5)) = (5, -10, 5)')} &nbsp;(simplified: ${tex('(1, -2, 1)')})</li>
            <li><strong>Side CA:</strong> ${tex('(6-6, 10-(-10), 10-0) = (0, 20, 10)')} &nbsp;(simplified: ${tex('(0, 2, 1)')})</li>
          </ul>`
        },
        {
          title: 'Step 2: Check if it is right-angled',
          body: `Take the dot product of the direction ratios of ${tex('AB')} and ${tex('BC')}:
          ${tex('(-5)(5) + (-10)(-10) + (-15)(5) = -25 + 100 - 75 = 0', true)}
          Since the dot product is ${tex('0')}, ${tex('AB \\perp BC')} (i.e., ${tex('\\angle B = 90^\\circ')}). So it <strong>IS a right-angled triangle</strong>.`
        },
        {
          title: 'Step 3: Check if it is isosceles (compare side lengths)',
          body: `<ul>
            <li>${tex('AB = \\sqrt{(-5)^2 + (-10)^2 + (-15)^2} = \\sqrt{25 + 100 + 225} = \\sqrt{350} = 5\\sqrt{14}')}</li>
            <li>${tex('BC = \\sqrt{5^2 + (-10)^2 + 5^2} = \\sqrt{25 + 100 + 25} = \\sqrt{150} = 5\\sqrt{6}')}</li>
            <li>${tex('CA = \\sqrt{0^2 + 20^2 + 10^2} = \\sqrt{0 + 400 + 100} = \\sqrt{500} = 10\\sqrt{5}')}</li>
          </ul>
          Since all three side lengths are different (${tex('AB \\neq BC \\neq CA')}), it is <strong>NOT isosceles</strong>.`
        }
      ],
      answer: `DRs: ${tex('(-5, -10, -15)')}, ${tex('(5, -10, 5)')}, ${tex('(0, 20, 10)')}. It is a RIGHT-ANGLED triangle (at B), and NOT isosceles.`,
      intuition: `<strong>Pythagoras Check:</strong> ${tex('AB^2 + BC^2 = 350 + 150 = 500 = CA^2')}. Both the dot product and Pythagoras agree 100%!`
    }
  ]
};
