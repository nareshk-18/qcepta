// Helper functions for clean HTML math formatting (works 100% offline)
const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const sq = (x) => `<span class="sqrt">√<span class="sqrt-body">${x}</span></span>`;

const QUESTIONS = [
  {
    id: 1,
    shortTitle: 'Ray & 4 Cube Diagonals',
    tag: 'Cube Geometry • Identity',
    question: 'If a ray makes the angles α, β, γ and δ with four diagonals of a cube, then find cos²α + cos²β + cos²γ + cos²δ.',
    sceneType: 'q1_cube_ray',
    legend: [
      { color: '#fbbf24', label: '4 Cube Diagonals' },
      { color: '#38bdf8', label: 'Ray (l, m, n)' }
    ],
    toggles: [
      { id: 'cube', label: 'Show Cube', default: true },
      { id: 'diags', label: 'Show 4 Diagonals', default: true }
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
    intuition: `<strong>15-Year-Old Intuition:</strong> Because the 4 diagonals of a cube are completely symmetric in 3D space, no matter which way you point a flashlight (ray) from the center of the cube, the sum of the squared cosines of the angles to all 4 corners is always locked at <strong>4/3 ≈ 1.333</strong>! Rotate the 3D cube on the left to see all 4 diagonals.`
  },
  {
    id: 2,
    shortTitle: 'l+m+n=0 & l²+m²−n²=0',
    tag: 'Plane & Cone • 60°',
    question: 'Find the angle between the lines whose direction cosines satisfy the equations l + m + n = 0 and l² + m² − n² = 0.',
    sceneType: 'q2_plane_cone',
    legend: [
      { color: '#38bdf8', label: 'Line 1: (0, 1, −1)' },
      { color: '#34d399', label: 'Line 2: (1, 0, −1)' },
      { color: '#fb7185', label: '60° Equilateral Triangle' }
    ],
    toggles: [
      { id: 'plane', label: 'Plane (l+m+n=0)', default: true },
      { id: 'cone', label: 'Cone (l²+m²=n²)', default: true },
      { id: 'tri', label: '60° Triangle', default: true }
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
    sceneType: 'q3_lines',
    legend: [
      { color: '#38bdf8', label: 'Line 1: (1, 2, −1)' },
      { color: '#34d399', label: 'Line 2: (−2, 1, 1)' },
      { color: '#fb7185', label: 'Angle θ ≈ 80.41°' }
    ],
    toggles: [
      { id: 'plane', label: 'Plane (3l+m+5n=0)', default: true }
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
    sceneType: 'q4_two_diags',
    legend: [
      { color: '#38bdf8', label: 'Diagonal 1: (1, 1, 1)' },
      { color: '#34d399', label: 'Diagonal 2: (−1, 1, 1)' },
      { color: '#fb7185', label: 'Angle ≈ 70.53°' }
    ],
    toggles: [
      { id: 'cube', label: 'Show Cube', default: true }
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
    intuition: `<strong>Fun Fact:</strong> Every pair of space diagonals inside a cube crosses at this exact same angle (<span class="math-inline">70.53°</span> / <span class="math-inline">109.47°</span>), which is also the famous tetrahedral bond angle in a methane (<span class="math-inline">CH₄</span>) molecule!`
  },
  {
    id: 5,
    shortTitle: 'l+m+n=0 & mn−2nl−2lm=0',
    tag: 'Direction Cosines • System',
    question: 'Find the direction cosines of two lines which are connected by the relations l + m + n = 0 and mn − 2nl − 2lm = 0.',
    sceneType: 'q5_lines',
    legend: [
      { color: '#38bdf8', label: 'Line 1: (1, 1, −2)' },
      { color: '#34d399', label: 'Line 2: (1, −2, 1)' }
    ],
    toggles: [
      { id: 'plane', label: 'Plane (l+m+n=0)', default: true }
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
    sceneType: 'q6_lines',
    legend: [
      { color: '#38bdf8', label: 'Line 1: (−1, 1, 2)' },
      { color: '#34d399', label: 'Line 2: (1, 2, 3)' }
    ],
    toggles: [
      { id: 'plane', label: 'Plane (l−5m+3n=0)', default: true }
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
    sceneType: 'q7_tri',
    legend: [
      { color: '#fb7185', label: '∠A = 90° (Right Angle)' },
      { color: '#38bdf8', label: '∠B ≈ 55.46°' },
      { color: '#34d399', label: '∠C ≈ 34.54°' }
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
    intuition: `<strong>Quick Check:</strong> <span class="math-inline">90° + 55.46° + 34.54° = 180°</span> ✓! Also <span class="math-inline">AB² + AC² = 18 + 38 = 56 = BC²</span>, confirming it's a right triangle at <span class="math-inline">A</span>.`
  },
  {
    id: 8,
    shortTitle: 'Classify Triangle by Sides',
    tag: '3D Triangle • Classification',
    question: 'If (6, 10, 10), (1, 0, −5), (6, −10, 0) are the vertices of a triangle, find the direction ratios of sides. Determine whether it is a right-angled triangle or isosceles.',
    sceneType: 'q8_tri',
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
];

// --- App State ---
let currentIdx = 0;
let revealedSteps = 1;
let completedSet = new Set(JSON.parse(localStorage.getItem('dcr_completed') || '[]'));
let layerState = {};

// 3D Camera State
let yaw = 0.65;
let pitch = 0.42;
let zoom = 1.0;
let dragging = false;
let lastX = 0, lastY = 0;

// DOM Elements
const navList = document.getElementById('nav-list');
const qBadge = document.getElementById('q-badge');
const qText = document.getElementById('q-text');
const chkComplete = document.getElementById('chk-complete');
const stepsContainer = document.getElementById('steps-container');
const answerBanner = document.getElementById('answer-banner');
const intuitionBox = document.getElementById('intuition-box');
const layerToggles = document.getElementById('layer-toggles');
const visualLegend = document.getElementById('visual-legend');
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');
const canvas = document.getElementById('scene3d');
const ctx = canvas.getContext('2d');

// --- Navigation & UI Rendering ---
function renderSidebar() {
  navList.innerHTML = '';
  QUESTIONS.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = `nav-item ${idx === currentIdx ? 'active' : ''} ${completedSet.has(q.id) ? 'completed' : ''}`;
    btn.innerHTML = `
      <span class="nav-num">${q.id}</span>
      <span class="nav-meta">
        <div class="nav-title">${q.shortTitle}</div>
        <div class="nav-tag">${q.tag}</div>
      </span>
      <span class="nav-done">✓</span>
    `;
    btn.addEventListener('click', () => loadQuestion(idx));
    navList.appendChild(btn);
  });

  progressText.textContent = `${completedSet.size} / ${QUESTIONS.length}`;
  progressFill.style.width = `${(completedSet.size / QUESTIONS.length) * 100}%`;
}

function loadQuestion(idx) {
  currentIdx = idx;
  const q = QUESTIONS[idx];
  revealedSteps = 1;
  yaw = 0.65;
  pitch = 0.42;
  zoom = 1.0;

  layerState = {};
  q.toggles.forEach((t) => { layerState[t.id] = t.default; });

  qBadge.textContent = `Question ${q.id} of ${QUESTIONS.length} • ${q.tag}`;
  qText.textContent = q.question;
  chkComplete.checked = completedSet.has(q.id);

  // Layer toggles
  layerToggles.innerHTML = '';
  q.toggles.forEach((t) => {
    const lbl = document.createElement('label');
    lbl.style.cssText = 'display:inline-flex; align-items:center; gap:5px; cursor:pointer;';
    lbl.innerHTML = `<input type="checkbox" ${t.default ? 'checked' : ''} style="accent-color:var(--accent);" /> <span>${t.label}</span>`;
    lbl.querySelector('input').addEventListener('change', (e) => {
      layerState[t.id] = e.target.checked;
      drawScene();
    });
    layerToggles.appendChild(lbl);
  });

  // Legend
  visualLegend.innerHTML = q.legend.map((item) => `
    <span class="legend-item">
      <span class="dot" style="background:${item.color}"></span>
      ${item.label}
    </span>
  `).join('');

  intuitionBox.innerHTML = q.intuition;
  renderSteps();
  renderSidebar();
  drawScene();

  document.getElementById('btn-prev').disabled = idx === 0;
  document.getElementById('btn-next').disabled = idx === QUESTIONS.length - 1;
}

function renderSteps() {
  const q = QUESTIONS[currentIdx];
  stepsContainer.innerHTML = '';
  q.steps.forEach((s, idx) => {
    const div = document.createElement('div');
    div.className = `step-box ${idx >= revealedSteps ? 'hidden-step' : ''}`;
    div.innerHTML = `
      <div class="step-title">${s.title}</div>
      <div class="step-body">${s.body}</div>
    `;
    stepsContainer.appendChild(div);
  });

  if (revealedSteps >= q.steps.length) {
    answerBanner.style.display = 'block';
    answerBanner.innerHTML = `Final Answer: ${q.answer}`;
    document.getElementById('btn-next-step').disabled = true;
  } else {
    answerBanner.style.display = 'none';
    document.getElementById('btn-next-step').disabled = false;
  }
}

document.getElementById('btn-next-step').addEventListener('click', () => {
  const q = QUESTIONS[currentIdx];
  if (revealedSteps < q.steps.length) {
    revealedSteps++;
    renderSteps();
  }
});

document.getElementById('btn-show-all').addEventListener('click', () => {
  revealedSteps = QUESTIONS[currentIdx].steps.length;
  renderSteps();
});

document.getElementById('btn-prev').addEventListener('click', () => {
  if (currentIdx > 0) loadQuestion(currentIdx - 1);
});

document.getElementById('btn-next').addEventListener('click', () => {
  if (currentIdx < QUESTIONS.length - 1) loadQuestion(currentIdx + 1);
});

document.getElementById('btn-reset-cam').addEventListener('click', () => {
  yaw = 0.65; pitch = 0.42; zoom = 1.0;
  drawScene();
});

chkComplete.addEventListener('change', (e) => {
  const id = QUESTIONS[currentIdx].id;
  if (e.target.checked) completedSet.add(id);
  else completedSet.delete(id);
  localStorage.setItem('dcr_completed', JSON.stringify([...completedSet]));
  renderSidebar();
});

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeBtn.textContent = next === 'dark' ? '☀ Light' : '🌙 Dark';
  drawScene();
});

// --- 3D Canvas Engine ---
function getThemePalette() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  return {
    fg: isLight ? '#0f172a' : '#eef2ff',
    muted: isLight ? '#64748b' : '#94a3b8',
    axis: isLight ? 'rgba(100,116,139,0.45)' : 'rgba(148,163,184,0.35)',
    cube: isLight ? 'rgba(71,85,105,0.45)' : 'rgba(148,163,184,0.40)',
    planeFill: isLight ? 'rgba(124,58,237,0.10)' : 'rgba(167,139,250,0.12)',
    planeStroke: isLight ? 'rgba(124,58,237,0.45)' : 'rgba(167,139,250,0.45)',
    coneFill: isLight ? 'rgba(217,119,6,0.08)' : 'rgba(251,191,36,0.07)',
    coneStroke: isLight ? 'rgba(217,119,6,0.40)' : 'rgba(251,191,36,0.35)',
    blue: isLight ? '#0284c7' : '#38bdf8',
    green: isLight ? '#059669' : '#34d399',
    amber: isLight ? '#d97706' : '#fbbf24',
    rose: isLight ? '#e11d48' : '#fb7185',
    triFill: isLight ? 'rgba(225,29,72,0.10)' : 'rgba(251,113,133,0.14)'
  };
}

function project(x, y, z, w, h) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);

  const x1 = x * cy - y * sy;
  const y1 = x * sy + y * cy;
  const y2 = y1 * cp - z * sp;
  const z2 = y1 * sp + z * cp;

  const scale = Math.min(w, h) * 0.25 * zoom;
  const persp = 6 / (6 - y2 * 0.35);

  return {
    x: w / 2 + x1 * scale * persp,
    y: h / 2 - z2 * scale * persp
  };
}

function line3D(p1, p2, color, width = 2, dash = []) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const a = project(p1[0], p1[1], p1[2], w, h);
  const b = project(p2[0], p2[1], p2[2], w, h);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
  ctx.restore();
}

