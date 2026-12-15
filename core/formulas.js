/**
 * Curated quick-reference formula sheets per module.
 */
const R = String.raw;

const FORMULAS = {
  'direction-cosines': [
    {
      title: 'Direction Cosines & Ratios',
      items: [
        { label: 'Fundamental identity', tex: R`l^2 + m^2 + n^2 = 1` },
        { label: 'DCs from DRs (a, b, c)', tex: R`(l, m, n) = \pm\left(\frac{a}{\sqrt{a^2+b^2+c^2}},\; \frac{b}{\sqrt{a^2+b^2+c^2}},\; \frac{c}{\sqrt{a^2+b^2+c^2}}\right)` },
        { label: 'Angle between two lines', tex: R`\cos\theta = |l_1 l_2 + m_1 m_2 + n_1 n_2|` },
        { label: 'Perpendicularity', tex: R`a_1 a_2 + b_1 b_2 + c_1 c_2 = 0` }
      ]
    }
  ],
  'vectors-3d': [
    {
      title: 'Dot, Cross & Triple Products',
      items: [
        { label: 'Dot product', tex: R`\vec{a}\cdot\vec{b} = |\vec{a}|\,|\vec{b}|\cos\theta` },
        { label: 'Scalar projection of a on b', tex: R`\operatorname{comp}_{\vec{b}}\vec{a} = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}` },
        { label: 'Parallelogram area', tex: R`\text{Area} = |\vec{a}\times\vec{b}|` },
        { label: 'Parallelepiped volume', tex: R`V = |\vec{a}\cdot(\vec{b}\times\vec{c})|` }
      ]
    }
  ],
  'lines-and-planes': [
    {
      title: '3D Lines & Planes',
      items: [
        { label: 'Angle between planes', tex: R`\cos\theta = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1|\,|\vec{n}_2|}` },
        { label: 'Distance between parallel planes', tex: R`d = \frac{|d_2 - d_1|}{\sqrt{a^2+b^2+c^2}}` },
        { label: 'Shortest distance (skew lines)', tex: R`d = \frac{|(\vec{a}_2-\vec{a}_1)\cdot(\vec{b}_1\times\vec{b}_2)|}{|\vec{b}_1\times\vec{b}_2|}` }
      ]
    }
  ],
  'conic-sections': [
    {
      title: 'Cone Slicing & Eccentricity',
      items: [
        { label: 'Eccentricity from tilt θ', tex: R`e = \frac{\sin\theta}{\cos\alpha}` },
        { label: 'Circle / Ellipse', tex: R`e = 0 \text{ (Circle)}, \quad 0 < e < 1 \text{ (Ellipse)}` },
        { label: 'Parabola / Hyperbola', tex: R`e = 1 \text{ (Parabola)}, \quad e > 1 \text{ (Hyperbola)}` }
      ]
    }
  ],
  matrices: [
    {
      title: 'Determinants & Linear Systems',
      items: [
        { label: 'Matrix inverse', tex: R`A^{-1} = \frac{\operatorname{adj} A}{\det A} \quad (\det A \neq 0)` },
        { label: "Cramer's rule", tex: R`x = \frac{\Delta_1}{\Delta},\; y = \frac{\Delta_2}{\Delta},\; z = \frac{\Delta_3}{\Delta}` },
        { label: 'Rank consistency test', tex: R`\rho(A) = \rho([A\mid B]) \iff \text{Consistent}` }
      ]
    }
  ],
  'product-of-vectors': [
    {
      title: 'Vector Triple & Box Products',
      items: [
        { label: 'BAC − CAB rule', tex: R`\vec{a}\times(\vec{b}\times\vec{c}) = (\vec{a}\cdot\vec{c})\vec{b} - (\vec{a}\cdot\vec{b})\vec{c}` },
        { label: 'Tetrahedron volume', tex: R`V = \frac{1}{6}|[\vec{a}\;\vec{b}\;\vec{c}]|` },
        { label: 'Plane through 3 points', tex: R`(\vec{r}-\vec{a})\cdot[(\vec{b}-\vec{a})\times(\vec{c}-\vec{a})] = 0` }
      ]
    }
  ],
  'trigonometry-transformations': [
    {
      title: 'Sum-to-Product & Half-Angle',
      items: [
        { label: 'sin C + sin D', tex: R`2\sin\frac{C+D}{2}\cos\frac{C-D}{2}` },
        { label: 'cos C + cos D', tex: R`2\cos\frac{C+D}{2}\cos\frac{C-D}{2}` },
        { label: 'cos C − cos D', tex: R`-2\sin\frac{C+D}{2}\sin\frac{C-D}{2}` },
        { label: 'Triple product', tex: R`\sin A\sin(60^\circ-A)\sin(60^\circ+A) = \frac{1}{4}\sin 3A` }
      ]
    }
  ],
  differentiation: [
    {
      title: 'Derivative Rules',
      items: [
        { label: 'Inverse trig', tex: R`(\sin^{-1} x)' = \frac{1}{\sqrt{1-x^2}},\quad (\tan^{-1} x)' = \frac{1}{1+x^2}` },
        { label: 'Logarithmic differentiation', tex: R`\frac{d}{dx}(u^v) = u^v\!\left(\frac{v}{u}u' + v'\log u\right)` },
        { label: 'Parametric derivative', tex: R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}` }
      ]
    }
  ],
  'straight-lines': [
    {
      title: 'Straight Line Formulas',
      items: [
        { label: 'Foot of perpendicular', tex: R`\frac{h-x_1}{a} = \frac{k-y_1}{b} = \frac{-(ax_1+by_1+c)}{a^2+b^2}` },
        { label: 'Image of point', tex: R`\frac{h-x_1}{a} = \frac{k-y_1}{b} = \frac{-2(ax_1+by_1+c)}{a^2+b^2}` },
        { label: 'Angle between lines', tex: R`\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|` },
        { label: 'Normal form', tex: R`x\cos\alpha + y\sin\alpha = p \quad (p > 0)` }
      ]
    }
  ]
};

export function getModuleFormulas(moduleId) {
  return FORMULAS[moduleId] || [];
}
