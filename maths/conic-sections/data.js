import { tex } from '../../core/math.js';
import { classifyConic, conicEccentricity } from '../../core/scene3d.js';

export const MODULE_DATA = {
  id: 'conic-sections',
  title: 'Conic Sections Lab',
  subtitle: 'Slicing a 3D Double Cone',
  questions: [
    {
      id: 1,
      shortTitle: 'Interactive Conic Slicer',
      tag: 'Explorer • All Conics',
      question: 'Tilt the cutting plane from 0° to 80° to watch a 3D double cone produce a Circle, Ellipse, Parabola, and Hyperbola.',
      concept: {
        title: 'Why Tilt Angle vs. Cone Angle Determines Every Conic',
        why: `Instead of memorizing four separate equations, see all four conics as one battle between two angles: the <strong>cutting plane tilt</strong> ${tex('\\theta')} and the <strong>cone wall angle</strong> ${tex('90^\\circ - \\alpha')} (here ${tex('\\alpha = 45^\\circ')}).`,
        formulaWhy: `Why is eccentricity ${tex('e = \\frac{\\sin\\theta}{\\cos\\alpha}')}? From Dandelin's sphere geometry, the ratio of distance-to-focus over distance-to-directrix equals the ratio of the plane's tilt (${tex('\\sin\\theta')}) to the cone's steepness (${tex('\\cos\\alpha')}):`,
        derivationSteps: [
          `Flat plane (${tex('\\theta = 0^\\circ')}): ${tex('e = 0')} → symmetric <strong>Circle</strong>.`,
          `Gentler than cone wall (${tex('\\theta < 45^\\circ')}): ${tex('e < 1')} → closed <strong>Ellipse</strong>.`,
          `Parallel to cone wall (${tex('\\theta = 45^\\circ')}): ${tex('e = 1')} → never closes, <strong>Parabola</strong>.`,
          `Steeper than cone wall (${tex('\\theta > 45^\\circ')}): ${tex('e > 1')} → hits both cones, <strong>Hyperbola</strong>.`
        ]
      },
      conceptVisual: {
        type: 'split',
        title: 'Closed vs. Open Slices (Cone Half-Angle α = 45°)',
        left: {
          badge: 'e < 1 (θ < 45°)',
          tone: 'blue',
          title: 'Circle & Ellipse',
          body: `Plane is flatter than the cone's side, so it cuts completely across one cone in a closed loop.`
        },
        right: {
          badge: 'e ≥ 1 (θ ≥ 45°)',
          tone: 'amber',
          title: 'Parabola & Hyperbola',
          body: `At θ = 45° the plane runs parallel to the cone edge (1 open branch); past 45° it slices both cones (2 branches).`
        }
      },
      quiz: {
        type: 'mcq',
        prompt: 'When the plane tilt angle equals the cone half-angle (45°), which conic is formed?',
        options: ['Circle (e = 0)', 'Ellipse (0 < e < 1)', 'Parabola (e = 1)', 'Hyperbola (e > 1)'],
        correct: 2
      },
      scene: {
        axes: 1.45,
        cone: { radius: 1.15, steps: 28, toggleId: 'cone' },
        plane: { normal: [-Math.sin((20 * Math.PI) / 180), 0, Math.cos((20 * Math.PI) / 180)], origin: [0, 0, 0.55], size: 1.25, toggleId: 'plane' },
        conicSlice: { tiltDeg: 20, offsetZ: 0.55, maxR: 1.15, toggleId: 'slice' }
      },
      legend: [
        { color: '#fbbf24', label: 'Double Cone (α = 45°)' },
        { color: '#a78bfa', label: 'Cutting Plane' },
        { color: '#fb7185', label: 'Intersection Curve' }
      ],
      toggles: [
        { id: 'cone', label: 'Show Cone', default: true },
        { id: 'plane', label: 'Show Plane', default: true },
        { id: 'slice', label: 'Show Conic Curve', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Compare plane tilt θ with cone half-angle α = 45°',
          body: `Use the <strong>Plane Tilt</strong> slider below the 3D view to sweep ${tex('\\theta')} from ${tex('0^\\circ')} to ${tex('80^\\circ')}.`
        },
        {
          title: 'Step 2: Eccentricity formula',
          body: `${tex('e = \\frac{\\sin\\theta}{\\cos\\alpha} = \\frac{\\sin\\theta}{\\cos 45^\\circ}', true)}`
        }
      ],
      answer: `Ellipse (${tex('e \\approx 0.48')}) at ${tex('\\theta = 20^\\circ')}`,
      intuition: `<strong>One Cone, Four Curves:</strong> As the plane tilts steeper than the cone's side (${tex('45^\\circ')}), it slices <em>both</em> nappes of the double cone, creating the two branches of a <strong>Hyperbola</strong>!`,
      sandbox: {
        params: [
          { id: 'tilt', label: 'Plane Tilt (°)', min: 0, max: 80, step: 5, default: 20 },
          { id: 'offset', label: 'Plane Height', min: 0.2, max: 0.9, step: 0.1, default: 0.5 }
        ],
        compute: ({ tilt, offset }) => {
          const kind = classifyConic(tilt, 45);
          const e = conicEccentricity(tilt, 45);
          const tiltRad = (tilt * Math.PI) / 180;
          const labelMap = {
            circle: 'Circle',
            ellipse: 'Ellipse',
            parabola: 'Parabola',
            hyperbola: 'Hyperbola'
          };
          const name = labelMap[kind];

          return {
            scene: {
              axes: 1.45,
              cone: { radius: 1.15, steps: 28, toggleId: 'cone' },
              plane: {
                normal: [-Math.sin(tiltRad), 0, Math.cos(tiltRad)],
                origin: [0, 0, offset],
                size: 1.25,
                toggleId: 'plane'
              },
              conicSlice: { tiltDeg: tilt, offsetZ: offset, maxR: 1.15, toggleId: 'slice' }
            },
            legend: [
              { color: '#fbbf24', label: 'Double Cone (α = 45°)' },
              { color: '#a78bfa', label: `Plane (${tilt}°)` },
              { color: '#fb7185', label: `${name} (e = ${e.toFixed(2)})` }
            ],
            steps: [
              {
                title: 'Step 1: Compare tilt angle θ to cone angle 45°',
                body: `At ${tex(`\\theta = ${tilt}^\\circ`)}, the plane is ${tilt === 0 ? 'horizontal' : tilt < 45 ? 'shallower than 45°' : tilt === 45 ? 'parallel to the cone slant (45°)' : 'steeper than 45°'}.`
              },
              {
                title: 'Step 2: Compute eccentricity e',
                body: `${tex(`e = \\frac{\\sin ${tilt}^\\circ}{\\cos 45^\\circ} \\approx ${e.toFixed(3)}`, true)}`
              }
            ],
            answer: `${name} (${tex(`e \\approx ${e.toFixed(3)}`)})`
          };
        }
      }
    },
    {
      id: 2,
      shortTitle: 'Circle (θ = 0°, e = 0)',
      tag: 'Conics • Circle',
      question: 'What conic section is formed when a horizontal plane (θ = 0°) slices a right circular cone at z = 0.6?',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the eccentricity e of a circle:',
        correct: 0,
        tolerance: 0.01
      },
      scene: {
        axes: 1.45,
        cone: { radius: 1.15, steps: 28, toggleId: 'cone' },
        plane: { normal: [0, 0, 1], origin: [0, 0, 0.6], size: 1.25, toggleId: 'plane' },
        conicSlice: { tiltDeg: 0, offsetZ: 0.6, maxR: 1.15, toggleId: 'slice' }
      },
      legend: [
        { color: '#fbbf24', label: 'Double Cone' },
        { color: '#a78bfa', label: 'Horizontal Plane (θ = 0°)' },
        { color: '#fb7185', label: 'Circle (e = 0)' }
      ],
      toggles: [
        { id: 'cone', label: 'Show Cone', default: true },
        { id: 'plane', label: 'Show Plane', default: true },
        { id: 'slice', label: 'Show Circle', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Intersect cone z² = x² + y² with z = 0.6',
          body: `${tex('x^2 + y^2 = (0.6)^2 = 0.36', true)}`
        },
        {
          title: 'Step 2: Eccentricity',
          body: `${tex('e = \\frac{\\sin 0^\\circ}{\\cos 45^\\circ} = 0', true)}`
        }
      ],
      answer: `Circle of radius ${tex('0.6')}, eccentricity ${tex('e = 0')}`,
      intuition: `<strong>Zero Tilt:</strong> Cutting straight across a cone gives a cross-section with perfect rotational symmetry—a circle.`
    },
    {
      id: 3,
      shortTitle: 'Ellipse (0 < e < 1)',
      tag: 'Conics • Ellipse',
      question: 'A plane tilted at θ = 25° slices a 45° cone. Classify the conic and find its eccentricity.',
      quiz: {
        type: 'mcq',
        prompt: 'Which eccentricity range describes an ellipse?',
        options: ['e = 0', '0 < e < 1', 'e = 1', 'e > 1'],
        correct: 1
      },
      scene: {
        axes: 1.45,
        cone: { radius: 1.15, steps: 28, toggleId: 'cone' },
        plane: { normal: [-Math.sin((25 * Math.PI) / 180), 0, Math.cos((25 * Math.PI) / 180)], origin: [0, 0, 0.55], size: 1.25, toggleId: 'plane' },
        conicSlice: { tiltDeg: 25, offsetZ: 0.55, maxR: 1.15, toggleId: 'slice' }
      },
      legend: [
        { color: '#a78bfa', label: 'Plane (θ = 25°)' },
        { color: '#fb7185', label: 'Ellipse (0 < e < 1)' }
      ],
      toggles: [
        { id: 'cone', label: 'Show Cone', default: true },
        { id: 'plane', label: 'Show Plane', default: true },
        { id: 'slice', label: 'Show Ellipse', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Check tilt angle',
          body: `Since ${tex('0^\\circ < 25^\\circ < 45^\\circ')}, the plane cuts completely across a single nappe, forming a closed <strong>Ellipse</strong>.`
        },
        {
          title: 'Step 2: Compute eccentricity',
          body: `${tex('e = \\frac{\\sin 25^\\circ}{\\cos 45^\\circ} \\approx \\frac{0.4226}{0.7071} \\approx 0.598 < 1', true)}`
        }
      ],
      answer: `Ellipse with ${tex('e \\approx 0.598')}`,
      intuition: `<strong>Stretched Circle:</strong> Tilting the plane slightly stretches the circle along one axis without breaking the closed loop.`
    },
    {
      id: 4,
      shortTitle: 'Parabola (θ = 45°, e = 1)',
      tag: 'Conics • Parabola',
      question: 'A plane tilted at θ = 45° is parallel to a slant generator of a 45° cone. What conic is formed?',
      quiz: {
        type: 'numeric',
        prompt: 'Enter the eccentricity e of a parabola:',
        correct: 1,
        tolerance: 0.01
      },
      scene: {
        axes: 1.45,
        cone: { radius: 1.15, steps: 28, toggleId: 'cone' },
        plane: { normal: [-Math.sin(Math.PI / 4), 0, Math.cos(Math.PI / 4)], origin: [0, 0, 0.45], size: 1.25, toggleId: 'plane' },
        conicSlice: { tiltDeg: 45, offsetZ: 0.45, maxR: 1.15, toggleId: 'slice' }
      },
      legend: [
        { color: '#a78bfa', label: 'Plane (θ = 45°)' },
        { color: '#fb7185', label: 'Parabola (e = 1)' }
      ],
      toggles: [
        { id: 'cone', label: 'Show Cone', default: true },
        { id: 'plane', label: 'Show Plane', default: true },
        { id: 'slice', label: 'Show Parabola', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Parallel to slant edge',
          body: `Because the plane matches the cone's slant angle (${tex('\\theta = \\alpha = 45^\\circ')}), it never closes on the far side—producing an open <strong>Parabola</strong>.`
        },
        {
          title: 'Step 2: Eccentricity',
          body: `${tex('e = \\frac{\\sin 45^\\circ}{\\cos 45^\\circ} = 1', true)}`
        }
      ],
      answer: `Parabola with eccentricity ${tex('e = 1')}`,
      intuition: `<strong>Critical Angle:</strong> ${tex('45^\\circ')} is the exact tipping point between a closed Ellipse and a two-branched Hyperbola.`
    },
    {
      id: 5,
      shortTitle: 'Hyperbola (θ = 70°, e > 1)',
      tag: 'Conics • Hyperbola',
      question: 'A plane tilted at θ = 70° intersects both nappes of a 45° double cone. Find its eccentricity.',
      quiz: {
        type: 'mcq',
        prompt: 'How many branches does a hyperbola have?',
        options: ['1 closed loop', '1 open branch', '2 open branches (both nappes)', '2 parallel lines'],
        correct: 2
      },
      scene: {
        axes: 1.45,
        cone: { radius: 1.15, steps: 28, toggleId: 'cone' },
        plane: { normal: [-Math.sin((70 * Math.PI) / 180), 0, Math.cos((70 * Math.PI) / 180)], origin: [0, 0, 0.35], size: 1.25, toggleId: 'plane' },
        conicSlice: { tiltDeg: 70, offsetZ: 0.35, maxR: 1.15, toggleId: 'slice' }
      },
      legend: [
        { color: '#a78bfa', label: 'Plane (θ = 70°)' },
        { color: '#fb7185', label: 'Hyperbola (2 branches)' }
      ],
      toggles: [
        { id: 'cone', label: 'Show Cone', default: true },
        { id: 'plane', label: 'Show Plane', default: true },
        { id: 'slice', label: 'Show Hyperbola', default: true }
      ],
      steps: [
        {
          title: 'Step 1: Plane cuts both upper & lower cones',
          body: `Since ${tex('70^\\circ > 45^\\circ')}, the plane slices both nappes, forming a <strong>Hyperbola</strong>.`
        },
        {
          title: 'Step 2: Compute eccentricity',
          body: `${tex('e = \\frac{\\sin 70^\\circ}{\\cos 45^\\circ} \\approx \\frac{0.9397}{0.7071} \\approx 1.329 > 1', true)}`
        }
      ],
      answer: `Hyperbola with ${tex('e \\approx 1.329 > 1')}`,
      intuition: `<strong>Two Nappes, Two Branches:</strong> Rotate the 3D view to see the red curve appear on both the top and bottom cones simultaneously!`
    }
  ]
};

// Step 1 shows cone + plane; Step 2 reveals the intersection curve
MODULE_DATA.questions.forEach((q) => {
  if (q.steps.length >= 2) {
    q.steps[0] = { ...q.steps[0], layers: { cone: true, plane: true, slice: false } };
    q.steps[1] = { ...q.steps[1], layers: { slice: true } };
  }
});