function point3D(p, color, r = 4, label = '', dx = 6, dy = -6) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const pt = project(p[0], p[1], p[2], w, h);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
  ctx.fill();
  if (label) {
    ctx.font = '12px Inter, system-ui, sans-serif';
    ctx.fillText(label, pt.x + dx, pt.y + dy);
  }
  ctx.restore();
}

function drawAxes(c, len = 1.6) {
  line3D([-len, 0, 0], [len, 0, 0], c.axis, 1.2, [4, 4]);
  line3D([0, -len, 0], [0, len, 0], c.axis, 1.2, [4, 4]);
  line3D([0, 0, -len], [0, 0, len], c.axis, 1.2, [4, 4]);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  ctx.fillStyle = c.muted;
  ctx.font = '12px Inter, system-ui, sans-serif';
  const px = project(len + 0.12, 0, 0, w, h);
  const py = project(0, len + 0.12, 0, w, h);
  const pz = project(0, 0, len + 0.12, w, h);
  ctx.fillText('x', px.x, px.y);
  ctx.fillText('y', py.x, py.y);
  ctx.fillText('z', pz.x, pz.y);
}

function drawUnitCube(c, offset = [-0.5, -0.5, -0.5], scale = 1.2) {
  const v = [
    [0,0,0],[1,0,0],[1,1,0],[0,1,0],
    [0,0,1],[1,0,1],[1,1,1],[0,1,1]
  ].map(([x,y,z]) => [(x + offset[0])*scale, (y + offset[1])*scale, (z + offset[2])*scale]);

  const edges = [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7]
  ];
  edges.forEach(([i, j]) => line3D(v[i], v[j], c.cube, 1.5));
  return v;
}

