/**
 * Central catalog of interactive qcepta modules.
 * Add new modules here to automatically list them on the home hub.
 */
export const MODULES = [
  {
    id: 'direction-cosines',
    title: 'Direction Cosines & Ratios',
    subject: 'Mathematics',
    category: '3D Geometry',
    problemCount: 8,
    description:
      'Interactive 3D scenes for cube diagonals, simultaneous (l, m, n) equations, and 3D triangle geometry with step-by-step proofs.',
    tags: ['Cube Diagonals', 'Angle Proofs', '3D Triangles'],
    path: './maths/direction-cosines/',
    preview: 'cube-ray'
  },
  {
    id: 'vectors-3d',
    title: '3D Vectors',
    subject: 'Mathematics',
    category: 'Vectors',
    problemCount: 6,
    description:
      'Visualize dot product projections, cross product normals, parallelogram areas, and parallelepiped volumes in 3D.',
    tags: ['Dot Product', 'Cross Product', 'Triple Product'],
    path: './maths/vectors-3d/',
    preview: 'vectors-3d'
  },
  {
    id: 'lines-and-planes',
    title: 'Lines & Planes in 3D',
    subject: 'Mathematics',
    category: '3D Geometry',
    problemCount: 5,
    description:
      'Explore plane intersections, angles between planes, foot of perpendicular, and shortest distance between skew lines.',
    tags: ['Plane Angles', 'Intersections', 'Skew Lines'],
    path: './maths/lines-and-planes/',
    preview: 'lines-and-planes'
  },
  {
    id: 'conic-sections',
    title: 'Conic Sections',
    subject: 'Mathematics',
    category: 'Conics',
    problemCount: 5,
    description:
      'Slice a 3D double cone with an interactive tilting plane to explore Circles, Ellipses, Parabolas, and Hyperbolas.',
    tags: ['Circle', 'Ellipse', 'Parabola & Hyperbola'],
    path: './maths/conic-sections/',
    preview: 'conics'
  }
];
