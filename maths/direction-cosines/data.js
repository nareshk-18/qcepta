import { frac, sq } from '../../core/math.js';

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
          body: `Imagine a unit cube with one corner at the origin <span class="math-inline">O(0, 0, 0)</span> and edges of length <span class="math-inline">1</span> along the x, y, and z axes.<br>
          Its 4 space diagonals connect opposite corners, so their direction ratios are:
          <div class="math-block">
            d₁ = (1, 1, 1), &nbsp; d₂ = (−1, 1, 1), &nbsp; d₃ = (1, −1, 1), &nbsp; d₄ = (1, 1, −1)
          </div>`
        },
        {
          title: 'Step 2: Find direction cosines of the 4 diagonals',
          body: `Each diagonal has length <span class="math-inline">${sq('1² + 1² + 1²')} = ${sq(3)}</span>. Dividing by <span class="math-inline">${sq(3)}</span> gives their direction cosines:
          <div class="math-block">
            (${frac(1, sq(3))}, ${frac(1, sq(3))}, ${frac(1, sq(3))}), &nbsp;
            (${frac('−1', sq(3))}, ${frac(1, sq(3))}, ${frac(1, sq(3))}), &nbsp;
            (${frac(1, sq(3))}, ${frac('−1', sq(3))}, ${frac(1, sq(3))}), &nbsp;
            (${frac(1, sq(3))}, ${frac(1, sq(3))}, ${frac('−1', sq(3))})
          </div>`
        },
        {
          title: 'Step 3: Write cos α, cos β, cos γ, cos δ for the ray',
          body: `Let the ray have direction cosines <span class="math-inline">(l, m, n)</span>, where <span class="math-inline">l² + m² + n² = 1</span>. Using the dot product:
          <div class="math-block">
            cos α = ${frac('l + m + n', sq(3))}, &nbsp;
            cos β = ${frac('−l + m + n', sq(3))}, &nbsp;
            cos γ = ${frac('l − m + n', sq(3))}, &nbsp;
            cos δ = ${frac('l + m − n', sq(3))}
          </div>`
        },
        {
          title: 'Step 4: Square and add all four terms',
          body: `Expand each square and add them together:
          <div class="math-block">
            (l + m + n)² = l² + m² + n² + 2lm + 2mn + 2nl<br>
            (−l + m + n)² = l² + m² + n² − 2lm + 2mn − 2nl<br>
            (l − m + n)² = l² + m² + n² − 2lm − 2mn + 2nl<br>
            (l + m − n)² = l² + m² + n² + 2lm − 2mn − 2nl
          </div>
          Notice every cross term (<span class="math-inline">2lm, 2mn, 2nl</span>) has two <span class="math-inline">+</span> signs and two <span class="math-inline">−</span> signs, so they all cancel out!
          <div class="math-block">
            cos²α + cos²β + cos²γ + cos²δ = ${frac('4(l² + m² + n²)', '3')} = ${frac('4(1)', '3')} = ${frac('4', '3')}
          </div>`
        }
      ],
      answer: `cos²α + cos²β + cos²γ + cos²δ = ${frac('4', '3')}`,
      intuition: `<strong>15-Year-Old Intuition:</strong> Because the 4 diagonals of a cube are completely symmetric in 3D space, no matter which way you point a flashlight (ray) from the center of the cube, the sum of the squared cosines of the angles to all 4 corners is always locked at <strong>4/3 ≈ 1.333</strong>! Rotate the 3D cube on the left to see all 4 diagonals.`,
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
                body: `Imagine a unit cube with one corner at <span class="math-inline">O(0, 0, 0)</span>. Its 4 space diagonals have direction ratios:
                <div class="math-block">d₁ = (1, 1, 1), &nbsp; d₂ = (−1, 1, 1), &nbsp; d₃ = (1, −1, 1), &nbsp; d₄ = (1, 1, −1)</div>`
              },
              {
                title: 'Step 2: Normalize your chosen ray',
                body: `For ray <span class="math-inline">(${rx}, ${ry}, ${rz})</span>${note}, the unit direction cosines are:
                <div class="math-block">(l, m, n) = (${l.toFixed(3)}, ${m.toFixed(3)}, ${n.toFixed(3)})</div>`
              },
              {
                title: 'Step 3: Compute cos²α, cos²β, cos²γ, cos²δ',
                body: `<div class="math-block">
                  cos²α = ${(ca * ca).toFixed(4)}, &nbsp;
                  cos²β = ${(cb * cb).toFixed(4)}, &nbsp;
                  cos²γ = ${(cg * cg).toFixed(4)}, &nbsp;
                  cos²δ = ${(cd * cd).toFixed(4)}
                </div>`
              },
              {
                title: 'Step 4: Sum all four squared cosines',
                body: `<div class="math-block">
                  cos²α + cos²β + cos²γ + cos²δ = ${sum.toFixed(4)} = ${frac('4', '3')}
                </div>
                Even as you move the ray, the total stays locked at <strong>4/3</strong>!`
              }
            ],
            answer: `cos²α + cos²β + cos²γ + cos²δ = ${frac('4', '3')} (live sum: ${sum.toFixed(4)})`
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
          body: `From <span class="math-inline">l + m + n = 0</span>, we get:
          <div class="math-block">n = −(l + m)</div>`
        },
        {
          title: 'Step 2: Substitute into the second equation',
          body: `Plug <span class="math-inline">n = −(l + m)</span> into <span class="math-inline">l² + m² − n² = 0</span>:
          <div class="math-block">
            l² + m² − (l + m)² = 0<br>
            l² + m² − (l² + 2lm + m²) = 0<br>
            −2lm = 0 &nbsp;⇒&nbsp; lm = 0
          </div>
          So either <span class="math-inline">l = 0</span> or <span class="math-inline">m = 0</span>.`
        },
        {
          title: 'Step 3: Find direction cosines of both lines',
          body: `<strong>Case 1 (l = 0):</strong> <span class="math-inline">0 + m + n = 0 ⇒ n = −m</span>. Direction ratios: <span class="math-inline">(0, 1, −1)</span>.<br>
          Direction cosines: <span class="math-inline">(0, ${frac(1, sq(2))}, ${frac('−1', sq(2))})</span>.<br><br>
          <strong>Case 2 (m = 0):</strong> <span class="math-inline">l + 0 + n = 0 ⇒ n = −l</span>. Direction ratios: <span class="math-inline">(1, 0, −1)</span>.<br>
          Direction cosines: <span class="math-inline">(${frac(1, sq(2))}, 0, ${frac('−1', sq(2))})</span>.`
        },
        {
          title: 'Step 4: Calculate the angle θ',
          body: `Using <span class="math-inline">cos θ = |l₁l₂ + m₁m₂ + n₁n₂|</span>:
          <div class="math-block">
            cos θ = |0·${frac(1, sq(2))} + ${frac(1, sq(2))}·0 + (${frac('−1', sq(2))})(${frac('−1', sq(2))})| = ${frac('1', '2')}
          </div>
          Therefore, <span class="math-inline">θ = cos⁻¹(${frac(1, 2)}) = 60°</span> (or <span class="math-inline">${frac('π', '3')}</span> radians).`
        }
      ],
      answer: `Angle between the lines: θ = 60° (${frac('π', '3')} radians)`,
      intuition: `<strong>Cube Corner Trick:</strong> The points <span class="math-inline">O(0,0,0)</span>, <span class="math-inline">A(0,1,−1)</span>, and <span class="math-inline">B(1,0,−1)</span> form a triangle where all three sides are <span class="math-inline">${sq(2)}</span>! An equilateral triangle always has <strong>60°</strong> angles.`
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
          body: `From <span class="math-inline">3l + m + 5n = 0</span>:
          <div class="math-block">m = −(3l + 5n)</div>`
        },
        {
          title: 'Step 2: Substitute into 6mn − 2nl + 5lm = 0',
          body: `<div class="math-block">
            6[−(3l + 5n)]n − 2nl + 5l[−(3l + 5n)] = 0<br>
            −18ln − 30n² − 2nl − 15l² − 25ln = 0<br>
            −15l² − 45ln − 30n² = 0
          </div>
          Divide both sides by <span class="math-inline">−15</span>:
          <div class="math-block">
            l² + 3ln + 2n² = 0 &nbsp;⇒&nbsp; (l + n)(l + 2n) = 0
          </div>
          So either <span class="math-inline">l = −n</span> or <span class="math-inline">l = −2n</span>.`
        },
        {
          title: 'Step 3: Find direction ratios of both lines',
          body: `<strong>Case 1 (l = −n):</strong> <span class="math-inline">m = −(3(−n) + 5n) = −2n</span>.<br>
          Direction ratios: <span class="math-inline">(−n, −2n, n) ∝ (1, 2, −1)</span>.<br><br>
          <strong>Case 2 (l = −2n):</strong> <span class="math-inline">m = −(3(−2n) + 5n) = n</span>.<br>
          Direction ratios: <span class="math-inline">(−2n, n, n) ∝ (−2, 1, 1)</span>.`
        },
        {
          title: 'Step 4: Find the angle θ',
          body: `Using the dot product formula for direction ratios <span class="math-inline">(1, 2, −1)</span> and <span class="math-inline">(−2, 1, 1)</span>:
          <div class="math-block">
            cos θ = ${frac('|(1)(−2) + (2)(1) + (−1)(1)|', `${sq('1² + 2² + (−1)²')} · ${sq('(−2)² + 1² + 1²')}`)}
            = ${frac('|−2 + 2 − 1|', `${sq(6)} · ${sq(6)}`)}
            = ${frac('1', '6')}
          </div>
          Therefore, <span class="math-inline">θ = cos⁻¹(${frac(1, 6)}) ≈ 80.41°</span>.`
        }
      ],
      answer: `Angle between the lines: θ = cos⁻¹(${frac('1', '6')}) ≈ 80.41°`,
      intuition: `<strong>Tip for Exams:</strong> Always pick the variable with coefficient <span class="math-inline">1</span> (here <span class="math-inline">m</span> in <span class="math-inline">3l + m + 5n = 0</span>) to eliminate first—it avoids fractions during substitution!`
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
          body: `Place a cube of side <span class="math-inline">1</span> with one corner at the origin <span class="math-inline">(0, 0, 0)</span> and edges along the axes.`
        },
        {
          title: 'Step 2: Pick any two space diagonals',
          body: `<ul>
            <li>Diagonal 1 joins <span class="math-inline">(0, 0, 0)</span> to <span class="math-inline">(1, 1, 1)</span> → Direction ratios: <span class="math-inline">(1, 1, 1)</span></li>
            <li>Diagonal 2 joins <span class="math-inline">(1, 0, 0)</span> to <span class="math-inline">(0, 1, 1)</span> → Direction ratios: <span class="math-inline">(−1, 1, 1)</span></li>
          </ul>`
        },
        {
          title: 'Step 3: Apply the angle formula',
          body: `<div class="math-block">
            cos θ = ${frac('|(1)(−1) + (1)(1) + (1)(1)|', `${sq('1² + 1² + 1²')} · ${sq('(−1)² + 1² + 1²')}`)}
            = ${frac('|−1 + 1 + 1|', `${sq(3)} · ${sq(3)}`)}
            = ${frac('1', '3')}
          </div>
          Therefore, the acute angle is <span class="math-inline">θ = cos⁻¹(${frac(1, 3)}) ≈ 70.53°</span> (and the obtuse angle is <span class="math-inline">180° − 70.53° ≈ 109.47°</span>).`
        }
      ],
      answer: `Acute angle between two diagonals of a cube: θ = cos⁻¹(${frac('1', '3')}) ≈ 70.53°`,
      intuition: `<strong>Fun Fact:</strong> Every pair of space diagonals inside a cube crosses at this exact same angle (<span class="math-inline">70.53°</span> / <span class="math-inline">109.47°</span>), which is also the famous tetrahedral bond angle in a methane (<span class="math-inline">CH₄</span>) molecule!`,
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
                body: `Place a cube of side <span class="math-inline">1</span> with one corner at <span class="math-inline">(0, 0, 0)</span>.`
              },
              {
                title: 'Step 2: Compare Diagonal 1 & Diagonal 2',
                body: `<ul>
                  <li>Diagonal 1: <span class="math-inline">(1, 1, 1)</span></li>
                  <li>Diagonal 2: <span class="math-inline">(${d2.join(', ')})</span></li>
                </ul>`
              },
              {
                title: 'Step 3: Apply the angle formula',
                body: `<div class="math-block">
                  cos θ = ${frac(`|1(${d2[0]}) + 1(${d2[1]}) + 1(${d2[2]})|`, `${sq(3)} · ${sq(magSq)}`)} = ${cosVal.toFixed(4)}
                </div>
                ${isSameLine ? 'These lie along the <strong>same diagonal</strong> (θ = 0°).' : `Acute angle: <span class="math-inline">θ ≈ ${deg.toFixed(2)}°</span>.`}`
              }
            ],
            answer: isSameLine
              ? 'Same diagonal selected: θ = 0°'
              : `Acute angle between diagonals: θ = cos⁻¹(${frac('1', '3')}) ≈ ${deg.toFixed(2)}°`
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
          body: `From <span class="math-inline">l + m + n = 0</span>, write <span class="math-inline">l = −(m + n)</span> and plug it into <span class="math-inline">mn − 2nl − 2lm = 0</span>:
          <div class="math-block">
            mn − 2n[−(m + n)] − 2[−(m + n)]m = 0<br>
            mn + 2mn + 2n² + 2m² + 2mn = 0<br>
            2m² + 5mn + 2n² = 0
          </div>`
        },
        {
          title: 'Step 2: Factor the quadratic equation',
          body: `<div class="math-block">(2m + n)(m + 2n) = 0</div>
          So either <span class="math-inline">n = −2m</span> or <span class="math-inline">m = −2n</span>.`
        },
        {
          title: 'Step 3: Find direction cosines of Line 1 (n = −2m)',
          body: `<span class="math-inline">l = −(m − 2m) = m</span>. So direction ratios are <span class="math-inline">(m, m, −2m) ∝ (1, 1, −2)</span>.<br>
          Length = <span class="math-inline">${sq('1² + 1² + (−2)²')} = ${sq(6)}</span>.
          <div class="math-block">
            (l₁, m₁, n₁) = ±(${frac(1, sq(6))}, ${frac(1, sq(6))}, ${frac('−2', sq(6))})
          </div>`
        },
        {
          title: 'Step 4: Find direction cosines of Line 2 (m = −2n)',
          body: `<span class="math-inline">l = −(−2n + n) = n</span>. So direction ratios are <span class="math-inline">(n, −2n, n) ∝ (1, −2, 1)</span>.<br>
          Length = <span class="math-inline">${sq('1² + (−2)² + 1²')} = ${sq(6)}</span>.
          <div class="math-block">
            (l₂, m₂, n₂) = ±(${frac(1, sq(6))}, ${frac('−2', sq(6))}, ${frac(1, sq(6))})
          </div>`
        }
      ],
      answer: `Line 1: ±(${frac(1, sq(6))}, ${frac(1, sq(6))}, ${frac('−2', sq(6))}) &nbsp;&amp;&nbsp; Line 2: ±(${frac(1, sq(6))}, ${frac('−2', sq(6))}, ${frac(1, sq(6))})`,
      intuition: `<strong>Double-check trick:</strong> Plug <span class="math-inline">(1, 1, −2)</span> back into both equations: <span class="math-inline">1 + 1 − 2 = 0</span> ✓ and <span class="math-inline">(1)(−2) − 2(−2)(1) − 2(1)(1) = −2 + 4 − 2 = 0</span> ✓.`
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
          body: `From <span class="math-inline">l − 5m + 3n = 0</span>:
          <div class="math-block">l = 5m − 3n</div>`
        },
        {
          title: 'Step 2: Substitute into 7l² + 5m² − 3n² = 0',
          body: `<div class="math-block">
            7(5m − 3n)² + 5m² − 3n² = 0<br>
            7(25m² − 30mn + 9n²) + 5m² − 3n² = 0<br>
            180m² − 210mn + 60n² = 0
          </div>
          Divide by <span class="math-inline">30</span>:
          <div class="math-block">
            6m² − 7mn + 2n² = 0 &nbsp;⇒&nbsp; (2m − n)(3m − 2n) = 0
          </div>`
        },
        {
          title: 'Step 3: Line 1 (2m = n ⇒ n = 2m)',
          body: `<span class="math-inline">l = 5m − 3(2m) = −m</span>. Direction ratios: <span class="math-inline">(−m, m, 2m) ∝ (−1, 1, 2)</span>.<br>
          Length = <span class="math-inline">${sq('(−1)² + 1² + 2²')} = ${sq(6)}</span>.
          <div class="math-block">
            (l₁, m₁, n₁) = ±(${frac('−1', sq(6))}, ${frac(1, sq(6))}, ${frac(2, sq(6))})
          </div>`
        },
        {
          title: 'Step 4: Line 2 (3m = 2n ⇒ m = 2k, n = 3k)',
          body: `<span class="math-inline">l = 5(2k) − 3(3k) = k</span>. Direction ratios: <span class="math-inline">(k, 2k, 3k) ∝ (1, 2, 3)</span>.<br>
          Length = <span class="math-inline">${sq('1² + 2² + 3²')} = ${sq(14)}</span>.
          <div class="math-block">
            (l₂, m₂, n₂) = ±(${frac(1, sq(14))}, ${frac(2, sq(14))}, ${frac(3, sq(14))})
          </div>`
        }
      ],
      answer: `Line 1: ±(${frac('−1', sq(6))}, ${frac(1, sq(6))}, ${frac(2, sq(6))}) &nbsp;&amp;&nbsp; Line 2: ±(${frac(1, sq(14))}, ${frac(2, sq(14))}, ${frac(3, sq(14))})`,
      intuition: `<strong>Why the ± sign?</strong> A line extends infinitely in both opposite directions, so both <span class="math-inline">(l, m, n)</span> and <span class="math-inline">(−l, −m, −n)</span> represent the exact same line!`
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
            <li><span class="math-inline">AB = (−2−1, 1−4, 2−2) = (−3, −3, 0)</span>, length <span class="math-inline">AB = ${sq('9 + 9 + 0')} = ${sq(18)} = 3${sq(2)}</span></li>
            <li><span class="math-inline">AC = (2−1, 3−4, −4−2) = (1, −1, −6)</span>, length <span class="math-inline">AC = ${sq('1 + 1 + 36')} = ${sq(38)}</span></li>
            <li><span class="math-inline">BC = (2−(−2), 3−1, −4−2) = (4, 2, −6)</span>, length <span class="math-inline">BC = ${sq('16 + 4 + 36')} = ${sq(56)} = 2${sq(14)}</span></li>
          </ul>`
        },
        {
          title: 'Step 2: Find ∠A (between AB and AC)',
          body: `<div class="math-block">
            AB · AC = (−3)(1) + (−3)(−1) + (0)(−6) = −3 + 3 + 0 = 0
          </div>
          Since the dot product is <span class="math-inline">0</span>, <span class="math-inline">cos A = 0 ⇒ ∠A = 90°</span>!`
        },
        {
          title: 'Step 3: Find ∠B (between BA and BC)',
          body: `Using <span class="math-inline">BA = (3, 3, 0)</span> and <span class="math-inline">BC = (4, 2, −6)</span>:
          <div class="math-block">
            cos B = ${frac('3(4) + 3(2) + 0(−6)', `${sq(18)} · ${sq(56)}`)}
            = ${frac('18', `${sq(18)} · ${sq(56)}`)}
            = ${sq(frac('9', '28'))} = ${frac('3', `2${sq(7)}`)}
          </div>
          So <span class="math-inline">∠B = cos⁻¹(${frac('3', `2${sq(7)}`)}) ≈ 55.46°</span>.`
        },
        {
          title: 'Step 4: Find ∠C (between CA and CB)',
          body: `Using <span class="math-inline">CA = (−1, 1, 6)</span> and <span class="math-inline">CB = (−4, −2, 6)</span>:
          <div class="math-block">
            cos C = ${frac('(−1)(−4) + (1)(−2) + (6)(6)', `${sq(38)} · ${sq(56)}`)}
            = ${frac('38', `${sq(38)} · ${sq(56)}`)}
            = ${sq(frac('19', '28'))}
          </div>
          So <span class="math-inline">∠C = cos⁻¹(${sq(frac('19', '28'))}) ≈ 34.54°</span>.`
        }
      ],
      answer: `∠A = 90°, &nbsp; ∠B = cos⁻¹(${frac('3', `2${sq(7)}`)}) ≈ 55.46°, &nbsp; ∠C = cos⁻¹(${sq(frac('19', '28'))}) ≈ 34.54°`,
      intuition: `<strong>Quick Check:</strong> <span class="math-inline">90° + 55.46° + 34.54° = 180°</span> ✓! Also <span class="math-inline">AB² + AC² = 18 + 38 = 56 = BC²</span>, confirming it's a right triangle at <span class="math-inline">A</span>.`,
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
                  <li><span class="math-inline">AB = (${AB.join(', ')})</span>, length <span class="math-inline">${lenAB.toFixed(2)}</span></li>
                  <li><span class="math-inline">AC = (${AC.join(', ')})</span>, length <span class="math-inline">${lenAC.toFixed(2)}</span></li>
                  <li><span class="math-inline">BC = (${BC.join(', ')})</span>, length <span class="math-inline">${lenBC.toFixed(2)}</span></li>
                </ul>`
              },
              {
                title: 'Step 2: Compute ∠A',
                body: `<div class="math-block">AB · AC = ${dot(AB, AC)} ⇒ ∠A ≈ ${degA.toFixed(2)}°</div>`
              },
              {
                title: 'Step 3: Compute ∠B & ∠C',
                body: `<div class="math-block">∠B ≈ ${degB.toFixed(2)}°, &nbsp; ∠C ≈ ${degC.toFixed(2)}°</div>`
              }
            ],
            answer: `∠A ≈ ${degA.toFixed(2)}°, &nbsp; ∠B ≈ ${degB.toFixed(2)}°, &nbsp; ∠C ≈ ${degC.toFixed(2)}°`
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
          body: `Let <span class="math-inline">A(6, 10, 10)</span>, <span class="math-inline">B(1, 0, −5)</span>, <span class="math-inline">C(6, −10, 0)</span>:
          <ul>
            <li><strong>Side AB:</strong> <span class="math-inline">(1−6, 0−10, −5−10) = (−5, −10, −15)</span> &nbsp;(simplified: <span class="math-inline">(1, 2, 3)</span>)</li>
            <li><strong>Side BC:</strong> <span class="math-inline">(6−1, −10−0, 0−(−5)) = (5, −10, 5)</span> &nbsp;(simplified: <span class="math-inline">(1, −2, 1)</span>)</li>
            <li><strong>Side CA:</strong> <span class="math-inline">(6−6, 10−(−10), 10−0) = (0, 20, 10)</span> &nbsp;(simplified: <span class="math-inline">(0, 2, 1)</span>)</li>
          </ul>`
        },
        {
          title: 'Step 2: Check if it is right-angled',
          body: `Take the dot product of the direction ratios of <span class="math-inline">AB</span> and <span class="math-inline">BC</span>:
          <div class="math-block">
            (−5)(5) + (−10)(−10) + (−15)(5) = −25 + 100 − 75 = 0
          </div>
          Since the dot product is <span class="math-inline">0</span>, <span class="math-inline">AB ⊥ BC</span> (i.e., <span class="math-inline">∠B = 90°</span>). So it <strong>IS a right-angled triangle</strong>.`
        },
        {
          title: 'Step 3: Check if it is isosceles (compare side lengths)',
          body: `<ul>
            <li><span class="math-inline">AB = ${sq('(−5)² + (−10)² + (−15)²')} = ${sq('25 + 100 + 225')} = ${sq(350)} = 5${sq(14)}</span></li>
            <li><span class="math-inline">BC = ${sq('5² + (−10)² + 5²')} = ${sq('25 + 100 + 25')} = ${sq(150)} = 5${sq(6)}</span></li>
            <li><span class="math-inline">CA = ${sq('0² + 20² + 10²')} = ${sq('0 + 400 + 100')} = ${sq(500)} = 10${sq(5)}</span></li>
          </ul>
          Since all three side lengths are different (<span class="math-inline">AB ≠ BC ≠ CA</span>), it is <strong>NOT isosceles</strong>.`
        }
      ],
      answer: `DRs: (−5, −10, −15), (5, −10, 5), (0, 20, 10). It is a RIGHT-ANGLED triangle (at B), and NOT isosceles.`,
      intuition: `<strong>Pythagoras Check:</strong> <span class="math-inline">AB² + BC² = 350 + 150 = 500 = CA²</span>. Both the dot product and Pythagoras agree 100%!`
    }
  ]
};