function drawPlaneNormal(nx, ny, nz, c) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const nLen = Math.hypot(nx, ny, nz);
  const n = [nx/nLen, ny/nLen, nz/nLen];
  // Pick a vector not parallel to n
  const ref = Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
  // u = cross(n, ref)
  let u = [
    n[1]*ref[2] - n[2]*ref[1],
    n[2]*ref[0] - n[0]*ref[2],
    n[0]*ref[1] - n[1]*ref[0]
  ];
  const uLen = Math.hypot(...u);
  u = u.map((x) => x / uLen);
  // v = cross(n, u)
  const v = [
    n[1]*u[2] - n[2]*u[1],
    n[2]*u[0] - n[0]*u[2],
    n[0]*u[1] - n[1]*u[0]
  ];

  const s = 1.45;
  const pts = [[-s,-s],[s,-s],[s,s],[-s,s]].map(([a, b]) =>
    project(a*u[0]+b*v[0], a*u[1]+b*v[1], a*u[2]+b*v[2], w, h)
  );
  ctx.save();
  ctx.fillStyle = c.planeFill;
  ctx.strokeStyle = c.planeStroke;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawTwoLines(d1, d2, c, angleLabel = '') {
  const len1 = Math.hypot(...d1), len2 = Math.hypot(...d2);
  const u1 = d1.map((x) => x / len1);
  const u2 = d2.map((x) => x / len2);
  const ext = 1.4;
  line3D(u1.map(x => -x*ext), u1.map(x => x*ext), c.blue, 2.8);
  line3D(u2.map(x => -x*ext), u2.map(x => x*ext), c.green, 2.8);
  point3D([0,0,0], c.fg, 4, 'O');
  point3D(u1.map(x => x*1.15), c.blue, 4.5, `(${d1.join(',')})`);
  point3D(u2.map(x => x*1.15), c.green, 4.5, `(${d2.join(',')})`);

  if (angleLabel) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    ctx.save();
    ctx.strokeStyle = c.rose;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const vec = [u1[0]*(1-t)+u2[0]*t, u1[1]*(1-t)+u2[1]*t, u1[2]*(1-t)+u2[2]*t];
      const vl = Math.hypot(...vec);
      const pt = project(vec[0]/vl*0.55, vec[1]/vl*0.55, vec[2]/vl*0.55, w, h);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();
    const mid = [u1[0]+u2[0], u1[1]+u2[1], u1[2]+u2[2]];
    const ml = Math.hypot(...mid);
    const lp = project(mid[0]/ml*0.72, mid[1]/ml*0.72, mid[2]/ml*0.72, w, h);
    ctx.fillStyle = c.rose;
    ctx.font = 'bold 12px Inter, system-ui, sans-serif';
    ctx.fillText(angleLabel, lp.x - 14, lp.y + 4);
    ctx.restore();
  }
}

function drawTriangle3D(A, B, C, rightIdx, labels, c) {
  // Normalize & center triangle so it fits nicely in view
  const cx = (A[0]+B[0]+C[0])/3;
  const cy = (A[1]+B[1]+C[1])/3;
  const cz = (A[2]+B[2]+C[2])/3;
  const pts = [A, B, C].map(([x,y,z]) => [x-cx, y-cy, z-cz]);
  const maxR = Math.max(...pts.map(p => Math.hypot(...p))) || 1;
  const s = 1.35 / maxR;
  const [pA, pB, pC] = pts.map(p => p.map(v => v * s));

  const w = canvas.clientWidth, h = canvas.clientHeight;
  const sA = project(...pA, w, h), sB = project(...pB, w, h), sC = project(...pC, w, h);
  ctx.save();
  ctx.fillStyle = c.triFill;
  ctx.beginPath();
  ctx.moveTo(sA.x, sA.y); ctx.lineTo(sB.x, sB.y); ctx.lineTo(sC.x, sC.y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  line3D(pA, pB, c.blue, 2.6);
  line3D(pB, pC, c.green, 2.6);
  line3D(pC, pA, c.amber, 2.6);

  // Right angle marker at rightIdx (0=A, 1=B, 2=C)
  const arr = [pA, pB, pC];
  const V = arr[rightIdx];
  const P1 = arr[(rightIdx + 1) % 3];
  const P2 = arr[(rightIdx + 2) % 3];
  const u1 = [P1[0]-V[0], P1[1]-V[1], P1[2]-V[2]];
  const u2 = [P2[0]-V[0], P2[1]-V[1], P2[2]-V[2]];
  const l1 = Math.hypot(...u1), l2 = Math.hypot(...u2);
  const d = 0.22;
  const q1 = V.map((v, i) => v + u1[i]/l1 * d);
  const q2 = V.map((v, i) => v + u2[i]/l2 * d);
  const q3 = V.map((v, i) => v + u1[i]/l1 * d + u2[i]/l2 * d);
  line3D(q1, q3, c.rose, 2);
  line3D(q2, q3, c.rose, 2);

  point3D(pA, c.fg, 4.5, labels[0]);
  point3D(pB, c.fg, 4.5, labels[1]);
  point3D(pC, c.fg, 4.5, labels[2]);

  if (layerState.lengths) {
    const mid = (p1, p2) => [(p1[0]+p2[0])/2, (p1[1]+p2[1])/2, (p1[2]+p2[2])/2];
    point3D(mid(pA, pB), c.blue, 0.1, labels[3], 4, -4);
    point3D(mid(pB, pC), c.green, 0.1, labels[4], 4, -4);
    point3D(mid(pC, pA), c.amber, 0.1, labels[5], 4, -4);
  }
}

function drawScene() {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const c = getThemePalette();
  const q = QUESTIONS[currentIdx];

  if (q.sceneType === 'q1_cube_ray') {
    drawAxes(c, 1.5);
    const v = layerState.cube ? drawUnitCube(c, [-0.5, -0.5, -0.5], 1.4) : null;
    if (layerState.diags) {
      const s = 0.7;
      line3D([-s,-s,-s], [s,s,s], c.amber, 2.2);
      line3D([s,-s,-s], [-s,s,s], c.amber, 2.2);
      line3D([-s,s,-s], [s,-s,s], c.amber, 2.2);
      line3D([-s,-s,s], [s,s,-s], c.amber, 2.2);
    }
    line3D([0,0,0], [0.4, 0.9, 1.1], c.blue, 3);
    point3D([0.4, 0.9, 1.1], c.blue, 5, 'Ray (l,m,n)');
  }
  else if (q.sceneType === 'q2_plane_cone') {
    drawAxes(c, 1.5);
    if (layerState.cone) {
      const steps = 24, r = 1.15;
      for (const sign of [1, -1]) {
        ctx.save();
        ctx.strokeStyle = c.coneStroke;
        ctx.fillStyle = c.coneFill;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const ang = (i/steps)*Math.PI*2;
          const pt = project(r*Math.cos(ang), r*Math.sin(ang), sign*r, w, h);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.fill(); ctx.stroke(); ctx.restore();
      }
    }
    if (layerState.plane) drawPlaneNormal(1, 1, 1, c);
    drawTwoLines([0, 1, -1], [1, 0, -1], c, layerState.tri ? '60°' : '');
    if (layerState.tri) line3D([0, 1/Math.SQRT2*1.15, -1/Math.SQRT2*1.15], [1/Math.SQRT2*1.15, 0, -1/Math.SQRT2*1.15], c.rose, 2, [4,4]);
  }
  else if (q.sceneType === 'q3_lines') {
    drawAxes(c, 1.5);
    if (layerState.plane) drawPlaneNormal(3, 1, 5, c);
    drawTwoLines([1, 2, -1], [-2, 1, 1], c, '80.4°');
  }
  else if (q.sceneType === 'q4_two_diags') {
    drawAxes(c, 1.5);
    if (layerState.cube) drawUnitCube(c, [-0.5, -0.5, -0.5], 1.4);
    drawTwoLines([1, 1, 1], [-1, 1, 1], c, '70.5°');
  }
  else if (q.sceneType === 'q5_lines') {
    drawAxes(c, 1.5);
    if (layerState.plane) drawPlaneNormal(1, 1, 1, c);
    drawTwoLines([1, 1, -2], [1, -2, 1], c, '60°');
  }
  else if (q.sceneType === 'q6_lines') {
    drawAxes(c, 1.5);
    if (layerState.plane) drawPlaneNormal(1, -5, 3, c);
    drawTwoLines([-1, 1, 2], [1, 2, 3], c, '40.2°');
  }
  else if (q.sceneType === 'q7_tri') {
    drawTriangle3D([1,4,2], [-2,1,2], [2,3,-4], 0, ['A(90°)', 'B', 'C', '3√2', '2√14', '√38'], c);
  }
  else if (q.sceneType === 'q8_tri') {
    drawTriangle3D([6,10,10], [1,0,-5], [6,-10,0], 1, ['A', 'B(90°)', 'C', '5√14', '5√6', '10√5'], c);
  }
}

// Mouse / Touch Drag, Pinch & Scroll Zoom
const activePointers = new Map();
let pinchStartDist = null;
let pinchStartZoom = zoom;

const getPinchDistance = () => {
  const pts = Array.from(activePointers.values());
  if (pts.length < 2) return null;
  const dx = pts[0].x - pts[1].x;
  const dy = pts[0].y - pts[1].y;
  return Math.hypot(dx, dy);
};

canvas.addEventListener('pointerdown', (e) => {
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  canvas.setPointerCapture(e.pointerId);
  if (activePointers.size === 1) {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    pinchStartDist = null;
  } else if (activePointers.size === 2) {
    dragging = false;
    pinchStartDist = getPinchDistance();
    pinchStartZoom = zoom;
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (activePointers.size === 2 && pinchStartDist) {
    const dist = getPinchDistance();
    if (dist) {
      zoom = Math.max(0.6, Math.min(2.0, pinchStartZoom * (dist / pinchStartDist)));
      drawScene();
    }
    return;
  }

  if (!dragging || activePointers.size !== 1) return;
  yaw += (e.clientX - lastX) * 0.01;
  pitch = Math.max(-1.45, Math.min(1.45, pitch + (e.clientY - lastY) * 0.01));
  lastX = e.clientX;
  lastY = e.clientY;
  drawScene();
});

const endPointer = (e) => {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) {
    pinchStartDist = null;
  }
  if (activePointers.size === 1) {
    const [remaining] = activePointers.values();
    dragging = true;
    lastX = remaining.x;
    lastY = remaining.y;
  } else {
    dragging = false;
  }
};

canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  zoom = Math.max(0.6, Math.min(2.0, zoom - e.deltaY * 0.001));
  drawScene();
}, { passive: false });

window.addEventListener('resize', drawScene);

// Init
loadQuestion(0);
